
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
if (!fs.existsSync(ANNOUNCEMENTS_FILE)) {
  fs.writeFileSync(ANNOUNCEMENTS_FILE, '[]', 'utf8');
}

app.disable('x-powered-by');
app.use(express.json({ limit: '20kb' }));

const allowedOrigins = new Set([
  'https://sbsfilip.github.io',
  'http://localhost:5500',
  'http://127.0.0.1:5500'
]);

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

// --------------------------------------------------
// DUYURULAR
// --------------------------------------------------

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

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/announcements', (_req, res) => {
  const items = readAnnouncements().sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  res.json(items);
});

app.post('/api/announcements', (req, res) => {
  if (!isAdmin(req)) {
    return res.status(401).json({ error: 'Admin password is incorrect.' });
  }

  const title = typeof req.body?.title === 'string'
    ? req.body.title.trim()
    : '';

  const body = typeof req.body?.body === 'string'
    ? req.body.body.trim()
    : '';

  if (!title || !body) {
    return res.status(400).json({
      error: 'Title and announcement text are required.'
    });
  }

  if (title.length > 90 || body.length > 600) {
    return res.status(400).json({
      error: 'Title or announcement is too long.'
    });
  }

  const items = readAnnouncements();

  const item = {
    id: crypto.randomUUID(),
    title,
    body,
    date: new Date().toISOString()
  };

  items.unshift(item);
  writeAnnouncements(items.slice(0, 100));

  res.status(201).json(item);
});

app.delete('/api/announcements/:id', (req, res) => {
  if (!isAdmin(req)) {
    return res.status(401).json({ error: 'Admin password is incorrect.' });
  }

  const items = readAnnouncements();
  const next = items.filter(item => item.id !== req.params.id);

  if (next.length === items.length) {
    return res.status(404).json({ error: 'Announcement not found.' });
  }

  writeAnnouncements(next);
  res.json({ ok: true });
});

// --------------------------------------------------
// GEMINI KİMYA ASİSTANI
// --------------------------------------------------

const aiRequests = new Map();

function allowAiRequest(ip) {
  const now = Date.now();
  const recent = (aiRequests.get(ip) || []).filter(
    time => now - time < 60_000
  );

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

// --------------------------------------------------
// CANLI YARIŞMA SİSTEMİ
// --------------------------------------------------

const liveRooms = new Map();

const ROOM_QUESTION_SECONDS = 10;
const POINTS_PER_CORRECT_ANSWER = 4;
const MAX_ROOM_PLAYERS = 118;

const AVATARS = ['🧑‍🚀', '🤖', '👾', '🦊', '🧙'];

const PLAYER_COLORS = [
  '#7657E8',
  '#E45B83',
  '#168FAD',
  '#D18A32',
  '#329B75',
  '#C05BCB',
  '#5477D9',
  '#D45D45',
  '#758B37',
  '#B45D9A'
];

// Kutucuklar yalnızca görsel konum numarası taşır.
// Element adı, sembolü veya atom numarası kullanılmaz.
function createRandomTileIndexes(count) {
  const indexes = Array.from(
    { length: MAX_ROOM_PLAYERS },
    (_, index) => index
  );

  for (let i = indexes.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexes[i], indexes[j]] = [indexes[j], indexes[i]];
  }

  return indexes.slice(0, count);
}

function cleanRoomCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

