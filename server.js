require('dotenv').config();
const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.join(__dirname, 'data');
const ANNOUNCEMENTS_FILE = path.join(DATA_DIR, 'announcements.json');
fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(ANNOUNCEMENTS_FILE)) fs.writeFileSync(ANNOUNCEMENTS_FILE, '[]', 'utf8');

app.disable('x-powered-by');
app.use(express.json({ limit: '20kb' }));
const allowedOrigins = new Set(['https://sbsfilip.github.io', 'http://localhost:5500', 'http://127.0.0.1:5500']);
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && allowedOrigins.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,x-admin-password');
  }
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.use(express.static(__dirname, { dotfiles: 'ignore', index: false }));

function readAnnouncements() {
  try {
    const value = JSON.parse(fs.readFileSync(ANNOUNCEMENTS_FILE, 'utf8'));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}
function writeAnnouncements(items) {
  const temporary = `${ANNOUNCEMENTS_FILE}.tmp`;
  fs.writeFileSync(temporary, JSON.stringify(items, null, 2), 'utf8');
  fs.renameSync(temporary, ANNOUNCEMENTS_FILE);
}
function isAdmin(req) {
  const expected = process.env.ADMIN_PASSWORD || '';
  const supplied = req.get('x-admin-password') || '';
  if (!expected || !supplied) return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(supplied);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

app.get('/', (_req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.get('/api/announcements', (_req, res) => {
  const items = readAnnouncements().sort((a, b) => new Date(b.date) - new Date(a.date));
  res.json(items);
});

app.post('/api/announcements', (req, res) => {
  if (!isAdmin(req)) return res.status(401).json({ error: 'Admin password is incorrect.' });
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  const body = typeof req.body?.body === 'string' ? req.body.body.trim() : '';
  if (!title || !body) return res.status(400).json({ error: 'Title and announcement text are required.' });
  if (title.length > 90 || body.length > 600) return res.status(400).json({ error: 'Title or announcement is too long.' });
  const items = readAnnouncements();
  const item = { id: crypto.randomUUID(), title, body, date: new Date().toISOString() };
  items.unshift(item);
  writeAnnouncements(items.slice(0, 100));
  res.status(201).json(item);
});

app.delete('/api/announcements/:id', (req, res) => {
  if (!isAdmin(req)) return res.status(401).json({ error: 'Admin password is incorrect.' });
  const items = readAnnouncements();
  const next = items.filter(item => item.id !== req.params.id);
  if (next.length === items.length) return res.status(404).json({ error: 'Announcement not found.' });
  writeAnnouncements(next);
  res.json({ ok: true });
});

const aiRequests = new Map();
function allowAiRequest(ip) {
  const now = Date.now();
  const recent = (aiRequests.get(ip) || []).filter(time => now - time < 60_000);
  if (recent.length >= 15) return false;
  recent.push(now);
  aiRequests.set(ip, recent);
  return true;
}


app.post('/api/chemistry-assistant', async (req, res) => {
  if (!process.env.GEMINI_API_KEY) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY is not configured on the server yet.'
    });
  }

  const question = typeof req.body?.question === 'string'
    ? req.body.question.trim()
    : '';

  if (!question) {
    return res.status(400).json({
      error: 'Please enter a chemistry question.'
    });
  }

  if (question.length > 1200) {
    return res.status(400).json({
      error: 'Question is too long (maximum 1200 characters).'
    });
  }

  if (!allowAiRequest(req.ip)) {
    return res.status(429).json({
      error: 'Too many questions. Please wait a minute and try again.'
    });
  }

  try {
    const upstream = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': process.env.GEMINI_API_KEY
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: 'You are ELEMENTS | BY ERDEM chemistry tutor. Answer in Turkish unless the user explicitly writes in another language. Explain chemistry accurately at an accessible high-school/early-university level. Show all chemical formulas, equations, ions, subscripts, superscripts and mathematical expressions using MathJax-compatible LaTeX. Use \\( ... \\) for inline formulas and \\[ ... \\] for standalone displayed formulas. For example, write water as \\(H_2O\\), sulfate ion as \\(SO_4^{2-}\\), and a reaction as \\[2H_2 + O_2 \\rightarrow 2H_2O\\]. Never put formulas in plain text when LaTeX is appropriate. Keep explanations structured with clear headings and step-by-step reasoning. Distinguish established facts from approximations and uncertainty. Never invent reaction products or claim an unverified reaction is safe. Do not provide operational instructions for dangerous chemical synthesis, toxic substances, explosives, or unsupervised hazardous experiments; explain the risk and redirect to safe theory.'
            }]
          },
          contents: [{
            role: 'user',
            parts: [{ text: question }]
          }],
          generationConfig: {
            maxOutputTokens: 900
          }
        })
      }
    );

    const data = await upstream.json();

    if (!upstream.ok) {
      console.error('Gemini API error:', data);
      const message = data?.error?.message ||
        'The Gemini service returned an error.';

      return res.status(502).json({ error: message });
    }

    const answer = data.candidates?.[0]?.content?.parts
      ?.map(part => part.text || '')
      .join('\n')
      .trim();

    if (!answer) {
      return res.status(502).json({
        error: 'The Gemini service returned an empty answer.'
      });
    }

    res.json({ answer });

  } catch (error) {
    console.error('Gemini assistant error:', error.message);

    res.status(502).json({
      error: 'Could not reach the Gemini service. Please try again.'
    });
  }
});




