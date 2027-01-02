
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

// --------------------------------------------------
// 3D LABORATUVAR MODELİ (CDN sunucu taraflı aktarım)
// --------------------------------------------------
let labModelBuffer = null;
let labModelFetchPromise = null;

app.get('/api/lab/model.glb', async (_req, res) => {
  try {
    if (!labModelBuffer) {
      if (!labModelFetchPromise) {
        labModelFetchPromise = (async () => {
          const upstream = await fetch('https://cdn.3dassets.dev/assets/37185/v1/model.glb', {
            headers: { Accept: 'model/gltf-binary, application/octet-stream' },
            signal: AbortSignal.timeout(55000)
          });
          if (!upstream.ok) throw new Error('3D model kaynağı HTTP ' + upstream.status + ' yanıtı verdi.');
          const type = upstream.headers.get('content-type') || '';
          if (type.includes('text/html')) throw new Error('3D model kaynağı GLB yerine HTML döndürdü.');
          const data = Buffer.from(await upstream.arrayBuffer());
          if (data.length < 1000 || data.subarray(0, 4).toString() !== 'glTF') {
            throw new Error('Kaynak sunucudan geçerli GLB dosyası alınamadı.');
          }
          return data;
        })().finally(() => { labModelFetchPromise = null; });
      }
      labModelBuffer = await labModelFetchPromise;
    }
    res.setHeader('Content-Type', 'model/gltf-binary');
    res.setHeader('Content-Length', String(labModelBuffer.length));
    res.setHeader('Cache-Control', 'public, max-age=86400, immutable');
    res.setHeader('Access-Control-Allow-Origin', 'https://sbsfilip.github.io');
    res.send(labModelBuffer);
  } catch (error) {
    console.error('Laboratuvar GLB aktarım hatası:', error);
    res.status(502).json({ error: error?.message || '3D model kaynağına erişilemedi.' });
  }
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
// LAB FRIENDS AND SHARED EXPERIMENT ROOMS
// --------------------------------------------------
const labProfiles = new Map();
const labRooms = new Map();
const labInvites = new Map();
const labCode = () => String(Math.floor(100000 + Math.random() * 900000));
const labExpected = id => id === 'titration'
  ? ['beaker','base','indicator','burette','acid','drop']
  : ['chamber','gasA','gasB','open','diffuse'];
function labRoomView(room) {
  const now=Date.now();
  for(const [id,p] of Object.entries(room.participants||{})){
    if(now-Number(p.lastSeen||0)>5000)delete room.participants[id];
  }
  return {
    code: room.code, missionId: room.missionId, hostId: room.hostId, startedAt: room.startedAt,
    step: room.step, actions: room.actions,
    participants: Object.values(room.participants).map(p => ({id:p.id,name:p.name,avatar:p.avatar||'H',flag:p.flag||'🇹🇷',x:Number(p.x)||0,z:Number(p.z)||0,yaw:Number(p.yaw)||0,updatedAt:Number(p.updatedAt)||0})),
    status: room.status
  };
}
app.post('/api/lab/profile', (req,res) => {
  const id=String(req.body?.playerId||'').slice(0,80);
  const name=String(req.body?.name||'').trim().slice(0,24);
  if(!id||!name)return res.status(400).json({error:'Profil adını ve kullanıcı kimliğini kontrol et.'});
  let profile=labProfiles.get(id);
  if(!profile) {
    let code=labCode(); while([...labProfiles.values()].some(p=>p.code===code))code=labCode();
    profile={id,name,code,friends:[],friendRequests:[],sentRequests:[],invites:[]};
  }
  profile.friends ||= [];profile.friendRequests ||= [];profile.sentRequests ||= [];profile.invites ||= [];profile.raceInvites ||= [];profile.name=name;
  const allowedAvatars=new Set(['H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca','Sc','Ti','V','Cr','Mn','Fe','Co','Ni','Cu','Zn','Ga','Ge','As','Se','Br','Kr','Rb','Sr','Y','Zr','Nb','Mo','Tc','Ru','Rh','Pd','Ag','Cd','In','Sn','Sb','Te','I','Xe','Cs','Ba','La','Ce','Pr','Nd','Pm','Sm','Eu','Gd','Tb','Dy','Ho','Er','Tm','Yb','Lu','Hf','Ta','W','Re','Os','Ir','Pt','Au','Hg','Tl','Pb','Bi','Po','At','Rn','Fr','Ra','Ac','Th','Pa','U','Np','Pu','Am','Cm','Bk','Cf','Es','Fm','Md','No','Lr','Rf','Db','Sg','Bh','Hs','Mt','Ds','Rg','Cn','Nh','Fl','Mc','Lv','Ts','Og']);
  const allowedFlags=new Set(['🇹🇷','🇬🇧','🇺🇸','🇩🇪','🇫🇷','🇮🇹','🇯🇵','🇰🇷','🇧🇷','🇨🇦','🇪🇸','🇳🇱']);
  const allowedBadgeNames=new Set(['İlk Adım','Deneyimli','Şampiyon','Mükemmel','Bilim İnsanı','Element Ustası']);
  if(allowedAvatars.has(String(req.body?.avatar||'')))profile.avatar=String(req.body.avatar);
  if(allowedFlags.has(String(req.body?.flag||'')))profile.flag=String(req.body.flag);
  if(Array.isArray(req.body?.badges))profile.badges=req.body.badges.filter(b=>b&&allowedBadgeNames.has(String(b.name))).slice(0,6).map(b=>({name:String(b.name),icon:String(b.icon||'✦').slice(0,8)}));
  profile.lastSeen=Date.now();labProfiles.set(id,profile);
  res.json({code:profile.code,name:profile.name});
});
app.get('/api/lab/friends/:id',(req,res)=>{
  const p=labProfiles.get(String(req.params.id));if(!p)return res.status(404).json({error:'Profil bulunamadı.'});
  p.friends ||= [];p.friendRequests ||= [];p.sentRequests ||= [];p.invites ||= [];
  const friends=p.friends.map(id=>{const f=labProfiles.get(id);return f?{id:f.id,name:f.name,code:f.code,avatar:f.avatar||'H',flag:f.flag||'🇹🇷',badges:Array.isArray(f.badges)?f.badges:[],online:Date.now()-(f.lastSeen||0)<45000}:null;}).filter(Boolean);
  const requests=p.friendRequests.map(r=>{const f=labProfiles.get(r.fromId);return f?{id:f.id,name:f.name,code:f.code,online:Date.now()-(f.lastSeen||0)<45000}:null;}).filter(Boolean);
  const sentRequests=p.sentRequests.map(id=>{const f=labProfiles.get(id);return f?{id:f.id,name:f.name}:null;}).filter(Boolean);
  const invites=p.invites.map(code=>{const r=labRooms.get(code);return r?{code,missionId:r.missionId,host:r.participants[r.hostId]?.name||'Arkadaşın'}:null;}).filter(Boolean);
  res.json({friends,requests,sentRequests,invites,code:p.code});
});
app.post('/api/lab/friends',(req,res)=>{
  const id=String(req.body?.playerId||''),code=String(req.body?.friendCode||'').replace(/\D/g,'').slice(0,6);
  const p=labProfiles.get(id),f=[...labProfiles.values()].find(x=>x.code===code);
  if(!p||!f)return res.status(404).json({error:'Bu arkadaş koduyla kayıtlı bir profil bulunamadı. Arkadaşının siteye en az bir kez girmiş olması gerekiyor.'});
  if(f.id===id)return res.status(400).json({error:'Kendini arkadaş olarak ekleyemezsin.'});
  p.friends ||= [];p.friendRequests ||= [];p.sentRequests ||= [];
  f.friends ||= [];f.friendRequests ||= [];f.sentRequests ||= [];
  if(p.friends.includes(f.id))return res.status(409).json({error:'Bu kişi zaten arkadaş listende.'});
  if(p.friendRequests.some(r=>r.fromId===f.id))return res.status(409).json({error:'Bu kişi sana zaten arkadaşlık isteği göndermiş. Gelen isteklerden kabul edebilirsin.'});
  if(f.friendRequests.some(r=>r.fromId===id)||p.sentRequests.includes(f.id))return res.status(409).json({error:'Bu kişiye zaten arkadaşlık isteği gönderdin.'});
  f.friendRequests.push({fromId:id,createdAt:Date.now()});
  if(!p.sentRequests.includes(f.id))p.sentRequests.push(f.id);
  res.status(201).json({ok:true,requestSent:true,friend:{id:f.id,name:f.name}});
});
app.post('/api/lab/friend-requests/:fromId/accept',(req,res)=>{
  const id=String(req.body?.playerId||''),fromId=String(req.params.fromId||'');
  const p=labProfiles.get(id),f=labProfiles.get(fromId);
  if(!p||!f)return res.status(404).json({error:'Kullanıcı bulunamadı.'});
  p.friends ||= [];p.friendRequests ||= [];p.sentRequests ||= [];
  f.friends ||= [];f.friendRequests ||= [];f.sentRequests ||= [];
  if(!p.friendRequests.some(r=>r.fromId===fromId))return res.status(404).json({error:'Arkadaşlık isteği bulunamadı veya daha önce yanıtlandı.'});
  if(!p.friends.includes(fromId))p.friends.push(fromId);
  if(!f.friends.includes(id))f.friends.push(id);
  p.friendRequests=p.friendRequests.filter(r=>r.fromId!==fromId);
  f.sentRequests=f.sentRequests.filter(friendId=>friendId!==id);
  res.json({ok:true,friend:{id:f.id,name:f.name}});
});
app.post('/api/lab/friend-requests/:fromId/decline',(req,res)=>{
  const id=String(req.body?.playerId||''),fromId=String(req.params.fromId||'');
  const p=labProfiles.get(id),f=labProfiles.get(fromId);
  if(!p||!f)return res.status(404).json({error:'Kullanıcı bulunamadı.'});
  p.friendRequests ||= [];f.sentRequests ||= [];
  if(!p.friendRequests.some(r=>r.fromId===fromId))return res.status(404).json({error:'Arkadaşlık isteği bulunamadı veya daha önce yanıtlandı.'});
  p.friendRequests=p.friendRequests.filter(r=>r.fromId!==fromId);
  f.sentRequests=f.sentRequests.filter(friendId=>friendId!==id);
  res.json({ok:true,declined:true});
});
app.post('/api/lab/rooms',(req,res)=>{
  const id=String(req.body?.playerId||''),missionId=String(req.body?.missionId||'');
  const p=labProfiles.get(id);if(!p||!['titration','diffusion'].includes(missionId))return res.status(400).json({error:'Profil veya deney bilgisi geçersiz.'});
  let code=labCode();while(labRooms.has(code))code=labCode();
  const room={code,missionId,hostId:id,startedAt:null,step:0,actions:[],status:'waiting',participants:{[id]:{id,name:p.name,avatar:p.avatar||'H',flag:p.flag||'🇹🇷',x:0,z:5,yaw:0,lastSeen:Date.now()}}};
  labRooms.set(code,room);res.status(201).json({room:labRoomView(room)});
});
app.post('/api/lab/rooms/:code/invite',(req,res)=>{
  const room=labRooms.get(String(req.params.code)),id=String(req.body?.playerId||''),friendId=String(req.body?.friendId||'');
  const p=labProfiles.get(id),f=labProfiles.get(friendId);
  if(!room||room.status!=='waiting'||room.hostId!==id||!p||!f||!p.friends.includes(friendId))return res.status(404).json({error:'Arkadaş veya bekleme odası bulunamadı.'});
  f.labInvites ||= [];f.labInvites=f.labInvites.filter(inv=>Date.now()-Number(inv.createdAt||0)<10000);
  if(f.labInvites.some(inv=>inv.roomCode===room.code))return res.status(409).json({error:'Bu arkadaş zaten davet edildi.'});
  f.labInvites.push({id:crypto.randomUUID(),roomCode:room.code,fromId:id,fromName:p.name,missionId:room.missionId,missionTitle:room.missionId==='titration'?'Asit–Baz Titrasyonu':'Gaz Difüzyonu',createdAt:Date.now()});
  res.json({ok:true});
});
app.get('/api/lab/notifications/:playerId',(req,res)=>{
  const p=labProfiles.get(String(req.params.playerId||''));if(!p)return res.json({invites:[]});
  p.labInvites ||= [];p.labInvites=p.labInvites.filter(inv=>Date.now()-Number(inv.createdAt||0)<10000&&labRooms.get(inv.roomCode)?.status==='waiting');
  res.json({invites:p.labInvites});
});
app.post('/api/lab/invites/:inviteId/:decision',(req,res)=>{
  const id=String(req.body?.playerId||''),decision=String(req.params.decision||''),p=labProfiles.get(id);
  if(!p)return res.status(404).json({error:'Profil bulunamadı.'});
  p.labInvites ||= [];const index=p.labInvites.findIndex(inv=>inv.id===String(req.params.inviteId||'')&&Date.now()-Number(inv.createdAt||0)<10000);
  if(index<0)return res.status(404).json({error:'Davet artık geçerli değil.'});
  const invite=p.labInvites[index],room=labRooms.get(invite.roomCode);
  if(decision==='decline'){p.labInvites.splice(index,1);return res.json({ok:true,declined:true});}
  if(decision!=='accept')return res.status(400).json({error:'Geçersiz işlem.'});
  if(!room||room.status!=='waiting')return res.status(409).json({error:'Bekleme odası artık açık değil.'});
  const spawnIndex=Object.keys(room.participants).length;room.participants[id]={id,name:p.name,avatar:p.avatar||'H',flag:p.flag||'🇹🇷',x:((spawnIndex%3)-1)*1.8,z:3-Math.floor(spawnIndex/3)*1.8,yaw:0,lastSeen:Date.now()};p.labInvites.splice(index,1);
  res.json({room:labRoomView(room)});
});
app.post('/api/lab/rooms/:code/start',(req,res)=>{
  const room=labRooms.get(String(req.params.code)),id=String(req.body?.playerId||'');
  if(!room)return res.status(404).json({error:'Deney odası bulunamadı.'});
  if(room.hostId!==id)return res.status(403).json({error:'Deneyi yalnızca odayı oluşturan kişi başlatabilir.'});
  if(room.status!=='waiting')return res.status(409).json({error:'Deney zaten başlatıldı.'});
  room.status='running';room.startedAt=Date.now();res.json({room:labRoomView(room)});
});
app.post('/api/lab/rooms/:code/position',(req,res)=>{
  const room=labRooms.get(String(req.params.code)),id=String(req.body?.playerId||''),p=room?.participants?.[id];
  if(!room||!p)return res.status(403).json({error:'Bu deney odasına katılmamışsın.'});
  const x=Number(req.body?.x),z=Number(req.body?.z),yaw=Number(req.body?.yaw);
  if(!Number.isFinite(x)||!Number.isFinite(z)||!Number.isFinite(yaw))return res.status(400).json({error:'Konum bilgisi geçersiz.'});
  p.x=Math.max(-10,Math.min(10,x));p.z=Math.max(-6.5,Math.min(7,z));p.yaw=yaw;p.lastSeen=Date.now();p.updatedAt=Date.now();
  res.json({ok:true});
});
app.post('/api/lab/rooms/:code/leave',(req,res)=>{
  const room=labRooms.get(String(req.params.code)),id=String(req.body?.playerId||'');
  if(!room||!room.participants?.[id])return res.json({left:false});
  delete room.participants[id];
  res.json({left:true});
});
app.get('/api/lab/rooms/:code',(req,res)=>{
  const room=labRooms.get(String(req.params.code));if(!room)return res.status(404).json({error:'Deney odası bulunamadı.'});
  res.json({room:labRoomView(room),remaining:Math.max(0,300-Math.floor((Date.now()-room.startedAt)/1000))});
});
app.post('/api/lab/rooms/:code/action',(req,res)=>{
  const room=labRooms.get(String(req.params.code)),id=String(req.body?.playerId||''),action=String(req.body?.action||'');
  if(!room||!room.participants[id])return res.status(403).json({error:'Bu deney odasına katılmamışsın.'});
  if(room.status!=='running')return res.status(409).json({error:'Deney henüz başlatılmadı.'});
  if(Date.now()-room.startedAt>300000){room.status='finished';return res.status(409).json({error:'Deney süresi doldu.'});}
  const expected=labExpected(room.missionId);
  if(action!==expected[room.step])return res.status(409).json({error:'Bu adım henüz yapılamaz. Sıradaki işlemi kontrol et.'});
  room.actions.push({action,by:id,at:Date.now()});room.step++;
  if(room.step===expected.length)room.status='finished';
  res.json({room:labRoomView(room),remaining:Math.max(0,300-Math.floor((Date.now()-room.startedAt)/1000))});
});


app.post('/api/lab/friends/:friendId/remove',(req,res)=>{
  const id=String(req.body?.playerId||''),friendId=String(req.params.friendId||'');
  const p=labProfiles.get(id),f=labProfiles.get(friendId);
  if(!p||!f)return res.status(404).json({error:'Kullanıcı bulunamadı.'});
  p.friends ||= [];f.friends ||= [];
  if(!p.friends.includes(friendId))return res.status(404).json({error:'Bu kişi arkadaş listende değil.'});
  p.friends=p.friends.filter(x=>x!==friendId);
  f.friends=f.friends.filter(x=>x!==id);
  res.json({ok:true,removed:true});
});
app.post('/api/lab/friends/by-id',(req,res)=>{
  const id=String(req.body?.playerId||''),friendId=String(req.body?.friendId||'');
  const sender=labProfiles.get(id),recipient=labProfiles.get(friendId);
  if(!sender||!recipient)return res.status(404).json({error:'Kullanıcı profili bulunamadı.'});
  if(id===friendId)return res.status(400).json({error:'Kendine arkadaşlık isteği gönderemezsin.'});
  sender.friends ||= [];sender.friendRequests ||= [];sender.sentRequests ||= [];
  recipient.friends ||= [];recipient.friendRequests ||= [];recipient.sentRequests ||= [];
  if(sender.friends.includes(friendId))return res.status(409).json({error:'Bu kişi zaten arkadaşın.'});
  if(sender.sentRequests.includes(friendId)||recipient.friendRequests.some(r=>r.fromId===id))return res.status(409).json({error:'Bu kişiye zaten istek gönderdin.'});
  if(sender.friendRequests.some(r=>r.fromId===friendId))return res.status(409).json({error:'Bu kişinin sana gönderdiği isteği kabul edebilirsin.'});
  recipient.friendRequests.push({fromId:id,createdAt:Date.now()});
  sender.sentRequests.push(friendId);
  res.status(201).json({ok:true,requestSent:true});
});
app.post('/api/race/rooms/:code/invite',(req,res)=>{
  const code=String(req.params.code||'').replace(/\D/g,'').slice(0,6);
  const room=liveRooms.get(code),fromId=String(req.body?.playerId||''),friendId=String(req.body?.friendId||'');
  const sender=labProfiles.get(fromId),recipient=labProfiles.get(friendId);
  if(!room||room.status!=='waiting')return res.status(404).json({error:'Bekleme odası bulunamadı veya yarışma başladı.'});
  if(!room.players[fromId]||!sender||!recipient||!sender.friends?.includes(friendId))return res.status(403).json({error:'Yalnızca arkadaşlarını bu odaya davet edebilirsin.'});
  recipient.raceInvites ||= [];
  recipient.raceInvites=recipient.raceInvites.filter(invite=>Date.now()-Number(invite.createdAt||0)<10000);
  if(recipient.raceInvites.some(invite=>invite.roomCode===code&&invite.fromId===fromId))return res.status(409).json({error:'Bu davet zaten gönderilmiş.'});
  recipient.raceInvites.push({id:crypto.randomUUID(),roomCode:code,fromId,fromName:sender.name,createdAt:Date.now()});
  res.status(201).json({ok:true});
});
app.get('/api/race/notifications/:playerId',(req,res)=>{
  const profile=labProfiles.get(String(req.params.playerId||''));
  if(!profile)return res.json({invites:[]});
  profile.raceInvites ||= [];
  profile.raceInvites=profile.raceInvites.filter(invite=>Date.now()-Number(invite.createdAt||0)<10000&&liveRooms.get(invite.roomCode)?.status==='waiting');
  res.json({invites:profile.raceInvites});
});
app.post('/api/race/invites/:inviteId/:decision',(req,res)=>{
  const playerId=String(req.body?.playerId||''),decision=String(req.params.decision||'');
  const profile=labProfiles.get(playerId);
  if(!profile)return res.status(404).json({error:'Profil bulunamadı.'});
  profile.raceInvites ||= [];
  const index=profile.raceInvites.findIndex(invite=>invite.id===String(req.params.inviteId||'')&&Date.now()-Number(invite.createdAt||0)<10000);
  if(index<0)return res.status(404).json({error:'Davet artık geçerli değil.'});
  const invite=profile.raceInvites[index],room=liveRooms.get(invite.roomCode);
  if(decision==='decline'){profile.raceInvites.splice(index,1);return res.json({ok:true,declined:true});}
  if(decision!=='accept')return res.status(400).json({error:'Geçersiz işlem.'});
  if(!room||room.status!=='waiting')return res.status(409).json({error:'Yarışma başlamış veya sona ermiş.'});
  if(!room.players[playerId]){
    if(Object.keys(room.players).length>=MAX_ROOM_PLAYERS)return res.status(409).json({error:'Bekleme odası dolu.'});
    const flags=['🇹🇷','🇬🇧','🇺🇸','🇩🇪','🇫🇷','🇮🇹','🇯🇵','🇰🇷','🇧🇷','🇨🇦','🇪🇸','🇳🇱'];
    room.players[playerId]={id:playerId,name:profile.name,avatar:AVATARS.includes(profile.avatar)?profile.avatar:AVATARS[0],flag:flags.includes(profile.flag)?profile.flag:'🇹🇷',badges:Array.isArray(profile.badges)?profile.badges:[],score:0,answers:{},tileIndex:null,color:PLAYER_COLORS[Math.floor(Math.random()*PLAYER_COLORS.length)]};
    assignRandomTiles(room);
  }
  profile.raceInvites.splice(index,1);
  res.json({ok:true,room:roomView(room,playerId)});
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

const AVATARS = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca', 'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn', 'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr', 'Rb', 'Sr', 'Y', 'Zr', 'Nb', 'Mo', 'Tc', 'Ru', 'Rh', 'Pd', 'Ag', 'Cd', 'In', 'Sn', 'Sb', 'Te', 'I', 'Xe', 'Cs', 'Ba', 'La', 'Ce', 'Pr', 'Nd', 'Pm', 'Sm', 'Eu', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Tm', 'Yb', 'Lu', 'Hf', 'Ta', 'W', 'Re', 'Os', 'Ir', 'Pt', 'Au', 'Hg', 'Tl', 'Pb', 'Bi', 'Po', 'At', 'Rn', 'Fr', 'Ra', 'Ac', 'Th', 'Pa', 'U', 'Np', 'Pu', 'Am', 'Cm', 'Bk', 'Cf', 'Es', 'Fm', 'Md', 'No', 'Lr', 'Rf', 'Db', 'Sg', 'Bh', 'Hs', 'Mt', 'Ds', 'Rg', 'Cn', 'Nh', 'Fl', 'Mc', 'Lv', 'Ts', 'Og'];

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
    q: 'Lantanit serisi periyodik tabloda hangi atom numaraları arasındaki elementleri kapsar?',
    a: ['21–35', '57–71', '72–86', '89–103'],
    c: 1,
    why: 'Lantanitler, atom numaraları 57 olan lantandan 71 olan lutesyuma kadar uzanan 15 elementtir.'
  },
  {
    q: 'Aktinit serisinin tamamının radyoaktif olmasının temel sonucu aşağıdakilerden hangisidir?',
    a: ['Hepsinin yalnızca +3 yükseltgenme basamağı göstermesi', 'Kararlı izotoplarının bulunmaması', 'Tamamının doğada hiç bulunmaması', 'Hepsinin oda sıcaklığında gaz olması'],
    c: 1,
    why: 'Aktinitlerin bilinen izotoplarının tümü radyoaktiftir; ancak bazıları, özellikle toryum ve uranyum, doğada bulunur.'
  },
  {
    q: 'Lantanitlarda atom yarıçapının seri boyunca genel olarak küçülmesine ne ad verilir?',
    a: ['Aktinit etkisi', 'Lantanit büzülmesi', 'İyonlaşma sıçraması', 'Hibritleşme'],
    c: 1,
    why: '4f elektronlarının perdeleme etkisi zayıftır. Proton sayısı arttıkça etkin çekirdek çekimi artar ve yarıçap küçülür.'
  },
  {
    q: 'Lantanit büzülmesinin temel nedeni aşağıdakilerden hangisidir?',
    a: ['4f elektronlarının çekirdeği çok güçlü perdelemesi', '4f elektronlarının zayıf perdeleme yapması', 'Nötron sayısının azalması', 'Her elementte yeni bir elektron katmanının eklenmesi'],
    c: 1,
    why: '4f elektronları çekirdek yükündeki artışı yeterince perdeleyemez; bu nedenle dış elektronlar daha güçlü çekilir.'
  },
  {
    q: 'Neodimyumun teknolojide öne çıkan kullanım alanı hangisidir?',
    a: ['Çok güçlü kalıcı mıknatısların üretimi', 'Sofra tuzunun iyotlanması', 'Kurşun-asit akülerde elektrolit', 'Camın temel silikat bileşeni'],
    c: 0,
    why: 'Neodimyum-demir-bor (NdFeB) mıknatısları, yüksek manyetik güçleri nedeniyle motorlarda, kulaklıklarda ve rüzgâr türbinlerinde kullanılır.'
  },
  {
    q: 'Europiyum bileşiklerinin ekran ve aydınlatma teknolojilerindeki bilinen işlevi hangisidir?',
    a: ['Kırmızı ışık yayan fosforlarda kullanılması', 'Pil elektrolitini oluşturması', 'Camın saydamlığını tamamen yok etmesi', 'Süperiletkenlerin tamamında zorunlu olması'],
    c: 0,
    why: 'Europiyum katkılı fosforlar özellikle kırmızı ışık üretiminde kullanılmıştır; terbiyum ise yeşil ışık fosforlarıyla ilişkilidir.'
  },
  {
    q: 'Gadolinyum içeren bazı bileşiklerin tıpta kullanılmasının temel nedeni nedir?',
    a: ['Manyetik özellikleriyle MR görüntülemede kontrastı artırabilmeleri', 'Röntgen ışınlarını tamamen üretmeleri', 'Kandaki oksijeni kimyasal olarak bağlamaları', 'Radyoaktif olmadan PET ışını yaymaları'],
    c: 0,
    why: 'Uygun şelatlı gadolinyum bileşikleri, manyetik özellikleri sayesinde bazı MR incelemelerinde kontrast madde olarak kullanılır.'
  },
  {
    q: 'Seryum(IV) oksidin (CeO₂) endüstride öne çıkan kullanım alanlarından biri hangisidir?',
    a: ['Cam ve optik yüzeylerin parlatılması', 'Sofra şekerinin tatlandırılması', 'Saf suyun elektrolizi', 'Alüminyum folyonun ana hammaddesi'],
    c: 0,
    why: 'Seryum oksit, cam ve hassas optik yüzeylerin parlatılmasında ve bazı katalitik uygulamalarda kullanılır.'
  },
  {
    q: 'Lantan-nikel alaşımlarının (ör. LaNi₅) önemli uygulaması aşağıdakilerden hangisidir?',
    a: ['Hidrojen depolama', 'Uranyum zenginleştirme', 'Klor üretimi', 'Nükleer fisyonu başlatma'],
    c: 0,
    why: 'Bazı lantanit-nikel alaşımları hidrojeni soğurup bırakabildiği için metal hidrür tipi hidrojen depolama sistemlerinde kullanılır.'
  },
  {
    q: 'Prometyumun diğer lantanitlerden ayrılan önemli özelliği hangisidir?',
    a: ['Doğada kararlı izotoplarının bulunması', 'Bütün izotoplarının radyoaktif olması', 'Bir soy gaz olması', 'Lantanit serisine ait olmaması'],
    c: 1,
    why: 'Prometyumun kararlı izotopu yoktur; doğada yalnızca çok küçük miktarlarda, radyoaktif bozunma süreçleriyle oluşabilir.'
  },
  {
    q: '“Nadir toprak elementleri” ifadesiyle ilgili bilimsel açıdan en doğru yorum hangisidir?',
    a: ['Bu elementlerin tamamı yerkabuğunda son derece az bulunur', 'Hepsi yalnızca meteor taşlarında bulunur', 'Bazıları görece bol olsa da ekonomik yoğunlukta yatakları sınırlı olabilir', 'Hepsi aynı mineral içinde saf hâlde bulunur'],
    c: 2,
    why: '“Nadir” adı yanıltıcı olabilir. Bazı nadir toprak elementleri yerkabuğunda çok seyrek değildir; ekonomik olarak işletilebilir yoğun yatakların oluşması daha sınırlıdır.'
  },
  {
    q: 'Skandiyum ve itriyum neden çoğu sınıflandırmada nadir toprak elementleriyle birlikte anılır?',
    a: ['Lantanitlerle benzer kimyasal davranış ve cevher birlikteliği gösterebildikleri için', 'İkisi de aktinit olduğu için', 'İkisi de radyoaktif olduğu için', 'Yalnızca +1 iyonu oluşturdukları için'],
    c: 0,
    why: 'Nadir toprak elementleri grubu genellikle 15 lantanitin yanı sıra skandiyum ve itriyum olarak tanımlanır.'
  },
  {
    q: 'Nadir toprak elementlerinin cevherlerden birbirinden ayrılması neden zor olabilir?',
    a: ['Kimyasal özellikleri ve iyon yarıçapları birbirine çok benzediği için', 'Hepsi gaz hâlinde bulunduğu için', 'Suda hiçbir koşulda çözünmedikleri için', 'Hepsi aynı atom numarasına sahip olduğu için'],
    c: 0,
    why: 'Lantanitlerin çoğunlukla +3 iyonu oluşturması ve iyon yarıçaplarının yakın olması, seçici ayırmayı güçleştirir.'
  },
  {
    q: 'Lantanitlerin en yaygın yükseltgenme basamağı hangisidir?',
    a: ['+1', '+2', '+3', '+7'],
    c: 2,
    why: 'Lantanitlerde +3 en yaygın yükseltgenme basamağıdır; bazı elementlerde +2 veya +4 durumları da kararlı olabilir.'
  },
  {
    q: 'Lantanit kimyasında seryumun +4, europiyumun ise +2 hâlini gösterebilmesi neyi ortaya koyar?',
    a: ['Lantanitlerin hiçbirinin değişken yükseltgenme basamağı göstermediğini', 'Bazı elektron dizilimlerinin ek kararlılık sağlayabildiğini', 'Tüm lantanitlerin aynı iyon yarıçapına sahip olduğunu', '4f orbitallerinin hiç dolmadığını'],
    c: 1,
    why: 'Boş, yarı dolu veya dolmaya yakın 4f alt kabukları bazı iyonların +2 ya da +4 durumlarını görece kararlı kılabilir.'
  },
  {
    q: 'Aktinitlerin lantanitlere kıyasla daha değişken yükseltgenme basamakları gösterebilmesinin önemli nedeni nedir?',
    a: ['5f, 6d ve 7s orbitallerinin enerji bakımından yakın olması', 'Aktinitlerde proton bulunmaması', '5f orbitallerinin tamamen dolu olması', 'Aktinitlerin tamamının ametal olması'],
    c: 0,
    why: 'Aktinitlerde 5f, 6d ve 7s orbitallerinin enerjileri birbirine yakın olduğundan farklı sayıda elektron bağ oluşumuna katılabilir.'
  },
  {
    q: 'Uranyum-235’in nükleer enerji üretiminde önemli olmasının nedeni hangisidir?',
    a: ['Uygun koşullarda nötron soğurarak fisyona uğrayabilmesi', 'Kararlı ve radyoaktif olmayan tek uranyum izotopu olması', 'Kimyasal tepkimelerde hiç enerji açığa çıkarmaması', 'Yalnızca alfa ışını yayması'],
    c: 0,
    why: 'U-235, uygun enerjili nötronlarla zincirleme fisyon tepkimesini sürdürebilen bölünebilir bir izotoptur.'
  },
  {
    q: 'Uranyum-238’in nötron yakalamasıyla plütonyum-239 üretilebilmesi hangi kavramla ilişkilidir?',
    a: ['Transmutasyon ve nötron yakalama', 'Basit fiziksel çözünme', 'Asit-baz nötralleşmesi', 'İzomerleşme'],
    c: 0,
    why: 'U-238 nötron yakalayıp ardışık beta bozunmaları geçirerek Pu-239’a dönüşebilir; bu nükleer dönüşümdür.'
  },
  {
    q: 'Toryum-232 için “üretken (fertile) madde” denmesinin nedeni nedir?',
    a: ['Nötron yakalayarak uygun dönüşüm zinciriyle bölünebilir U-233 oluşturabilmesi', 'Her koşulda doğrudan kolayca fisyon yapması', 'Kararlı bir soy gaz olması', 'Kimyasal olarak uranyumla aynı element olması'],
    c: 0,
    why: 'Th-232 kendiliğinden termal nötronlarla kolay bölünen bir izotop değildir; nötron yakalama ve beta bozunmalarıyla bölünebilir U-233’e dönüştürülebilir.'
  },
  {
    q: 'Aktinit serisinde atom numarası arttıkça radyoaktif bozunma açısından hangi genel ifade doğrudur?',
    a: ['Bütün izotopların yarı ömrü aynı olur', 'İzotopların kararlılığı ve yarı ömürleri büyük ölçüde değişebilir', 'Radyoaktiflik zorunlu olarak azalır', 'Nötron sayısı proton sayısına eşitlenir'],
    c: 1,
    why: 'Aktinit izotoplarının yarı ömürleri çok geniş bir aralıkta değişir; elementin atom numarası tek başına yarı ömrü belirlemez.'
  },
  {
    q: 'Nadir toprak madenciliğinde çevresel risklerin önemli bir kaynağı hangisidir?',
    a: ['Cevherin işlenmesi sırasında oluşan atıklar ve kimyasal çözeltiler', 'Elementlerin tümünün oda sıcaklığında gaz olması', 'Madenciliğin hiç su kullanmaması', 'Cevherlerin kendiliğinden tamamen zararsız hâle gelmesi'],
    c: 0,
    why: 'Cevher zenginleştirme ve kimyasal ayırma süreçleri atık su, kimyasal kalıntı ve uygun yönetilmezse kirlenme riski oluşturabilir.'
  },
  {
    q: 'Bazı nadir toprak yataklarında toryum ve uranyumun birlikte bulunması neden ek önlem gerektirir?',
    a: ['Radyoaktif atık ve maruziyet riskleri doğurabileceği için', 'Bu elementler cevherin manyetikliğini tamamen yok ettiği için', 'Tüm mineralleri anında gaza dönüştürdüğü için', 'Nadir toprak elementlerini kararlı izotoplara çevirdiği için'],
    c: 0,
    why: 'Toryum ve uranyum içeren yan mineraller, madencilik atıklarının radyoaktivite açısından izlenmesini gerektirebilir.'
  },
  {
    q: 'Nadir toprak elementlerinin geri dönüşümünün stratejik önemi en iyi nasıl açıklanır?',
    a: ['Birincil madencilik ihtiyacını ve tedarik risklerini azaltmaya katkı sağlayabilir', 'Bütün elementleri başka elementlere dönüştürür', 'Nadir toprak ihtiyacını her durumda sıfırlar', 'Geri dönüşümde kimyasal ayırma gerekmez'],
    c: 0,
    why: 'Özellikle mıknatıslar, elektronik atıklar ve batarya bileşenlerinden geri kazanım, kaynak verimliliğini ve tedarik güvenliğini destekler.'
  },
  {
    q: 'Bir rüzgâr türbininde neodimyum içeren güçlü mıknatısların tercih edilmesi hangi mühendislik avantajını sağlayabilir?',
    a: ['Daha küçük ve hafif jeneratör tasarımlarına olanak vermesi', 'Türbin kanatlarının rüzgâra ihtiyaç duymamasını sağlaması', 'Elektrik üretimini kimyasal yanmaya çevirmesi', 'Jeneratörde manyetik alanı gereksiz kılması'],
    c: 0,
    why: 'Yüksek enerji yoğunluklu NdFeB mıknatısları, bazı doğrudan tahrikli jeneratörlerde kompakt ve verimli tasarımlara katkı sağlar.'
  },
  {
    q: 'Nadir toprak elementlerine yönelik tedarik zinciri riskleri neden yalnızca rezerv miktarıyla açıklanamaz?',
    a: ['Madencilik, rafinasyon, ayırma teknolojisi ve üretim kapasitesi de belirleyicidir', 'Elementlerin atom numaraları her yıl değişir', 'Bütün ülkelerde aynı cevher kalitesi vardır', 'Kimyasal özellikler ekonomik değeri etkilemez'],
    c: 0,
    why: 'Rezervlerin yanında rafinasyon altyapısı, ayırma kapasitesi, çevre izinleri ve üretimin coğrafi dağılımı da tedarik güvenliğini etkiler.'
  },

];

// --------------------------------------------------
// ODA YARDIMCILARI
// --------------------------------------------------

function assignRandomTiles(room) {
  const players = Object.values(room.players);
  const used = new Set(
    players
      .filter(player => Number.isInteger(player.tileIndex))
      .map(player => player.tileIndex)
  );
  const free = Array.from(
    { length: MAX_ROOM_PLAYERS },
    (_, index) => index
  ).filter(index => !used.has(index));

  // Var olan oyuncuların kutuları korunur; yalnızca yeni oyuncuya boş kutu atanır.
  players.forEach(player => {
    if (!Number.isInteger(player.tileIndex) ||
        player.tileIndex < 0 ||
        player.tileIndex >= MAX_ROOM_PLAYERS) {
      const randomIndex = Math.floor(Math.random() * free.length);
      player.tileIndex = free.splice(randomIndex, 1)[0];
    }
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
      flag: player.flag || '🇹🇷',
      badges: Array.isArray(player.badges) ? player.badges : [],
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
  const allowedFlags = ['🇹🇷','🇬🇧','🇺🇸','🇩🇪','🇫🇷','🇮🇹','🇯🇵','🇰🇷','🇧🇷','🇨🇦','🇪🇸','🇳🇱'];
  const requestedFlag = String(req.body?.flag || '🇹🇷');
  const flag = allowedFlags.includes(requestedFlag) ? requestedFlag : '🇹🇷';
  const allowedBadgeNames = new Set(['İlk Adım','Deneyimli','Şampiyon','Mükemmel','Bilim İnsanı','Element Ustası']);
  const badges = Array.isArray(req.body?.badges) ? req.body.badges
    .filter(b => b && allowedBadgeNames.has(String(b.name)))
    .slice(0, 6)
    .map(b => ({name:String(b.name),icon:String(b.icon || '✦').slice(0,8)})) : [];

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
      flag,
      badges,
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
    room.players[id].flag = flag;
    room.players[id].badges = badges;
  }

  assignRandomTiles(room);

  let socialProfile=labProfiles.get(id);
  if(!socialProfile){
    let friendCode=labCode();
    while([...labProfiles.values()].some(profile=>profile.code===friendCode))friendCode=labCode();
    socialProfile={id,name,code:friendCode,friends:[],friendRequests:[],sentRequests:[],invites:[],raceInvites:[]};
  }
  socialProfile.name=name;
  socialProfile.avatar=avatar;
  socialProfile.flag=flag;
  socialProfile.badges=badges;
  socialProfile.lastSeen=Date.now();
  socialProfile.friends ||= [];
  socialProfile.friendRequests ||= [];
  socialProfile.sentRequests ||= [];
  socialProfile.invites ||= [];
  socialProfile.raceInvites ||= [];
  labProfiles.set(id,socialProfile);

  res.json(roomView(room, id));
});

// --------------------------------------------------
// ODA BİLGİSİ
// --------------------------------------------------

app.post('/api/race/rooms/:code/leave', (req, res) => {
  const code = String(req.params.code || '').replace(/\D/g, '').slice(0, 6);
  const room = liveRooms.get(code);
  if (!room) return res.status(404).json({ error: 'Yarışma odası bulunamadı.' });
  if (room.status !== 'waiting') return res.json({ left: false, reason: 'Yarışma başladı.' });
  const playerId = String(req.body?.playerId || '');
  if (playerId && room.players[playerId]) delete room.players[playerId];
  res.json({ left: true });
});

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

  if (room.status !== 'waiting') {
    return res.status(409).json({
      error: 'Canlı sohbet yalnızca bekleme odasında kullanılabilir.'
    });
  }

  room.chat.push({
    id: crypto.randomUUID(),
    playerId,
    name: player.name,
    avatar: player.avatar,
    color: player.color,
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