const raceQuestions = [
  {
    q: 'Bir atomun temel hâlinde elektron dizilimi 1s² 2s² 2p⁶ 3s² 3p⁵ şeklindedir. Bu atomun en olası iyon yükü hangisidir?',
    a: ['+1', '-1', '+2', '-2'],
    c: 1,
    why: 'Son katmanda 7 elektron bulunduğundan atom bir elektron alarak kararlı hâle geçmeye eğilimlidir.'
  },
  {
    q: 'Aynı sıcaklıkta ve eşit hacimde bulunan iki gazdan birinin basıncı diğerinin iki katıdır. İdeal gaz yaklaşımında bu durum neyi gösterir?',
    a: ['Molekül kütlesi iki katıdır', 'Tanecik sayısı iki katıdır', 'Yoğunluğu kesinlikle aynıdır', 'Ortalama kinetik enerjisi iki katıdır'],
    c: 1,
    why: 'PV = nRT bağıntısına göre sıcaklık ve hacim sabitse basınç mol sayısıyla doğru orantılıdır.'
  },
  {
    q: 'Bir tepkimede sıcaklık artırıldığında hızın artmasının temel nedeni hangisidir?',
    a: ['Aktivasyon enerjisinin azalması', 'Etkin çarpışma sayısının artması', 'Ürünlerin enerjisinin azalması', 'Denge sabitinin her zaman artması'],
    c: 1,
    why: 'Daha fazla tanecik aktivasyon enerjisini aşacak enerjiye sahip olur.'
  },
  {
    q: 'Aşağıdaki maddelerden hangisinin suda çözündüğünde elektrik akımını iletmesi beklenmez?',
    a: ['NaCl', 'HCl', 'C₆H₁₂O₆', 'KNO₃'],
    c: 2,
    why: 'Glikoz suda çözünür ancak iyonlarına ayrışmaz; çözeltisi elektrolit değildir.'
  },
  {
    q: 'Bir tepkimenin denge sabiti Kc çok büyükse hangi yorum yapılabilir?',
    a: ['Tepkime kesinlikle çok hızlıdır', 'Denge ürünler lehinedir', 'Tepkime tersinir değildir', 'Aktivasyon enerjisi sıfırdır'],
    c: 1,
    why: 'Büyük denge sabiti, denge durumunda ürünlerin derişimlerinin girenlere göre baskın olduğunu gösterir.'
  },
  {
    q: 'Periyotta soldan sağa doğru genel olarak atom yarıçapının küçülmesinin temel nedeni nedir?',
    a: ['Katman sayısının azalması', 'Etkin çekirdek yükünün artması', 'Nötron sayısının azalması', 'Elektronların kütlesinin artması'],
    c: 1,
    why: 'Aynı ana enerji düzeyine elektron eklenirken proton sayısı artar ve elektronlar daha güçlü çekilir.'
  },
  {
    q: 'Bir çözeltinin pH değeri 3 iken pH değeri 5 olan çözeltiye göre hidrojen iyonu derişimi kaç kat fazladır?',
    a: ['2', '10', '100', '1000'],
    c: 2,
    why: 'pH ölçeği logaritmiktir. İki pH birimi fark, hidrojen iyonu derişiminde 100 kat fark demektir.'
  },
  {
    q: 'Ekzotermik bir denge tepkimesinde sıcaklık artırılırsa denge hangi yöne kayar?',
    a: ['Ürünlere', 'Girenlere', 'Değişmez', 'Önce ürünlere sonra girenlere'],
    c: 1,
    why: 'Isı ürün gibi düşünüldüğünde sıcaklık artışı dengeyi ısıyı tüketen, yani girenler yönüne kaydırır.'
  },
  {
    q: 'Bir elementin izotopları için aşağıdakilerden hangisi kesinlikle aynıdır?',
    a: ['Nötron sayısı', 'Kütle numarası', 'Proton sayısı', 'Atom kütlesi'],
    c: 2,
    why: 'İzotoplar aynı elementin atomlarıdır; proton sayıları aynıdır, nötron sayıları farklıdır.'
  },
  {
    q: 'Bir tepkimenin katalizör kullanılarak hızlandırılmasıyla ilgili doğru ifade hangisidir?',
    a: ['Denge sabiti değişir', 'Ürün miktarı kesinlikle artar', 'Aktivasyon enerjisi düşer', 'Tepkime entalpisi değişir'],
    c: 2,
    why: 'Katalizör alternatif ve daha düşük aktivasyon enerjili bir tepkime yolu sağlar.'
  },
  {
    q: 'Aşağıdaki bağlardan hangisi elektronegatiflik farkı en büyük iki atom arasında oluşmaya daha yatkındır?',
    a: ['Apolar kovalent', 'Polar kovalent', 'İyonik', 'Metalik'],
    c: 2,
    why: 'Büyük elektronegatiflik farkı elektron aktarımını kolaylaştırır ve iyonik bağ karakterini artırır.'
  },
  {
    q: '0,5 mol NaCl tamamen suda çözündüğünde ideal koşullarda kaç mol iyon oluşur?',
    a: ['0,5', '1,0', '1,5', '2,0'],
    c: 1,
    why: 'NaCl bir Na⁺ ve bir Cl⁻ iyonu oluşturur. 0,5 mol NaCl toplam 1,0 mol iyon verir.'
  },
  {
    q: 'Bir tepkimede basınç artırıldığında gaz hâlindeki ürünlerin mol sayısı gaz hâlindeki girenlerden azsa denge hangi yöne kayar?',
    a: ['Gaz mol sayısının fazla olduğu yöne', 'Gaz mol sayısının az olduğu yöne', 'Her zaman girenlere', 'Basınç dengeyi etkilemez'],
    c: 1,
    why: 'Basınç artışı, dengeyi gaz mol sayısının daha az olduğu tarafa kaydırır.'
  },
  {
    q: 'Bir redoks tepkimesinde yükseltgenme basamağı artan tür için hangi ifade doğrudur?',
    a: ['Elektron almıştır', 'İndirgenmiştir', 'Elektron vermiştir', 'Yükseltgenme basamağı azalmıştır'],
    c: 2,
    why: 'Yükseltgenme, elektron verme ve yükseltgenme basamağının artmasıdır.'
  },
  {
    q: 'Aynı derişimdeki güçlü asit ve zayıf asit çözeltileri karşılaştırıldığında hangisi doğrudur?',
    a: ['Zayıf asit tamamen iyonlaşır', 'Güçlü asit daha fazla iyonlaşır', 'İkisinin pH değeri kesinlikle aynıdır', 'Zayıf asit daha fazla H⁺ oluşturur'],
    c: 1,
    why: 'Güçlü asit suda büyük ölçüde iyonlaşırken zayıf asit kısmen iyonlaşır.'
  },
  {
    q: 'Bir maddenin erime noktası sırasında sıcaklığının sabit kalmasının nedeni nedir?',
    a: ['Isı alışverişinin durması', 'Verilen enerjinin tanecikler arası etkileşimleri aşmaya harcanması', 'Taneciklerin hareketinin tamamen durması', 'Maddenin kütlesinin azalması'],
    c: 1,
    why: 'Hâl değişimi sırasında alınan enerji sıcaklığı artırmak yerine tanecikler arası etkileşimleri değiştirmeye harcanır.'
  },
  {
    q: 'Aşağıdaki moleküllerden hangisinin geometrisi doğrusal yapıdadır?',
    a: ['H₂O', 'NH₃', 'CO₂', 'CH₄'],
    c: 2,
    why: 'CO₂ molekülünde merkez karbonun çevresinde iki elektron bölgesi bulunur ve molekül doğrusal yapıdadır.'
  },
  {
    q: 'Bir çözeltinin derişimi artırılırken çözücü miktarı sabit tutulursa hangi büyüklük kesinlikle artar?',
    a: ['Çözünen madde miktarı', 'Çözücü miktarı', 'Çözeltinin hacmi her durumda', 'Sıcaklık'],
    c: 0,
    why: 'Aynı çözücü miktarında derişimin artması, çözünen madde miktarının artması anlamına gelir.'
  },
  {
    q: 'Bir galvanik pilde elektronlar dış devrede hangi yönde hareket eder?',
    a: ['Katottan anoda', 'Anottan katoda', 'Tuz köprüsünden katoda', 'Elektrolit çözeltisinden anoda'],
    c: 1,
    why: 'Galvanik pilde yükseltgenmenin gerçekleştiği anot elektron verir; elektronlar katoda gider.'
  },
  {
    q: 'Bir tepkimenin entalpi değişimi negatifse aşağıdakilerden hangisi doğrudur?',
    a: ['Endotermiktir', 'Çevreden ısı alır', 'Ekzotermiktir', 'Entropisi kesinlikle azalır'],
    c: 2,
    why: 'Negatif entalpi değişimi sistemin çevreye ısı verdiğini, yani ekzotermik olduğunu gösterir.'
  },
  {
    q: 'Bir atomun iyonlaşma enerjisinin yüksek olması genel olarak neyi gösterir?',
    a: ['Elektron koparmanın zor olduğunu', 'Elektron ilgisinin sıfır olduğunu', 'Nötron sayısının fazla olduğunu', 'Atomun mutlaka metal olduğunu'],
    c: 0,
    why: 'İyonlaşma enerjisi, gaz hâlindeki atomdan elektron koparmak için gereken enerjidir.'
  },
  {
    q: 'Bir tepkimede girenlerin derişimi artırıldığında tepkime hızının artması hangi kuramla açıklanır?',
    a: ['Çarpışma kuramı', 'Atom modeli', 'Dalga mekaniği', 'Kuantum sayıları'],
    c: 0,
    why: 'Derişim artışı birim hacimdeki tanecik sayısını ve etkili çarpışma olasılığını artırır.'
  },
  {
    q: 'Aşağıdaki değişimlerden hangisi kimyasal değişime örnektir?',
    a: ['Buzun erimesi', 'Şekerin suda çözünmesi', 'Demirin paslanması', 'Alkolün buharlaşması'],
    c: 2,
    why: 'Paslanma sırasında demir oksit gibi yeni kimyasal maddeler oluşur.'
  },
  {
    q: 'Bir tampon çözeltinin temel işlevi aşağıdakilerden hangisidir?',
    a: ['Her koşulda pH değerini 7 yapmak', 'Az miktarda asit veya baz eklenince pH değişimini sınırlamak', 'Tüm iyonları çöktürmek', 'Sıcaklığı sabitlemek'],
    c: 1,
    why: 'Tampon çözeltiler, eklenen az miktardaki asit veya baza karşı pH değişimine direnç gösterir.'
  },
  {
    q: 'Bir tepkimenin denge durumunda aşağıdakilerden hangisi gerçekleşir?',
    a: ['Tepkime tamamen durur', 'Girenlerin derişimi sıfırlanır', 'İleri ve geri tepkime hızları eşit olur', 'Ürün ve giren derişimleri eşit olur'],
    c: 2,
    why: 'Kimyasal denge dinamiktir; ileri ve geri tepkime hızları eşitlenir, derişimler sabit kalır.'
  }
];