// Live classroom quiz rooms. Rooms are intentionally kept in memory for the duration
// of a live session; use a persistent database if rooms must survive server restarts.
const liveRooms = new Map();
const raceQuestions = [
  { q: 'Oksijenin atom numarası kaçtır?', a: ['6', '8', '10', '16'], c: 1, why: 'Oksijenin atom numarası 8’dir.' },
  { q: 'Fe hangi elementin sembolüdür?', a: ['Flor', 'Demir', 'Fermiyum', 'Fosfor'], c: 1, why: 'Fe, Latince ferrum adından gelir.' },
  { q: 'Elektronun elektrik yükü nedir?', a: ['Pozitif', 'Nötr', 'Negatif', 'Değişken'], c: 2, why: 'Elektron negatif yüklüdür.' },
  { q: 'Periyodik tabloda soy gazlar hangi gruptadır?', a: ['1', '2', '17', '18'], c: 3, why: 'Soy gazlar 18. grupta bulunur.' },
  { q: 'Suyun kimyasal formülü nedir?', a: ['CO₂', 'H₂O', 'NaCl', 'O₂'], c: 1, why: 'Bir su molekülü iki hidrojen ve bir oksijen atomu içerir.' }
];
const ROOM_QUESTION_SECONDS = 25;
function cleanRoomCode() { return String(Math.floor(100000 + Math.random() * 900000)); }
function syncRoom(room) {
  if (room.status !== 'running') return;
  const elapsed = Math.max(0, Date.now() - room.startedAt);
  const index = Math.floor(elapsed / (ROOM_QUESTION_SECONDS * 1000));
  if (index >= raceQuestions.length) {
    room.status = 'finished';
    room.finishedAt = Date.now();
  } else {
    room.questionIndex = index;
  }
}
function roomView(room, playerId) {
  syncRoom(room);
  const players = Object.values(room.players).map(p => ({ id: p.id, name: p.name, score: p.score, answered: !!p.answers[room.questionIndex] }))
    .sort((a,b) => b.score - a.score || a.name.localeCompare(b.name, 'tr'));
  const current = room.status === 'running' ? raceQuestions[room.questionIndex] : null;
  const remaining = current ? Math.max(0, ROOM_QUESTION_SECONDS - Math.floor((Date.now() - room.startedAt) / 1000) % ROOM_QUESTION_SECONDS) : 0;
  return {
    code: room.code, status: room.status, players, playerId, isParticipant: !!room.players[playerId],
    questionIndex: room.questionIndex,
    questionCount: raceQuestions.length,
    remainingSeconds: remaining,
    question: current ? { q: current.q, a: current.a } : null,
    myAnswered: !!room.players[playerId]?.answers[room.questionIndex],
    results: room.status === 'finished' ? players : undefined
  };
}
app.post('/api/race/rooms', (req, res) => {
  if (!isAdmin(req)) return res.status(401).json({ error: 'Yönetici şifresi hatalı.' });
  let code = cleanRoomCode();
  while (liveRooms.has(code)) code = cleanRoomCode();
  const room = { code, status: 'waiting', createdAt: Date.now(), startedAt: null, questionIndex: 0, players: {} };
  liveRooms.set(code, room);
  res.status(201).json({ room: roomView(room, null) });
});
app.post('/api/race/rooms/:code/join', (req, res) => {
  const code = String(req.params.code || '').replace(/\D/g, '').slice(0, 6);
  const room = liveRooms.get(code);
  if (!room) return res.status(404).json({ error: 'Bu oda koduyla açık bir yarışma bulunamadı.' });
  if (room.status !== 'waiting') return res.status(409).json({ error: 'Yarışma başlamış veya tamamlanmış. Yeni bir odayı bekleyin.' });
  const id = String(req.body?.playerId || '').slice(0, 80);
  const name = typeof req.body?.name === 'string' ? req.body.name.trim().slice(0, 24) : '';
  if (!id || !name) return res.status(400).json({ error: 'Profil adını girmen gerekiyor.' });
  if (!room.players[id]) room.players[id] = { id, name, score: 0, answers: {} };
  else room.players[id].name = name;
  res.json(roomView(room, id));
});
app.get('/api/race/rooms/:code', (req, res) => {
  const room = liveRooms.get(String(req.params.code).replace(/\D/g, '').slice(0, 6));
  if (!room) return res.status(404).json({ error: 'Yarışma odası bulunamadı.' });
  const playerId = String(req.query.playerId || '');
  res.json(roomView(room, playerId));
});
app.post('/api/race/rooms/:code/start', (req, res) => {
  if (!isAdmin(req)) return res.status(401).json({ error: 'Yönetici şifresi hatalı.' });
  const room = liveRooms.get(String(req.params.code).replace(/\D/g, '').slice(0, 6));
  if (!room) return res.status(404).json({ error: 'Yarışma odası bulunamadı.' });
  if (room.status !== 'waiting') return res.status(409).json({ error: 'Bu yarışma zaten başlatılmış.' });
  if (!Object.keys(room.players).length) return res.status(400).json({ error: 'Başlatmadan önce en az bir katılımcı katılmalı.' });
  room.status = 'running'; room.startedAt = Date.now(); room.questionIndex = 0;
  res.json(roomView(room, null));
});
app.post('/api/race/rooms/:code/answer', (req, res) => {
  const room = liveRooms.get(String(req.params.code).replace(/\D/g, '').slice(0, 6));
  if (!room) return res.status(404).json({ error: 'Yarışma odası bulunamadı.' });
  syncRoom(room);
  if (room.status !== 'running') return res.status(409).json({ error: 'Şu anda cevap kabul edilmiyor.' });
  const id = String(req.body?.playerId || '');
  const player = room.players[id];
  if (!player) return res.status(403).json({ error: 'Bu yarışmaya katılmamışsın.' });
  const qIndex = room.questionIndex;
  if (Number(req.body?.questionIndex) !== qIndex) return res.status(409).json({ error: 'Soru süresi doldu. Güncel soruyu bekle.' });
  if (player.answers[qIndex]) return res.status(409).json({ error: 'Bu soruyu zaten cevapladın.' });
  const choice = Number(req.body?.choice);
  if (!Number.isInteger(choice) || choice < 0 || choice > 3) return res.status(400).json({ error: 'Geçersiz cevap.' });
  const correct = choice === raceQuestions[qIndex].c;
  player.answers[qIndex] = { choice, correct, at: Date.now() };
  if (correct) player.score += 100;
  res.json({ correct, explanation: raceQuestions[qIndex].why, room: roomView(room, id) });
});

app.listen(PORT, () => {
  console.log(`ELEMENTS is running at http://localhost:${PORT}`);
});