// --------------------------------------------------
// ODA YARDIMCILARI
// --------------------------------------------------

function assignRandomTiles(room) {
  const players = Object.values(room.players);
  const indexes = createRandomTileIndexes(players.length);

  players.forEach((player, index) => {
    player.tileIndex = indexes[index];
  });
}

function syncRoom(room) {
  if (room.status !== 'running') return;

  const elapsed = Math.max(0, Date.now() - room.startedAt);
  const index = Math.floor(
    elapsed / (ROOM_QUESTION_SECONDS * 1000)
  );

  if (index >= raceQuestions.length) {
    room.status = 'finished';
    room.finishedAt = Date.now();
  } else {
    room.questionIndex = index;
  }
}

function roomView(room, playerId) {
  syncRoom(room);

  const players = Object.values(room.players)
    .map(player => ({
      id: player.id,
      name: player.name,
      avatar: player.avatar,
      color: player.color,
      tileIndex: player.tileIndex,
      score: player.score,
      answered: !!player.answers[room.questionIndex]
    }))
    .sort((a, b) =>
      b.score - a.score || a.name.localeCompare(b.name, 'tr')
    );

  const current = room.status === 'running'
    ? raceQuestions[room.questionIndex]
    : null;

  const remaining = current
    ? Math.max(
        0,
        ROOM_QUESTION_SECONDS -
        Math.floor((Date.now() - room.startedAt) / 1000) %
        ROOM_QUESTION_SECONDS
      )
    : 0;

  return {
    code: room.code,
    status: room.status,
    players,
    playerId,
    isParticipant: !!room.players[playerId],
    questionIndex: room.questionIndex,
    questionCount: raceQuestions.length,
    remainingSeconds: remaining,
    question: current ? {
      q: current.q,
      a: current.a
    } : null,
    myAnswered: !!room.players[playerId]?.answers[room.questionIndex],
    chat: room.chat,
    results: room.status === 'finished' ? players : undefined
  };
}

// --------------------------------------------------
// ODA OLUŞTURMA
// --------------------------------------------------

app.post('/api/race/rooms', (req, res) => {
  if (!isAdmin(req)) {
    return res.status(401).json({
      error: 'Yönetici şifresi hatalı.'
    });
  }

  let code = cleanRoomCode();

  while (liveRooms.has(code)) {
    code = cleanRoomCode();
  }

  const room = {
    code,
    status: 'waiting',
    createdAt: Date.now(),
    startedAt: null,
    questionIndex: 0,
    players: {},
    chat: []
  };

  liveRooms.set(code, room);

  res.status(201).json({
    room: roomView(room, null)
  });
});

// --------------------------------------------------
// ODAYA KATILMA
// --------------------------------------------------

app.post('/api/race/rooms/:code/join', (req, res) => {
  const code = String(req.params.code || '')
    .replace(/\D/g, '')
    .slice(0, 6);

  const room = liveRooms.get(code);

  if (!room) {
    return res.status(404).json({
      error: 'Bu oda koduyla açık bir yarışma bulunamadı.'
    });
  }

  if (room.status !== 'waiting') {
    return res.status(409).json({
      error: 'Yarışma başlamış veya tamamlanmış. Yeni bir odayı bekleyin.'
    });
  }

  const id = String(req.body?.playerId || '').slice(0, 80);

  const name = typeof req.body?.name === 'string'
    ? req.body.name.trim().slice(0, 24)
    : '';

  const requestedAvatar = String(req.body?.avatar || '');
  const avatar = AVATARS.includes(requestedAvatar)
    ? requestedAvatar
    : AVATARS[0];

  if (!id || !name) {
    return res.status(400).json({
      error: 'Profil adını girmen gerekiyor.'
    });
  }

  if (!room.players[id] &&
      Object.keys(room.players).length >= MAX_ROOM_PLAYERS) {
    return res.status(409).json({
      error: 'Bu oda dolu. En fazla 118 kişi katılabilir.'
    });
  }

  if (!room.players[id]) {
    room.players[id] = {
      id,
      name,
      avatar,
      score: 0,
      answers: {},
      tileIndex: null,
      color: PLAYER_COLORS[
        Math.floor(Math.random() * PLAYER_COLORS.length)
      ]
    };
  } else {
    room.players[id].name = name;
    room.players[id].avatar = avatar;
  }

  assignRandomTiles(room);

  res.json(roomView(room, id));
});

// --------------------------------------------------
// ODA BİLGİSİ
// --------------------------------------------------

app.get('/api/race/rooms/:code', (req, res) => {
  const room = liveRooms.get(
    String(req.params.code).replace(/\D/g, '').slice(0, 6)
  );

  if (!room) {
    return res.status(404).json({
      error: 'Yarışma odası bulunamadı.'
    });
  }

  const playerId = String(req.query.playerId || '');

  res.json(roomView(room, playerId));
});

// --------------------------------------------------
// YARIŞMAYI BAŞLATMA
// --------------------------------------------------

app.post('/api/race/rooms/:code/start', (req, res) => {
  if (!isAdmin(req)) {
    return res.status(401).json({
      error: 'Yönetici şifresi hatalı.'
    });
  }

  const room = liveRooms.get(
    String(req.params.code).replace(/\D/g, '').slice(0, 6)
  );

  if (!room) {
    return res.status(404).json({
      error: 'Yarışma odası bulunamadı.'
    });
  }

  if (room.status !== 'waiting') {
    return res.status(409).json({
      error: 'Bu yarışma zaten başlatılmış.'
    });
  }

  if (!Object.keys(room.players).length) {
    return res.status(400).json({
      error: 'Başlatmadan önce en az bir katılımcı katılmalı.'
    });
  }

  room.status = 'running';
  room.startedAt = Date.now();
  room.questionIndex = 0;

  res.json(roomView(room, null));
});

// --------------------------------------------------
// CEVAP GÖNDERME
// --------------------------------------------------

app.post('/api/race/rooms/:code/answer', (req, res) => {
  const room = liveRooms.get(
    String(req.params.code).replace(/\D/g, '').slice(0, 6)
  );

  if (!room) {
    return res.status(404).json({
      error: 'Yarışma odası bulunamadı.'
    });
  }

  syncRoom(room);

  if (room.status !== 'running') {
    return res.status(409).json({
      error: 'Şu anda cevap kabul edilmiyor.'
    });
  }

  const id = String(req.body?.playerId || '');
  const player = room.players[id];

  if (!player) {
    return res.status(403).json({
      error: 'Bu yarışmaya katılmamışsın.'
    });
  }

  const qIndex = room.questionIndex;

  if (Number(req.body?.questionIndex) !== qIndex) {
    return res.status(409).json({
      error: 'Soru süresi doldu. Güncel soruyu bekle.'
    });
  }

  if (player.answers[qIndex]) {
    return res.status(409).json({
      error: 'Bu soruyu zaten cevapladın.'
    });
  }

  const choice = Number(req.body?.choice);

  if (!Number.isInteger(choice) || choice < 0 || choice > 3) {
    return res.status(400).json({
      error: 'Geçersiz cevap.'
    });
  }

  const correct = choice === raceQuestions[qIndex].c;

  player.answers[qIndex] = {
    choice,
    correct,
    at: Date.now()
  };

  if (correct) {
    player.score += POINTS_PER_CORRECT_ANSWER;
  }

  res.json({
    correct,
    points: correct ? POINTS_PER_CORRECT_ANSWER : 0,
    explanation: raceQuestions[qIndex].why,
    room: roomView(room, id)
  });
});

// --------------------------------------------------
// CANLI SOHBET
// --------------------------------------------------

app.post('/api/race/rooms/:code/chat', (req, res) => {
  const room = liveRooms.get(
    String(req.params.code).replace(/\D/g, '').slice(0, 6)
  );

  if (!room) {
    return res.status(404).json({
      error: 'Yarışma odası bulunamadı.'
    });
  }

  const playerId = String(req.body?.playerId || '');
  const player = room.players[playerId];

  if (!player) {
    return res.status(403).json({
      error: 'Sohbete katılmak için önce odaya katılmalısın.'
    });
  }

  const message = typeof req.body?.message === 'string'
    ? req.body.message.trim().slice(0, 240)
    : '';

  if (!message) {
    return res.status(400).json({
      error: 'Mesaj boş olamaz.'
    });
  }

  if (room.status === 'finished') {
    return res.status(409).json({
      error: 'Yarışma tamamlandığı için sohbet kapatıldı.'
    });
  }

  room.chat.push({
    id: crypto.randomUUID(),
    playerId,
    name: player.name,
    avatar: player.avatar,
    message,
    date: Date.now()
  });

  // Son 80 mesaj saklanır.
  if (room.chat.length > 80) {
    room.chat = room.chat.slice(-80);
  }

  res.status(201).json({
    ok: true,
    chat: room.chat
  });
});

// --------------------------------------------------
// SUNUCUYU BAŞLAT
// --------------------------------------------------

app.listen(PORT, () => {
  console.log(`ELEMENTS is running at http://localhost:${PORT}`);
});
