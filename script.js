let labPresenceHeartbeat=null;
function labRequest(path,options={}){
 return fetch(API_BASE+path,{...options,headers:{"Content-Type":"application/json",...(options.headers||{})}}).then(async r=>{const d=await r.json().catch(()=>({error:"Sunucu yanıt vermedi."}));if(!r.ok)throw new Error(d.error||"İşlem tamamlanamadı.");return d;});
}
async function registerLabProfile(){
 const name=getProfileName();if(!name)return null;
 return labRequest("/api/lab/profile",{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId,name})});
}
if(!labPresenceHeartbeat)labPresenceHeartbeat=setInterval(()=>{if(getProfileName())registerLabProfile().catch(()=>{});},20000);
function renderProfile(){
 const current=getProfileName();
 const badges=[{id:"titration",name:"Titrasyon Ustası",icon:"⚗️"},{id:"diffusion",name:"Difüzyon Kaşifi",icon:"💨"}];
 const earned=JSON.parse(localStorage.getItem("elementsExperimentBadges")||"[]");
 content.innerHTML=pageHeader("profile")+'<section class="panel profile-panel"><div class="eyebrow">CLASSROOM IDENTITY</div><h2>How should we call you?</h2><p class="muted small">This name will appear in the live race room and laboratory.</p><label class="profile-label" for="profileNameInput">Display name</label><input id="profileNameInput" class="field" maxlength="24" placeholder="Enter your name" value="'+escapeHTML(current)+'"><div class="profile-actions"><button class="btn" id="saveProfile">Save profile</button><span id="profileSaved" class="muted small">'+(current?"Current name: "+escapeHTML(current):"No name saved yet.")+'</span></div></section><section class="panel lab-profile-panel"><div class="eyebrow">LABORATORY ACHIEVEMENTS</div><h2>Deney Rozetlerim</h2><p class="muted small">Tamamladığın deneylerden kazandığın rozetler burada görünür.</p><div class="profile-lab-badges">'+badges.map(b=>'<div class="profile-lab-badge '+(earned.includes(b.id)?"unlocked":"")+'"><span>'+b.icon+'</span><div><strong>'+b.name+'</strong><small>'+(earned.includes(b.id)?"Kazanıldı":"Kilitli")+'</small></div><b>'+(earned.includes(b.id)?"✓":"🔒")+'</b></div>').join("")+'</div></section><section class="panel lab-friends-panel"><div class="eyebrow">LAB PARTNERS</div><h2>Arkadaşlarım</h2><p class="muted small">Arkadaşının altı haneli laboratuvar kodunu ekle. Sonra deney odana davet edebilirsin.</p><div class="lab-friend-code"><span>Senin arkadaş kodun</span><strong id="myLabFriendCode">Yükleniyor…</strong><button class="btn secondary" id="copyLabFriendCode">Kodu Kopyala</button></div><div class="lab-add-friend"><input id="labFriendCodeInput" class="field" inputmode="numeric" maxlength="6" placeholder="Arkadaş kodu (6 hane)"><button class="btn" id="addLabFriend">Arkadaş Ekle</button></div><div id="labFriendMessage" class="muted small"></div><div id="labFriendList" class="lab-friend-list">Arkadaşlar yükleniyor…</div><div id="labPendingInvites" class="lab-pending-invites"></div></section>';
 $("#saveProfile").onclick=async()=>{const name=$("#profileNameInput").value.trim();if(!name){alert("Please enter your name.");return;}localStorage.setItem("elementsProfileName",name);$("#profileSaved").textContent="Saved as: "+name;await refreshLabFriends();};
 $("#addLabFriend").onclick=async()=>{const code=$("#labFriendCodeInput").value.replace(/\D/g,"").slice(0,6);try{await registerLabProfile();const d=await labRequest("/api/lab/friends",{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId,friendCode:code})});$("#labFriendMessage").textContent=d.friend.name+" arkadaş listene eklendi.";$("#labFriendCodeInput").value="";refreshLabFriends();}catch(e){$("#labFriendMessage").textContent=e.message;}};
 $("#copyLabFriendCode").onclick=()=>{const code=$("#myLabFriendCode").textContent;if(code&&code!=="Yükleniyor…")navigator.clipboard?.writeText(code);};
 if(current)refreshLabFriends();else{$("#labFriendList").textContent="Önce profil adını kaydet.";}
}
async function refreshLabFriends(){
 try{
  const me=await registerLabProfile();if(!me)return;
  const data=await labRequest("/api/lab/friends/"+encodeURIComponent(activeRacePlayerId));
  const code=$("#myLabFriendCode");if(code)code.textContent=data.code;
  const list=$("#labFriendList");if(list)list.innerHTML=data.friends.length?data.friends.map(f=>'<div class="lab-friend-row"><div><strong>'+escapeHTML(f.name)+'</strong><small>'+(f.online?"● Çevrimiçi":"○ Çevrimdışı")+'</small></div><span class="lab-friend-code-mini">'+f.code+'</span></div>').join(""):'<p class="muted small">Henüz arkadaş eklemedin.</p>';
  const pending=$("#labPendingInvites");if(pending)pending.innerHTML=data.invites.length?'<h3>Deney davetleri</h3>'+data.invites.map(i=>'<div class="lab-invite-row"><span>'+escapeHTML(i.host)+' seni '+(i.missionId==="titration"?"Asit–Baz Titrasyonu":"Gaz Difüzyonu")+' deneyine çağırıyor.</span><button class="btn" data-accept-lab="'+i.code+'">Daveti Kabul Et</button></div>').join(""):"";
  pending?.querySelectorAll("[data-accept-lab]").forEach(b=>b.onclick=()=>acceptLabInvite(b.dataset.acceptLab));
 }catch(e){const m=$("#labFriendMessage");if(m)m.textContent=e.message;}
}
async function acceptLabInvite(code){
 try{const d=await labRequest("/api/lab/invites/"+code+"/accept",{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId})});openExperimentRoom(d.room,true);}catch(e){alert(e.message);}
}

function renderQuizHome(isPoster){
 const key=isPoster?"poster-quiz":"quiz";
 content.innerHTML=pageHeader(key)+`<div class="quiz-hub-grid">
  <button class="quiz-hub-card" id="openPractice"><span class="quiz-hub-icon">✎</span><span class="eyebrow">LEARN AT YOUR PACE</span><strong>ALIŞTIRMALAR</strong><small>Konuları çalış, soruları çöz ve cevaplarının açıklamalarını gör.</small><b>Alıştırmalara git →</b></button>
  <button class="quiz-hub-card race-card" id="openRaces"><span class="quiz-hub-icon">🏁</span><span class="eyebrow">CLASSROOM LIVE</span><strong>YARIŞLAR</strong><small>Oda koduyla arkadaşlarına katıl, yönetici yarışmayı başlattığında yarış.</small><b>Yarışlara git →</b></button>
 </div><div id="quizHubContent"></div>`;
 $("#openPractice").onclick=()=>renderPracticeChooser(isPoster);
 $("#openRaces").onclick=renderRaceLobby;
}
function renderPracticeChooser(isPoster){
 const area=$("#quizHubContent");
 area.innerHTML=`<section class="panel quiz-practice-panel"><div class="eyebrow">PRACTICE MODE</div><h2>Alıştırmalar</h2><p class="muted small">İstediğin konuyu seç ve kendi hızında ilerle.</p><div class="practice-options"><button class="btn" id="startGeneralPractice">Genel Kimya Alıştırmaları</button><button class="btn secondary" id="startPosterPractice">Lantanitler & Aktinitler</button></div><div id="practiceArea"></div></section>`;
 $("#startGeneralPractice").onclick=()=>startQuiz(generalQuestions,"#practiceArea");
 $("#startPosterPractice").onclick=()=>startQuiz(posterQuestions,"#practiceArea");
 if(isPoster) $("#startPosterPractice").focus();
}
function renderRaceLobby(){
 stopRacePolling();
 const area=$("#quizHubContent");
 area.innerHTML=`<section class="panel race-lobby"><div class="eyebrow">LIVE CLASSROOM COMPETITION</div><h2>Yarışma Odası</h2><p class="muted small">Yönetici oda oluşturur. Katılımcılar 6 haneli kodla katılır. Yarışmayı yalnızca yönetici başlatabilir.</p>
 <div class="race-profile-note">Katılımcı: <strong>${escapeHTML(getProfileName()||"Profil adı belirlenmedi")}</strong> · <button class="text-button" id="goProfile">Profili düzenle</button></div>
 <div class="race-join-grid"><div><label for="raceCodeInput">Oda kodu</label><input id="raceCodeInput" class="field" inputmode="numeric" maxlength="6" placeholder="Örn. 482193"><button class="btn" id="joinRace">Odaya katıl</button></div><div class="race-admin-box"><label for="raceAdminPassword">Yönetici şifresi</label><input id="raceAdminPassword" class="field" type="password" placeholder="Yalnızca yönetici"><button class="btn secondary" id="createRace">Yeni yarışma oluştur</button></div></div>
 <div id="raceRoomView"></div></section>`;
 $("#goProfile").onclick=()=>renderPage("profile");
 $("#createRace").onclick=createRaceRoom;
 $("#joinRace").onclick=joinRaceRoom;
 $("#raceCodeInput").addEventListener("keydown",e=>{if(e.key==="Enter")joinRaceRoom();});
}
async function raceRequest(url,options={}){
 const response=await fetch(`${API_BASE}${url}`,{...options,headers:{"Content-Type":"application/json",...(options.headers||{})}});
 const data=await response.json().catch(()=>({error:"Sunucudan geçersiz yanıt alındı."}));
 if(!response.ok)throw new Error(data.error||"İşlem tamamlanamadı.");
 return data;
}
async function createRaceRoom(){
 const password=$("#raceAdminPassword").value.trim();if(!password){alert("Yönetici şifresini gir.");return;}
 try{const data=await raceRequest("/api/race/rooms",{method:"POST",headers:{"x-admin-password":password},body:"{}"});activeRaceCode=data.room.code;renderRaceRoom(data.room);startRacePolling();}
 catch(err){alert(err.message);}
}
async function joinRaceRoom(){
 const name=getProfileName();if(!name){alert("Önce MAIN MENU > PROFILE bölümünden ismini kaydet.");return;}
 const code=$("#raceCodeInput").value.replace(/\D/g,"").slice(0,6);if(code.length!==6){alert("6 haneli oda kodunu gir.");return;}
 try{const room=await raceRequest(`/api/race/rooms/${code}/join`,{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId,name})});activeRaceCode=code;renderRaceRoom(room);startRacePolling();}
 catch(err){alert(err.message);}
}
function renderRaceRoom(room){
 activeRaceQuestionIndex = room.questionIndex || 0;
 const target=$("#raceRoomView");if(!target)return;
 const isAdmin=!!$("#raceAdminPassword")?.value.trim();
 const statusText={waiting:"Katılımcılar bekleniyor",running:"YARIŞMA DEVAM EDİYOR",finished:"YARIŞMA TAMAMLANDI"}[room.status]||room.status;
 target.innerHTML=`<div class="race-room-card"><div class="race-room-head"><div><span class="eyebrow">ROOM CODE</span><div class="race-room-code">${room.code}</div></div><span class="race-status ${room.status}">${statusText}</span></div>
 <div class="race-room-columns"><div class="race-main-stage">${room.status==="waiting"?`<h3>Başlamak için hazırız!</h3><p class="muted small">Yönetici yarışmayı başlatana kadar bu ekranda bekle. Katılımcı listesi otomatik güncellenir.</p>${isAdmin?`<button class="btn" id="startRaceNow">YARIŞMAYI BAŞLAT</button>`:`<div class="waiting-note">Yönetici başlatması bekleniyor…</div>`}`:room.status==="running"?`<div class="race-timer">${String(room.remainingSeconds).padStart(2,"0")}<small> SANİYE</small></div><div class="quiz-top"><span>SORU ${room.questionIndex+1} / ${room.questionCount}</span><span>+100 PUAN</span></div><h3 class="race-question">${escapeHTML(room.question.q)}</h3>${room.isParticipant?`<div class="race-answers">${room.question.a.map((a,i)=>`<button class="answer-option race-answer" data-race-answer="${i}" ${room.myAnswered?"disabled":""}>${String.fromCharCode(65+i)}. ${escapeHTML(a)}</button>`).join("")}</div><div class="waiting-note">${room.myAnswered?"Cevabın kaydedildi. Sonraki soruyu bekle.":"Cevabını seç. Her soru için tek cevap hakkın var."}</div>`:`<div class="waiting-note">Yönetici ekranı · Katılımcıların cevapları ve skorları canlı izleniyor.</div>`}`:`<div class="eyebrow">FINAL RESULTS</div><h3>Yarışma sona erdi!</h3><p class="muted small">Tüm sorular tamamlandı. Tebrikler!</p><div class="race-final-list">${room.results.map((p,i)=>`<div class="race-result-row"><b>${i+1}</b><span>${escapeHTML(p.name)}</span><strong>${p.score} puan</strong></div>`).join("")}</div>`}</div>
 <aside class="race-scoreboard"><h3>CANLI SKOR</h3><div class="race-player-count">${room.players.length} katılımcı</div>${room.players.length?room.players.map((p,i)=>`<div class="race-player-row"><span class="race-rank">${i+1}</span><span class="race-player-name">${escapeHTML(p.name)}</span><strong>${p.score}</strong></div>`).join(""):`<p class="muted small">Henüz katılımcı yok.</p>`}</aside></div></div>`;
 if(room.status==="waiting"&&isAdmin){$("#startRaceNow").onclick=startRaceNow;}
 if(room.status==="running"&&!room.myAnswered){target.querySelectorAll("[data-race-answer]").forEach(b=>b.onclick=()=>submitRaceAnswer(Number(b.dataset.raceAnswer)));}
}
async function startRaceNow(){
 const password=$("#raceAdminPassword")?.value.trim();if(!password)return;
 try{await raceRequest(`/api/race/rooms/${activeRaceCode}/start`,{method:"POST",headers:{"x-admin-password":password},body:"{}"});await pollRaceRoom();}
 catch(err){alert(err.message);}
}
async function submitRaceAnswer(choice){
 try{const data=await raceRequest(`/api/race/rooms/${activeRaceCode}/answer`,{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId,choice,questionIndex:activeRaceQuestionIndex})});renderRaceRoom(data.room);}
 catch(err){alert(err.message);}
}
async function pollRaceRoom(){
 if(!activeRaceCode)return;
 try{const room=await raceRequest(`/api/race/rooms/${activeRaceCode}?playerId=${encodeURIComponent(activeRacePlayerId)}`);renderRaceRoom(room);if(room.status==="finished")stopRacePolling();}
 catch(err){stopRacePolling();const target=$("#raceRoomView");if(target)target.innerHTML=`<p class="race-error">${escapeHTML(err.message)}</p>`;}
}
function startRacePolling(){stopRacePolling();pollRaceRoom();racePollTimer=setInterval(pollRaceRoom,1000);}
function startQuiz(qs,targetSelector="#quizArea"){
 activeQuiz=qs;quizIndex=0;quizScore=0;quizAnswered=false;window.activeQuizTarget=targetSelector;showQuestion();
}
function showQuestion(){
 const area=$(window.activeQuizTarget||"#quizArea"),q=activeQuiz[quizIndex];if(!area)return;
 area.innerHTML=`<div class="panel" style="margin-top:16px"><div class="quiz-top"><span>QUESTION ${quizIndex+1} / ${activeQuiz.length}</span><span>SCORE: ${quizScore}</span></div><div class="quiz-question">${q.q}</div><div class="answer-list">${q.a.map((a,i)=>`<button class="answer-option" data-answer="${i}">${String.fromCharCode(65+i)}. ${a}</button>`).join("")}</div><div id="answerFeedback"></div><button class="btn" id="nextQuestion" disabled>${quizIndex===activeQuiz.length-1?"See result":"Next question"}</button></div>`;
 area.querySelectorAll(".answer-option").forEach(b=>b.onclick=()=>answerQuestion(Number(b.dataset.answer)));
 area.querySelector("#nextQuestion").onclick=()=>{quizIndex++;if(quizIndex<activeQuiz.length)showQuestion();else showQuizResult();};
}
function answerQuestion(choice){
 if(quizAnswered)return;quizAnswered=true;
 const q=activeQuiz[quizIndex];if(choice===q.c)quizScore++;
 const area=$(window.activeQuizTarget||"#quizArea");
 area.querySelectorAll(".answer-option").forEach((b,i)=>{b.disabled=true;if(i===q.c)b.classList.add("correct");else if(i===choice)b.classList.add("wrong");});
 area.querySelector("#answerFeedback").innerHTML=`<p class="small ${choice===q.c?"":"muted"}">${choice===q.c?"Correct!":"Not quite."} ${q.why}</p>`;
 area.querySelector("#nextQuestion").disabled=false;
}
function showQuizResult(){
 const area=$(window.activeQuizTarget||"#quizArea");
 area.innerHTML=`<div class="panel" style="margin-top:16px"><div class="eyebrow">QUIZ COMPLETED</div><h2>Your score: ${quizScore} / ${activeQuiz.length}</h2><p class="muted small">You have completed this quiz.</p><button class="btn" id="retryQuiz">Try again</button></div>`;
 area.querySelector("#retryQuiz").onclick=()=>startQuiz(activeQuiz,window.activeQuizTarget||"#quizArea");
}

// Calculator
const atomicWeights={H:1.008,He:4.0026,Li:6.94,Be:9.0122,B:10.81,C:12.011,N:14.007,O:15.999,F:18.998,Ne:20.18,Na:22.99,Mg:24.305,Al:26.982,Si:28.085,P:30.974,S:32.06,Cl:35.45,Ar:39.948,K:39.098,Ca:40.078,Fe:55.845,Cu:63.546,Zn:65.38,Br:79.904,Ag:107.868,I:126.904,Ba:137.327,Au:196.967,Hg:200.592,Pb:207.2,U:238.029};
function formulaMass(formula){
 const tokens=formula.match(/[A-Z][a-z]?|\d+|\(|\)/g);if(!tokens||tokens.join("")!==formula.replace(/\s/g,""))throw Error("Check the chemical formula.");
 let i=0;
 function parse(){
  let total=0;
  while(i<tokens.length&&tokens[i]!==")"){
   if(tokens[i]==="("){i++;let inner=parse();if(tokens[i]!==")")throw Error("Missing closing parenthesis.");i++;let mult=Number(tokens[i])||1;if(/^\d+$/.test(tokens[i]||""))i++;total+=inner*mult;}
   else if(/^[A-Z][a-z]?$/.test(tokens[i])){let sym=tokens[i++];if(!(sym in atomicWeights))throw Error(`Atomic weight for ${sym} is not in this prototype yet.`);let n=Number(tokens[i])||1;if(/^\d+$/.test(tokens[i]||""))i++;total+=atomicWeights[sym]*n;}
   else throw Error("Invalid formula.");
  }
  return total;
 }
 const total=parse();if(i!==tokens.length)throw Error("Invalid formula.");return total;
}
function renderCalculator(){
 content.innerHTML=pageHeader("calculator")+`
 <div class="calc-grid">
  <div class="calc-card"><h3>Molar mass calculator</h3><label>Chemical formula</label><input id="formulaInput" class="field" style="width:100%" placeholder="Example: H2O"><button class="btn" id="massBtn" style="margin-top:12px">Calculate molar mass</button><div class="result" id="massResult">Result will appear here.</div><p class="muted small">Supports element symbols and parentheses for elements included in the built-in atomic-weight list.</p></div>
  <div class="calc-card"><h3>Moles ↔ grams</h3><label>Amount</label><input id="amountInput" class="field" type="number" min="0" placeholder="Enter a value"><label>Molar mass (g/mol)</label><input id="molarInput" class="field" type="number" min="0" placeholder="Example: 18.015"><label>Conversion</label><select id="conversion" class="select" style="width:100%"><option value="g">Moles to grams</option><option value="mol">Grams to moles</option></select><button class="btn" id="convertBtn" style="margin-top:12px">Convert</button><div class="result" id="convertResult">Result will appear here.</div></div>
  <div class="calc-card"><h3>Moles ↔ particles</h3><label>Amount in moles</label><input id="particleMoles" class="field" type="number" min="0" placeholder="Enter moles"><button class="btn" id="particleBtn" style="margin-top:12px">Calculate particles</button><div class="result" id="particleResult">Avogadro constant: 6.022 × 10²³ mol⁻¹</div></div>
  <div class="calc-card"><h3>Molarity calculator</h3><label>Amount of solute (mol)</label><input id="soluteMoles" class="field" type="number" min="0" placeholder="Moles"><label>Solution volume (L)</label><input id="solutionVolume" class="field" type="number" min="0" placeholder="Litres"><button class="btn" id="molarityBtn" style="margin-top:12px">Calculate molarity</button><div class="result" id="molarityResult">Result will appear here.</div></div>
 </div>`;
 $("#massBtn").onclick=calculateMolarMass;
 $("#formulaInput").addEventListener("keydown",e=>{if(e.key==="Enter")calculateMolarMass()});
 $("#convertBtn").onclick=()=>{
  const a=Number($("#amountInput").value),m=Number($("#molarInput").value),mode=$("#conversion").value;
  $("#convertResult").textContent=(!Number.isFinite(a)||!Number.isFinite(m)||a<0||m<=0)?"Enter valid positive values.":mode==="g"?`${(a*m).toFixed(5)} g`:`${(a/m).toFixed(5)} mol`;
 };
 $("#particleBtn").onclick=()=>{const n=Number($("#particleMoles").value);$("#particleResult").textContent=n>=0&&$("#particleMoles").value!==""?`${(n*6.02214076e23).toExponential(5)} particles`:"Enter a valid amount."};
 $("#molarityBtn").onclick=()=>{const n=Number($("#soluteMoles").value),v=Number($("#solutionVolume").value);$("#molarityResult").textContent=n>=0&&v>0&&$("#solutionVolume").value!==""?`${(n/v).toFixed(5)} mol/L`:"Enter valid values; volume must be greater than zero."};
}
function calculateMolarMass(){try{$("#massResult").textContent=`${formulaMass($("#formulaInput").value.trim()).toFixed(4)} g/mol`;}catch(e){$("#massResult").textContent=e.message;}}

// Shop demo
const products=[
 {id:1,name:"ELEMENTS Notebook",desc:"A science-themed study notebook.",price:180,icon:"📓"},
 {id:2,name:"Periodic Table Poster",desc:"A decorative periodic table print concept.",price:250,icon:"🧪"},
 {id:3,name:"Chemistry Flashcards",desc:"A sample set for learning element symbols.",price:120,icon:"🗂️"}
];
function renderShop(){
 content.innerHTML=pageHeader("shop")+`<div class="toolbar"><div class="muted small" style="align-self:center">Demo storefront · Sample products</div><button class="btn secondary" id="showCart">Shopping cart (${cart.reduce((s,x)=>s+x.qty,0)})</button></div><div class="product-grid">${products.map(p=>`<article class="product"><div class="product-art">${p.icon}</div><h3>${p.name}</h3><p>${p.desc}</p><strong>₺${p.price.toFixed(2)}</strong><button class="btn" data-add="${p.id}">Add to cart</button></article>`).join("")}</div><div id="cartArea"></div><div class="notice">This is a front-end demonstration only. It does not process real payments, collect payment details or place real orders.</div>`;
 document.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{const id=Number(b.dataset.add),line=cart.find(x=>x.id===id);if(line)line.qty++;else cart.push({id,qty:1});renderShop();$("#cartArea").scrollIntoView({behavior:"smooth",block:"nearest"});});
 $("#showCart").onclick=showCart;
}
function showCart(){
 const area=$("#cartArea");if(!area)return;
 area.innerHTML=`<div class="panel" style="margin-top:18px"><h2>Shopping cart</h2>${cart.length?cart.map(line=>{const p=products.find(x=>x.id===line.id);return `<div class="cart-line"><span>${p.name} × ${line.qty}</span><strong>₺${(p.price*line.qty).toFixed(2)}</strong></div>`}).join("")+`<p style="margin-top:13px;font-weight:800">Total: ₺${cart.reduce((s,l)=>s+products.find(p=>p.id===l.id).price*l.qty,0).toFixed(2)}</p><button class="btn secondary" id="clearCart">Clear cart</button>`:`<div class="empty">Your cart is empty.</div>`}</div>`;
 const clear=$("#clearCart");if(clear)clear.onclick=()=>{cart=[];renderShop();showCart();};
}

// Poster PDF
function renderPoster(){
 content.innerHTML=pageHeader("poster")+`<div class="panel poster-panel"><div class="poster-toolbar"><div><div class="eyebrow">PROJECT POSTER</div><h2>Lanthanides & Actinides</h2><p class="muted small">Nadir Toprak & Radyoaktivite Elementleri</p></div><a class="btn" href="./poster.webp" target="_blank" rel="noopener">Open poster image</a></div><img class="poster-image" src="./poster.webp" alt="Erzurum Teknik Üniversitesi kimya posteri: Nadir Toprak ve Radyoaktivite Elementleri — Lantanitler ve Aktinitler"><div class="notice">Bu sürümde gönderdiğin poster görseli gösteriliyor. PDF dosyasını da ayrıca yüklersen aynı alana PDF görüntüleyicisini ekleyebilirim.</div></div>`;
}

// Navigation
document.querySelectorAll(".menu-item").forEach(button=>{
 button.addEventListener("click",()=>renderPage(button.dataset.page));
});

// Shared announcements are stored by the server and shown to every visitor.
let announcementItems=[];
async function loadAnnouncements(){
 const list=$("#announcementList");
 try{const response=await fetch(`${API_BASE}/api/announcements`);if(!response.ok)throw new Error("Announcement service unavailable");announcementItems=await response.json();renderAnnouncements();}
 catch(err){list.innerHTML='<div class="announcement-empty">Announcements could not be loaded. Please try again later.</div>';}
}
function renderAnnouncements(){
 const list=$("#announcementList"),badge=$("#announcementBadge");if(badge){badge.textContent=announcementItems.length;badge.hidden=!announcementItems.length;}
 list.innerHTML=announcementItems.length?announcementItems.map(a=>`<article class="announcement-card"><div class="announcement-meta">${new Date(a.date).toLocaleDateString("tr-TR")} · BY ERDEM</div><h3>${escapeHTML(a.title)}</h3><p>${escapeHTML(a.body).replace(/\n/g,"<br>")}</p><button class="announcement-delete" data-delete-announcement="${escapeHTML(a.id)}">Delete</button></article>`).join(""):'<div class="announcement-empty">No announcements yet.</div>';
 list.querySelectorAll("[data-delete-announcement]").forEach(button=>{button.hidden=!$("#announcementPassword")?.value;button.onclick=async()=>{
  const password=$("#announcementPassword").value;if(!password){alert("Enter the admin password first.");return;}
  try{const response=await fetch(`${API_BASE}/api/announcements/${encodeURIComponent(button.dataset.deleteAnnouncement)}`,{method:"DELETE",headers:{"x-admin-password":password}});const data=await response.json();if(!response.ok)throw new Error(data.error||"Could not delete announcement.");await loadAnnouncements();}catch(err){alert(err.message);}
 };});
}
function initAnnouncements(){
 const drawer=$("#announcementDrawer"),toggle=$("#announcementToggle");
 loadAnnouncements();
 $("#announcementPassword").addEventListener("input",renderAnnouncements);
 toggle.onclick=()=>{drawer.hidden=!drawer.hidden;toggle.setAttribute("aria-expanded",String(!drawer.hidden));if(!drawer.hidden)loadAnnouncements();};
 $("#closeAnnouncements").onclick=()=>{drawer.hidden=true;toggle.setAttribute("aria-expanded","false");};
 $("#publishAnnouncement").onclick=async()=>{
  const title=$("#announcementTitle").value.trim(),body=$("#announcementBody").value.trim(),password=$("#announcementPassword").value;
  if(!title||!body||!password){alert("Enter the title, announcement and admin password.");return;}
  const button=$("#publishAnnouncement");button.disabled=true;
  try{const response=await fetch(`${API_BASE}/api/announcements`,{method:"POST",headers:{"Content-Type":"application/json","x-admin-password":password},body:JSON.stringify({title,body})});const data=await response.json();if(!response.ok)throw new Error(data.error||"Could not publish announcement.");$("#announcementTitle").value="";$("#announcementBody").value="";await loadAnnouncements();alert("Announcement published for all visitors.");}
  catch(err){alert(err.message);}finally{button.disabled=false;}
 };
}
// Startup: keep splash visible for at least 2 seconds and until UI is ready.
document.addEventListener("DOMContentLoaded",()=>{
 const started=performance.now();
 try{renderPage("table");initAnnouncements();}
 catch(err){content.innerHTML=`<div class="panel"><h2>Something went wrong</h2><p>${err.message}</p></div>`;}
 const elapsed=performance.now()-started;
 const wait=Math.max(0,2000-elapsed);
 setTimeout(()=>{
  $("#app").classList.remove("is-hidden");
  requestAnimationFrame(()=>$("#splash").classList.add("fade-out"));
 },wait);
});

// ==================================================
// YENİ YARIŞMA ARAYÜZÜ
// 4 PUAN / 10 SANİYE / RASTGELE RENKLİ OYUNCU KUTULARI
// ==================================================

const RACE_AVATARS = rawElements.map(([name, symbol], index) => ({ value: symbol, label: name, number: index + 1 }));
const getProfileAvatar = () => {
  const saved = localStorage.getItem('elementsProfileAvatar');
  return RACE_AVATARS.some(item => item.value === saved) ? saved : 'H';
};
function getProfileBadgeData_2027(){
  const stats=getProfileStats(),name=getProfileName();
  return [
    {icon:"⚗",name:"İlk Adım",earned:!!name},
    {icon:"🧪",name:"Deneyimli",earned:stats.races.length>=1},
    {icon:"🏆",name:"Şampiyon",earned:stats.wins>=1},
    {icon:"⭐",name:"Mükemmel",earned:stats.bestScore>=100},
    {icon:"🔬",name:"Bilim İnsanı",earned:stats.races.length>=5},
    {icon:"💎",name:"Element Ustası",earned:stats.totalPoints>=500}
  ].filter(item=>item.earned);
}
function getRaceJoinProfile_2027(){
  return {playerId:activeRacePlayerId,name:getProfileName(),avatar:getProfileAvatar(),
    flag:localStorage.getItem("elementsProfileFlag")||"🇹🇷",badges:getProfileBadgeData_2027()};
}


let raceChatDraft = '';

function renderProfile() {
  const current = getProfileName();
  const avatar = getProfileAvatar();

  content.innerHTML = pageHeader('profile') + `
    <section class="panel profile-panel">
      <div class="eyebrow">CLASSROOM IDENTITY</div>
      <h2>Profilini oluştur</h2>
      <p class="muted small">
        İsmin ve seçtiğin avatar yarışma odasında görünecek.
      </p>

      <label class="profile-label" for="profileNameInput">Kullanıcı adı</label>
      <input id="profileNameInput" class="field"
        maxlength="24" placeholder="İsmini yaz"
        value="${escapeHTML(current)}">

      <div class="race-avatar-picker">
        <h3>Avatarını seç</h3>
        <div class="race-avatar-options">
          ${RACE_AVATARS.map(item => `
            <button type="button"
              class="race-avatar-option ${item === avatar ? 'selected' : ''}"
              data-avatar="${item}">
              ${item}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="profile-actions">
        <button class="btn" id="saveProfile">Profili kaydet</button>
        <span id="profileSaved" class="muted small">
          ${current ? 'Kayıtlı profil: ' + escapeHTML(current) : 'Henüz profil oluşturulmadı.'}
        </span>
      </div>
    </section>
  `;

  let selectedAvatar = avatar;

  document.querySelectorAll('.race-avatar-option').forEach(button => {
    button.onclick = () => {
      selectedAvatar = button.dataset.avatar;

      document.querySelectorAll('.race-avatar-option').forEach(item => {
        item.classList.toggle(
          'selected',
          item.dataset.avatar === selectedAvatar
        );
      });
    };
  });

  $('#saveProfile').onclick = () => {
    const name = $('#profileNameInput').value.trim();

    if (!name) {
      alert('Lütfen kullanıcı adını gir.');
      return;
    }

    localStorage.setItem('elementsProfileName', name);
    localStorage.setItem('elementsProfileAvatar', selectedAvatar);

    $('#profileSaved').textContent = 'Profil başarıyla kaydedildi.';
  };
}

function renderRaceLobby() {
  stopRacePolling();

  const area = $('#quizHubContent');

  area.innerHTML = `
    <section class="panel race-lobby">
      <div class="eyebrow">LIVE CLASSROOM COMPETITION</div>
      <h2>Yarışma Odası</h2>
      <p class="muted small">
        Yönetici oda oluşturur. Katılımcılar 6 haneli kodla katılır.
        Yarışmayı yalnızca yönetici başlatabilir.
      </p>

      <div class="race-profile-note">
        Katılımcı:
        <strong>${escapeHTML(getProfileAvatar())}
        ${escapeHTML(getProfileName() || 'Profil adı belirlenmedi')}</strong>
        · <button class="text-button" id="goProfile">Profili düzenle</button>
      </div>

      <div class="race-join-grid">
        <div>
          <label for="raceCodeInput">Oda kodu</label>
          <input id="raceCodeInput" class="field"
            inputmode="numeric" maxlength="6"
            placeholder="Örn. 482193">
          <button class="btn" id="joinRace">Odaya katıl</button>
        </div>

        <div class="race-admin-box">
          <label for="raceAdminPassword">Yönetici şifresi</label>
          <input id="raceAdminPassword" class="field"
            type="password" placeholder="Yalnızca yönetici">
          <button class="btn secondary" id="createRace">
            Yeni yarışma oluştur
          </button>
        </div>
      </div>

      <div id="raceRoomView"></div>
    </section>
  `;

  $('#goProfile').onclick = () => renderPage('profile');
  $('#createRace').onclick = createRaceRoom;
  $('#joinRace').onclick = joinRaceRoom;

  $('#raceCodeInput').addEventListener('keydown', event => {
    if (event.key === 'Enter') joinRaceRoom();
  });
}

async function joinRaceRoom() {
  const name = getProfileName();

  if (!name) {
    alert('Önce profil bölümünden ismini kaydet.');
    return;
  }

  const code = $('#raceCodeInput').value
    .replace(/\D/g, '')
    .slice(0, 6);

  if (code.length !== 6) {
    alert('6 haneli oda kodunu gir.');
    return;
  }

  try {
    const room = await raceRequest(`/api/race/rooms/${code}/join`, {
      method: 'POST',
      body: JSON.stringify({
        playerId: activeRacePlayerId,
        name,
        avatar: getProfileAvatar()
      })
    });

    activeRaceCode = code;
    raceChatDraft = '';
    renderRaceRoom(room);
    startRacePolling();

  } catch (error) {
    alert(error.message);
  }
}

function renderRaceRoom(room) {
  activeRaceQuestionIndex = room.questionIndex || 0;

  const target = $('#raceRoomView');
  if (!target) return;

  const isAdmin = !!$('#raceAdminPassword')?.value.trim();

  const statusText = {
    waiting: 'Katılımcılar bekleniyor',
    running: 'YARIŞMA DEVAM EDİYOR',
    finished: 'YARIŞMA TAMAMLANDI'
  }[room.status] || room.status;

  const players = room.players || [];
  const chat = room.chat || [];

  // Boş periyodik tablo görünümü.
  // Burada element isimleri, sembolleri ve atom numaraları yoktur.
  const tableSlots = Object.keys(positions)
    .map(Number)
    .sort((a, b) => a - b);

  const playerTiles = new Map(
    players.map(player => [Number(player.tileIndex), player])
  );

  const tableHTML = tableSlots.map((slot, index) => {
    const player = playerTiles.get(index);
    const position = positions[slot];

    return `
      <div class="race-periodic-slot ${player ? 'occupied' : 'empty'}"
        style="grid-column:${position[0]};grid-row:${position[1]};
        ${player ? `--player-color:${player.color || '#7657E8'}` : ''}"
        ${player ? `title="${escapeHTML(player.name)}"` : ''}>
        ${player ? `
          <span class="race-tile-avatar">${escapeHTML(player.avatar || '🧑‍🚀')}</span>
          <span class="race-tile-name">${escapeHTML(player.name)}</span>
        ` : ''}
      </div>
    `;
  }).join('');

  let mainContent = '';

  if (room.status === 'waiting') {
    mainContent = `
      <h3>Katılımcılar bekleniyor!</h3>
      <p class="muted small">
        Oyuncular geldikçe boş kutucuklar rastgele renkli oyuncu kartlarıyla dolacak.
      </p>

      <div class="race-table-heading">
        <span>BEKLEME ODASI</span>
        <strong>${players.length} / 118 KATILIMCI</strong>
      </div>

      <div class="race-periodic-grid">
        ${tableHTML}
      </div>

      <section class="race-rules">
        <h3>YARIŞMA KURALLARI</h3>
        <ul>
          <li>Yarışma toplam <strong>25 sorudan</strong> oluşur.</li>
          <li>Her soru için <strong>10 saniye</strong> süre verilir.</li>
          <li>Her doğru cevap <strong>4 puan</strong> kazandırır. Alınabilecek en yüksek puan 100'dür.</li>
          <li>Her soruda yalnızca bir cevap hakkın vardır; süre bitince cevap kabul edilmez.</li>
          <li>Yarışma, yönetici başlattığında tüm katılımcılar için eş zamanlı başlar.</li>
        </ul>
      </section>

      ${isAdmin
        ? `<button class="btn" id="startRaceNow">YARIŞMAYI BAŞLAT</button>`
        : `<div class="waiting-note">Yönetici yarışmayı başlatana kadar bekle...</div>`
      }
    `;
  } else if (room.status === 'running') {
    mainContent = `
      <div class="race-timer">
        ${String(room.remainingSeconds).padStart(2, '0')}
        <small> SANİYE</small>
      </div>

      <div class="quiz-top">
        <span>SORU ${room.questionIndex + 1} / ${room.questionCount}</span>
        <span>+4 PUAN</span>
      </div>

      <h3 class="race-question">
        ${escapeHTML(room.question.q)}
      </h3>

      ${room.isParticipant ? `
        <div class="race-answers">
          ${room.question.a.map((answer, index) => `
            <button class="answer-option race-answer"
              data-race-answer="${index}"
              ${room.myAnswered ? 'disabled' : ''}>
              ${String.fromCharCode(65 + index)}.
              ${escapeHTML(answer)}
            </button>
          `).join('')}
        </div>

        <div class="waiting-note">
          ${room.myAnswered
            ? 'Cevabın kaydedildi. Sonraki soruyu bekle.'
            : 'Cevabını seç. Her soru için tek cevap hakkın var.'
          }
        </div>
      ` : `
        <div class="waiting-note">
          Yönetici ekranı: Yarışmayı canlı izliyorsun.
        </div>
      `}
    `;
  } else {
    mainContent = `
      <div class="eyebrow">FINAL RESULTS</div>
      <h3>Yarışma sona erdi!</h3>
      <p class="muted small">Tüm sorular tamamlandı. Tebrikler!</p>

      <div class="race-final-list">
        ${(room.results || players).map((player, index) => `
          <div class="race-result-row">
            <b>${index + 1}</b>
            <span>${escapeHTML(player.avatar || '🧑‍🚀')}
              ${escapeHTML(player.name)}</span>
            <strong>${player.score} puan</strong>
          </div>
        `).join('')}
      </div>
    `;
  }

  const chatHTML = `
    <section class="race-chat">
      <div class="race-chat-heading">
        <h3>CANLI SOHBET</h3>
        <span>${chat.length} mesaj</span>
      </div>

      <div class="race-chat-messages" id="raceChatMessages">
        ${chat.length ? chat.map(message => `
          <div class="race-chat-message">
            <span class="race-periodic-slot occupied race-chat-periodic-tile" style="--player-color:${escapeHTML(message.color || '#7657E8')}">
              <span class="race-tile-avatar">${escapeHTML(message.avatar || '🧑‍🚀')}</span>
              <span class="race-tile-name">${escapeHTML(message.name || '')}</span>
            </span>
            <div>
              <p>${escapeHTML(message.message)}</p>
            </div>
          </div>
        `).join('') : `
          <p class="muted small">Henüz mesaj yok. İlk mesajı sen gönder!</p>
        `}
      </div>

      <form id="raceChatForm" class="race-chat-form">
        <input id="raceChatInput" class="field"
          maxlength="240" placeholder="Mesajını yaz..."
          ${room.status === 'finished' ? 'disabled' : ''}>
        <button class="btn" type="submit"
          ${room.status === 'finished' ? 'disabled' : ''}>
          Gönder
        </button>
      </form>
    </section>
  `;

  target.innerHTML = `
    <div class="race-room-card">
      <div class="race-room-head">
        <div>
          <span class="eyebrow">ROOM CODE</span>
          <div class="race-room-code">${room.code}</div>
        </div>
        <span class="race-status ${room.status}">${statusText}</span>
      </div>

      <div class="race-room-columns">
        <div class="race-main-stage">
          ${mainContent}
        </div>

        ${room.status === 'waiting' ? '' : `
          <aside class="race-scoreboard">
            <h3>CANLI SKOR</h3>
            <div class="race-player-count">${players.length} katılımcı</div>
            ${players.length ? players.map((player, index) => `
              <div class="race-player-row">
                <span class="race-rank">${index + 1}</span>
                <span class="race-player-name">
                  ${escapeHTML(player.avatar || '🧑‍🚀')}
                  ${escapeHTML(player.name)}
                </span>
                <strong>${player.score}</strong>
              </div>
            `).join('') : `
              <p class="muted small">Henüz katılımcı yok.</p>
            `}
          </aside>
        `}
      </div>

      ${chatHTML}
    </div>
  `;

  if (room.status === 'waiting' && isAdmin) {
    $('#startRaceNow').onclick = startRaceNow;
  }

  if (room.status === 'running' && !room.myAnswered && room.isParticipant) {
    target.querySelectorAll('[data-race-answer]').forEach(button => {
      button.onclick = () =>
        submitRaceAnswer(Number(button.dataset.raceAnswer));
    });
  }

  const chatInput = $('#raceChatInput');
  if (chatInput) {
    chatInput.value = raceChatDraft;

    chatInput.addEventListener('input', () => {
      raceChatDraft = chatInput.value;
    });

    $('#raceChatForm').onsubmit = async event => {
      event.preventDefault();

      const message = chatInput.value.trim();
      if (!message) return;

      try {
        await raceRequest(`/api/race/rooms/${activeRaceCode}/chat`, {
          method: 'POST',
          body: JSON.stringify({
            playerId: activeRacePlayerId,
            message
          })
        });

        raceChatDraft = '';
        await pollRaceRoom();

      } catch (error) {
        alert(error.message);
      }
    };
  }

  const messages = $('#raceChatMessages');
  if (messages) messages.scrollTop = messages.scrollHeight;
}



// ==================================================
// UPDATED FULL-SCREEN RACE FLOW
// ==================================================
let raceAdminSecret_2027 = "";

const PROFILE_STATS_KEY = "elementsRaceStats";
function getProfileStats() {
  try { return JSON.parse(localStorage.getItem(PROFILE_STATS_KEY) || '{"races":[],"totalPoints":0,"wins":0,"bestScore":0}'); }
  catch (_) { return {races:[],totalPoints:0,wins:0,bestScore:0}; }
}
function recordFinishedRace(room) {
  if (!room || room.status !== "finished" || !room.code) return;
  const results = room.results || room.players || [];
  const me = results.find(player => player.id === activeRacePlayerId);
  if (!me) return;
  const stats = getProfileStats();
  if (stats.races.some(race => race.code === room.code)) return;
  const score = Number(me.score) || 0;
  const rank = results.findIndex(player => player.id === activeRacePlayerId) + 1;
  stats.races.push({code:room.code,score,rank});
  stats.totalPoints += score;
  if (rank === 1) stats.wins += 1;
  stats.bestScore = Math.max(stats.bestScore,score);
  localStorage.setItem(PROFILE_STATS_KEY,JSON.stringify(stats));
}
function renderProfile(editMode = false) {
  const current = getProfileName();
  const selected = getProfileAvatar();
  const stats = getProfileStats();
  const savedFlag = localStorage.getItem("elementsProfileFlag") || "🇹🇷";
  const flags = ["🇹🇷","🇬🇧","🇺🇸","🇩🇪","🇫🇷","🇮🇹","🇯🇵","🇰🇷","🇧🇷","🇨🇦","🇪🇸","🇳🇱"];
  let selectedElement = selected;
  let selectedFlag = savedFlag;
  const profileHeader = '<div class="profile-page-heading"><div><div class="eyebrow">06 / PROFILE</div><h1 class="page-title">Your Profile</h1><p>Kimliğini oluştur, başarılarını sergile.</p></div><span class="profile-heading-mark">✦ ELEMENTS</span></div>';
  const badgeItems = [
    {icon:"⚗",name:"İlk Adım",description:"ELEMENTS profilini oluşturdun.",condition:"Bir kullanıcı adı belirleyip profilini kaydet.",earned:!!current},
    {icon:"🧪",name:"Deneyimli",description:"İlk yarışmanı tamamladın.",condition:"En az 1 yarışmayı tamamla.",earned:stats.races.length>=1},
    {icon:"🏆",name:"Şampiyon",description:"Bir yarışmada birincilik kazandın.",condition:"Bir yarışmada ilk sırada yer al.",earned:stats.wins>=1},
    {icon:"⭐",name:"Mükemmel",description:"Bir yarışmada tam puan aldın.",condition:"Tek bir yarışmada 100 puan kazan.",earned:stats.bestScore>=100},
    {icon:"🔬",name:"Bilim İnsanı",description:"Beş yarışmayı tamamladın.",condition:"Toplam 5 yarışmayı tamamla.",earned:stats.races.length>=5},
    {icon:"💎",name:"Element Ustası",description:"Toplam 500 yarışma puanına ulaştın.",condition:"Yarışmalardan toplam 500 puan kazan.",earned:stats.totalPoints>=500}
  ];
  const profileCard = '<section class="panel profile-element-card '+(editMode?'is-editing':'')+'" id="profileFlagCard"><div class="profile-flag-backdrop" id="profileFlagBackdrop">'+selectedFlag+'</div><div class="profile-element-identity"><div class="profile-element-symbol" id="profileDefaultSymbol">'+escapeHTML(selected)+'</div><div class="profile-element-user"><span class="profile-card-kicker">ELEMENTS MEMBER</span><strong>'+escapeHTML(current||"Kullanıcı adı belirlenmedi")+'</strong><small id="profileDefaultElement">'+escapeHTML(elements.find(e=>e.symbol===selected)?.name||"Elementini keşfet")+'</small></div></div><div class="profile-card-side"><span class="profile-card-status">'+(editMode?'CANLI ÖNİZLEME':'PROFİLİN')+'</span><button type="button" class="profile-pencil-button" id="editProfile" aria-label="Profili düzenle" title="Profili düzenle">✎</button></div></section>';
  const editor = editMode ? '<section class="panel profile-editor profile-element-editor"><div class="profile-editor-intro"><span class="profile-editor-step">01 / PERSONALIZE</span><h2>Profilini düzenle</h2><p>Seçimlerin yukarıdaki profil kartına anında yansır. Kaydetmediğin değişiklikler korunmaz.</p></div><label class="profile-label" for="profileNameInput">Kullanıcı adı</label><input id="profileNameInput" class="field" maxlength="24" placeholder="Kullanıcı adını yaz" value="'+escapeHTML(current)+'"><div class="profile-picker-heading"><h3>Profil flaman</h3><span>12 SEÇENEK</span></div><div class="profile-flag-picker">'+flags.map(flag=>'<button type="button" class="profile-flag-option '+(flag===selectedFlag?'selected':'')+'" data-flag="'+flag+'" aria-label="'+flag+' flamasını seç">'+flag+'</button>').join('')+'</div><div class="profile-picker-heading"><h3>Profil elementin</h3><span>118 ELEMENT</span></div><div class="profile-element-picker">'+RACE_AVATARS.map(item=>'<button type="button" class="profile-element-option '+(item.value===selectedElement?'selected':'')+'" data-element="'+item.value+'" title="'+escapeHTML(item.label)+'"><small>'+item.number+'</small><strong>'+item.value+'</strong></button>').join('')+'</div><div class="profile-actions"><button class="btn" id="saveProfile">DEĞİŞİKLİKLERİ KAYDET</button><button class="profile-reset-button" id="cancelProfileEdit">İPTAL ET</button></div></section>' : '';
  content.innerHTML = profileHeader + profileCard + editor + '<section class="panel profile-badges-panel"><div class="profile-badges-heading"><h2>Rozet Koleksiyonu</h2><span>'+badgeItems.filter(item=>item.earned).length+' / '+badgeItems.length+' KAZANILDI</span></div><div class="profile-badges-grid">'+badgeItems.map((item,i)=>'<button type="button" class="profile-badge-item '+(item.earned?'earned':'locked')+'" data-badge-index="'+i+'"><span class="profile-badge-icon">'+item.icon+'</span><strong>'+item.name+'</strong><small class="profile-badge-status">'+(item.earned?'✓ KAZANILDI':'🔒 KİLİTLİ')+'</small></button>').join('')+'</div></section>';
  $("#editProfile").onclick=()=>renderProfile(true);
  document.querySelectorAll(".profile-badge-item").forEach(button=>button.onclick=()=>{
    const item=badgeItems[Number(button.dataset.badgeIndex)];
    const layer=document.createElement("div");
    layer.className="profile-badge-modal-layer";
    layer.innerHTML='<section class="profile-badge-modal" role="dialog" aria-modal="true" aria-label="'+item.name+' rozeti"><button type="button" class="profile-badge-modal-close" aria-label="Kapat">×</button><div class="profile-badge-modal-icon '+(item.earned?'is-earned':'is-locked')+'">'+item.icon+'</div><h3>'+item.name+'</h3><p>'+item.description+'</p><div class="profile-badge-modal-status '+(item.earned?'is-earned':'is-locked')+'">'+(item.earned?'✓ ROZET KAZANILDI':'🔒 HENÜZ KAZANILMADI')+'</div><small>'+(item.earned?'Bu rozet koleksiyonunda!':'Kazanma şartı: '+item.condition)+'</small></section>';
    document.body.appendChild(layer);
    const close=()=>{layer.remove();document.removeEventListener("keydown",onKey);};
    const onKey=event=>{if(event.key==="Escape")close();};
    layer.querySelector(".profile-badge-modal-close").onclick=close;
    layer.onclick=event=>{if(event.target===layer)close();};
    document.addEventListener("keydown",onKey);
  });
  if (!editMode) return;
  const nameInput=$("#profileNameInput");
  document.querySelectorAll(".profile-element-option").forEach(button=>button.onclick=()=>{
    selectedElement=button.dataset.element;
    document.querySelectorAll(".profile-element-option").forEach(item=>item.classList.toggle("selected",item.dataset.element===selectedElement));
    const symbol=$("#profileDefaultSymbol"), elementName=$("#profileDefaultElement");
    if(symbol)symbol.textContent=selectedElement;
    if(elementName)elementName.textContent=elements.find(e=>e.symbol===selectedElement)?.name||"";
  });
  document.querySelectorAll(".profile-flag-option").forEach(button=>button.onclick=()=>{
    selectedFlag=button.dataset.flag;
    document.querySelectorAll(".profile-flag-option").forEach(item=>item.classList.toggle("selected",item.dataset.flag===selectedFlag));
    const backdrop=$("#profileFlagBackdrop");
    if(backdrop)backdrop.textContent=selectedFlag;
  });
  $("#saveProfile").onclick=()=>{
    const name=nameInput.value.trim();
    if(!name){alert("Lütfen kullanıcı adını gir.");return;}
    localStorage.setItem("elementsProfileName",name);
    localStorage.setItem("elementsProfileAvatar",selectedElement);
    localStorage.setItem("elementsProfileFlag",selectedFlag);
    renderProfile(false);
  };
  $("#cancelProfileEdit").onclick=()=>renderProfile(false);
}
function ensureRaceScreen_2027(){
  let node=$("#raceFullscreen");
  if(!node){node=document.createElement("div");node.id="raceFullscreen";node.className="race-fullscreen";document.body.appendChild(node);}
  document.body.classList.add("race-screen-open");
  return node;
}
function closeRaceScreen_2027(){
  stopRacePolling();activeRaceCode="";raceAdminSecret_2027="";raceChatDraft="";
  document.body.classList.remove("race-screen-open");
  const node=$("#raceFullscreen");if(node)node.remove();
}
function renderRaceLobby(){
  stopRacePolling();activeRaceCode="";raceAdminSecret_2027="";
  const node=ensureRaceScreen_2027();
  node.innerHTML='<section class="race-screen-shell"><header class="race-screen-header"><button class="race-back-button" id="raceExit"><svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span>ELEMENTS <small>/ YARIŞLAR</small></span></header>' +
  '<div class="race-screen-center"><div class="eyebrow">LIVE CLASSROOM COMPETITION</div><h1>Yarışma Odası</h1><p>Yeni bir yarışma oluştur veya oda kodunla katıl.</p>' +
  '<div class="race-choice-grid"><button class="race-choice-card" id="createRace"><span>＋</span><strong>Yeni yarışma oluştur</strong><small>Yönetici olarak yeni bir oda aç.</small></button>' +
  '<button class="race-choice-card" id="showJoinRace"><span>⌁</span><strong>Kod ile odaya katıl</strong><small>Altı haneli oda kodunu gir.</small></button></div>' +
  '<div class="race-profile-note">Katılımcı: <strong>'+escapeHTML(getProfileAvatar())+' '+escapeHTML(getProfileName()||"Profil adı belirlenmedi")+
  '</strong> · <button class="text-button" id="goProfile">Profili düzenle</button></div></div></section>';
  $("#raceExit").onclick=closeRaceScreen_2027;
  $("#goProfile").onclick=()=>{closeRaceScreen_2027();renderPage("profile");};
  $("#showJoinRace").onclick=renderRaceJoinScreen_2027;
  $("#createRace").onclick=createRaceRoom;
}
function renderRaceJoinScreen_2027(){
  const node=ensureRaceScreen_2027();
  node.innerHTML='<section class="race-screen-shell"><header class="race-screen-header"><button class="race-back-button" id="raceBackLobby"><svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span>ODAYA KATIL</span></header>' +
  '<div class="race-screen-center race-code-entry"><div class="eyebrow">JOIN A ROOM</div><h1>Oda kodunu gir</h1><p>Yöneticinin paylaştığı 6 haneli kodu yaz.</p>' +
  '<input id="raceCodeInput" class="race-code-input" inputmode="numeric" maxlength="6" placeholder="000000">' +
  '<button class="btn race-primary-button" id="joinRace">Odaya katıl</button><div id="raceJoinError" class="race-error"></div></div></section>';
  $("#raceBackLobby").onclick=renderRaceLobby;
  $("#joinRace").onclick=joinRaceRoom;
  $("#raceCodeInput").addEventListener("input",e=>e.target.value=e.target.value.replace(/\D/g,"").slice(0,6));
  $("#raceCodeInput").addEventListener("keydown",e=>{if(e.key==="Enter")joinRaceRoom();});
  $("#raceCodeInput").focus();
}
async function createRaceRoom(){
  if(!getProfileName()){alert("Önce profil bölümünden kullanıcı adını kaydet.");closeRaceScreen_2027();renderPage("profile");return;}
  const password=prompt("Yönetici şifresini gir:");
  if(!password)return;
  try{
    const data=await raceRequest("/api/race/rooms",{method:"POST",headers:{"x-admin-password":password},body:"{}"});
    activeRaceCode=data.room.code;raceAdminSecret_2027=password;
    const room=await raceRequest("/api/race/rooms/"+activeRaceCode+"/join",{method:"POST",body:JSON.stringify(getRaceJoinProfile_2027())});
    renderRaceCodeScreen_2027(room);
  }catch(error){alert(error.message);}
}
function renderRaceCodeScreen_2027(room){
  const node=ensureRaceScreen_2027();
  node.innerHTML='<section class="race-screen-shell"><header class="race-screen-header"><button class="race-back-button" id="raceCodeBack"><svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span>YENİ YARIŞMA OLUŞTURULDU</span></header>' +
  '<div class="race-screen-center"><div class="eyebrow">ODA KODUN</div><div class="race-created-code">'+room.code+'</div><p>Bu kodu katılımcılarla paylaş.</p>' +
  '<button class="btn race-primary-button" id="copyRaceCode">Kodu kopyala</button><button class="race-continue-button" id="enterRaceRoom">Bekleme odasına geç →</button></div></section>';
  $("#raceCodeBack").onclick=renderRaceLobby;
  $("#copyRaceCode").onclick=()=>{GenUI.copy(room.code);$("#copyRaceCode").textContent="Kod kopyalandı";};
  $("#enterRaceRoom").onclick=()=>{renderRaceRoom(room);startRacePolling();};
}
async function joinRaceRoom(){
  if(!getProfileName()){alert("Önce profil bölümünden kullanıcı adını kaydet.");closeRaceScreen_2027();renderPage("profile");return;}
  const code=($("#raceCodeInput")?.value||"").replace(/\D/g,"").slice(0,6);
  const errorNode=$("#raceJoinError");
  if(code.length!==6){if(errorNode)errorNode.textContent="6 haneli oda kodunu gir.";return;}
  const button=$("#joinRace");if(button)button.disabled=true;
  try{
    const room=await raceRequest("/api/race/rooms/"+code+"/join",{method:"POST",body:JSON.stringify(getRaceJoinProfile_2027())});
    activeRaceCode=code;raceAdminSecret_2027="";raceChatDraft="";
    renderRaceRoom(room);startRacePolling();
  }catch(error){if(errorNode)errorNode.textContent=error.message;else alert(error.message);if(button)button.disabled=false;}
}
async function leaveRaceScreen_2027(){
  const code=activeRaceCode;
  try{if(code)await raceRequest("/api/race/rooms/"+code+"/leave",{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId})});}
  catch(error){/* Room may already have started or expired; leave the local screen regardless. */}
  closeRaceScreen_2027();
  renderPage("poster-quiz");
}
function showRaceParticipantProfile_2027(player,roomCode){
  document.querySelector(".race-participant-profile-layer")?.remove();
  const layer=document.createElement("div");
  layer.className="race-participant-profile-layer";
  layer.innerHTML='<section class="race-participant-profile" role="dialog" aria-modal="true" aria-label="Katılımcı profili">'+
    '<button type="button" class="race-participant-profile-close" aria-label="Kapat">×</button>'+
    '<div class="race-participant-profile-kicker">✦ ELEMENTS MEMBER</div>'+
    '<div class="race-participant-profile-avatar" style="--player-color:'+escapeHTML(player.color||"#7657E8")+'"><strong>'+escapeHTML(player.avatar||"H")+'</strong><span>'+escapeHTML(player.flag||"🇹🇷")+'</span></div>'+
    '<h2>'+escapeHTML(player.name||"İsimsiz kullanıcı")+'</h2>'+
    '<div class="race-participant-profile-details"><div><span>YARIŞMA PUANI</span><strong>'+Number(player.score||0)+'</strong></div></div>'+
    '<div class="race-participant-badges"><span class="race-participant-badges-title">KAZANILAN ROZETLER</span>'+((player.badges||[]).length?(player.badges||[]).map(b=>'<span class="race-participant-badge" title="'+escapeHTML(b.name)+'"><strong>'+escapeHTML(b.icon)+'</strong><small>'+escapeHTML(b.name)+'</small></span>').join(""):'<p class="race-participant-no-badges">Henüz kazanılmış rozet yok.</p>')+'</div>'+
    '<div class="race-participant-profile-hint">Katılımcının profilinde herkese açık olan bilgiler.</div>'+
    '</section>';
  document.body.appendChild(layer);
  const close=()=>{layer.remove();document.removeEventListener("keydown",onKey);};
  const onKey=event=>{if(event.key==="Escape")close();};
  layer.querySelector(".race-participant-profile-close").onclick=close;
  layer.addEventListener("click",event=>{if(event.target===layer)close();});
  document.addEventListener("keydown",onKey);
}
function renderRaceRoom(room){
  activeRaceQuestionIndex=room.questionIndex||0;
  const node=ensureRaceScreen_2027();
  const hadFocus=document.activeElement?.id==="raceChatInput";
  const previousChatMessages=$("#raceChatMessages");
  const previousChatScrollTop=previousChatMessages?.scrollTop||0;
  const keepChatAtBottom=!previousChatMessages||
    previousChatMessages.scrollHeight-previousChatMessages.clientHeight-previousChatMessages.scrollTop<40;
  const players=room.players||[];
  const chat=room.status==="waiting"?(room.chat||[]):[];
  const isAdmin=!!raceAdminSecret_2027;
  const statusText={waiting:"BEKLEME ODASI",running:"YARIŞMA DEVAM EDİYOR",finished:"YARIŞMA TAMAMLANDI"}[room.status]||room.status;
  const slots=Object.keys(positions).map(Number).sort((a,b)=>a-b);
  const tiles=new Map(players.map(p=>[Number(p.tileIndex),p]));
  const table=slots.map((slot,index)=>{
    const p=tiles.get(index),pos=positions[slot];
    return '<div class="race-periodic-slot '+(p?"occupied":"empty")+'" style="grid-column:'+pos[0]+' !important;grid-row:'+pos[1]+' !important;'+(p?"--player-color:"+(p.color||"#7657E8"):"")+'"'+(p?' title="'+escapeHTML(p.name)+' · Profili görüntüle" role="button" tabindex="0" data-profile-player-id="'+escapeHTML(p.id)+'"':"")+'>'+
      (p?'<span class="race-tile-avatar">'+escapeHTML(p.avatar||"H")+'</span><span class="race-tile-name">'+escapeHTML(p.name)+'</span>':"")+'</div>';
  }).join("");
  let stage="";
  if(room.status==="waiting"){
    stage='<div class="race-waiting-grid-wrap"><div class="race-table-heading"><span>CANLI KATILIMCILAR</span><strong>'+players.length+' / 118</strong></div><div class="race-periodic-grid">'+table+'</div></div>' +
    '<aside class="race-side-panel"><div class="eyebrow">YARIŞMA KURALLARI</div><ul><li>Toplam <strong>25 soru</strong></li><li>Her soru için <strong>10 saniye</strong></li><li>Doğru cevap <strong>4 puan</strong></li><li>En yüksek puan <strong>100</strong></li><li>Her soruda tek cevap hakkı</li></ul><div class="race-side-players">'+players.length+' oyuncu odada</div>'+
    (isAdmin?'<button class="btn race-start-button" id="startRaceNow">YARIŞMAYI BAŞLAT</button>':'<div class="waiting-note">Yönetici yarışmayı başlatana kadar bekle.</div>')+'</aside>';
  }else if(room.status==="running"){
    stage='<section class="race-question-stage"><div class="race-timer">'+String(room.remainingSeconds).padStart(2,"0")+'<small> SANİYE</small></div><div class="quiz-top"><span>SORU '+(room.questionIndex+1)+' / '+room.questionCount+'</span><span>+4 PUAN</span></div><h2 class="race-question">'+escapeHTML(room.question.q)+'</h2>'+
    (room.isParticipant?'<div class="race-answers">'+room.question.a.map((a,i)=>'<button class="answer-option race-answer" data-race-answer="'+i+'"'+(room.myAnswered?" disabled":"")+'>'+String.fromCharCode(65+i)+'. '+escapeHTML(a)+'</button>').join("")+'</div><div class="waiting-note">'+(room.myAnswered?"Cevabın kaydedildi. Sonraki soruyu bekle.":"Cevabını seç. Her soruda tek cevap hakkın var.")+'</div>':'<div class="waiting-note">Yönetici ekranı · Yarışma canlı olarak devam ediyor.</div>')+'</section>'+
    '<aside class="race-side-panel race-live-score"><div class="eyebrow">CANLI SKOR</div>'+players.map((p,i)=>'<div class="race-player-row"><span class="race-rank">'+(i+1)+'</span><span class="race-player-name">'+escapeHTML(p.avatar||"👸")+' '+escapeHTML(p.name)+'</span><strong>'+p.score+'</strong></div>').join("")+'</aside>';
  }else{
    const results=room.results||players;
    stage='<section class="race-question-stage race-finished-stage"><div class="eyebrow">FINAL RESULTS</div><h2>Yarışma sona erdi!</h2><p>Tüm sorular tamamlandı. Tebrikler!</p>'+
    results.map((p,i)=>'<div class="race-result-row"><b>'+(i+1)+'</b><span>'+escapeHTML(p.avatar||"👸")+' '+escapeHTML(p.name)+'</span><strong>'+p.score+' puan</strong></div>').join("")+'</section>';
  }
  const chatMarkup=room.status==="waiting"?'<section class="race-chat race-waiting-chat"><div class="race-chat-heading"><h3>CANLI SOHBET</h3><span>'+chat.length+' mesaj</span></div><div class="race-chat-messages" id="raceChatMessages">'+
    (chat.length?chat.map(m=>'<div class="race-chat-message"><span class="race-periodic-slot occupied race-chat-periodic-tile" style="--player-color:'+escapeHTML(m.color||"#7657E8")+'"><span class="race-tile-avatar">'+escapeHTML(m.avatar||"👸")+'</span><span class="race-tile-name">'+escapeHTML(m.name||"")+'</span></span><div><p>'+escapeHTML(m.message)+'</p></div></div>').join(""):'<p class="muted small">Henüz mesaj yok. İlk mesajı sen gönder!</p>')+
    '</div><form id="raceChatForm" class="race-chat-form"><input id="raceChatInput" class="field" maxlength="240" placeholder="Mesajını yaz..."><button class="btn" type="submit">Gönder</button></form></section>':"";
  node.innerHTML='<section class="race-screen-shell race-room-screen"><header class="race-screen-header"><button class="race-back-button" id="leaveRaceScreen"><svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span>ODA <strong>'+room.code+'</strong></span><span class="race-status '+room.status+'">'+statusText+'</span></header><main class="race-room-main '+room.status+'">'+stage+'</main>'+chatMarkup+'</section>';
  $("#leaveRaceScreen").onclick=leaveRaceScreen_2027;
  if(room.status==="waiting"){
    node.querySelectorAll("[data-profile-player-id]").forEach(tile=>{
      const player=players.find(item=>String(item.id)===tile.dataset.profilePlayerId);
      if(!player)return;
      const open=()=>showRaceParticipantProfile_2027(player,room.code);
      tile.addEventListener("click",open);
      tile.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();open();}});
    });
  }
  if(room.status==="waiting"&&isAdmin)$("#startRaceNow").onclick=startRaceNow;
  if(room.status==="running"&&room.isParticipant&&!room.myAnswered){
    node.querySelectorAll("[data-race-answer]").forEach(b=>b.onclick=()=>submitRaceAnswer(Number(b.dataset.raceAnswer)));
  }
  const input=$("#raceChatInput");
  if(input){
    input.value=raceChatDraft;
    input.addEventListener("input",()=>{raceChatDraft=input.value;});
    $("#raceChatForm").onsubmit=async e=>{
      e.preventDefault();const message=input.value.trim();if(!message)return;
      const send=$("#raceChatForm button");send.disabled=true;
      try{await raceRequest("/api/race/rooms/"+activeRaceCode+"/chat",{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId,message:message})});raceChatDraft="";await pollRaceRoom();}
      catch(error){alert(error.message);send.disabled=false;}
    };
    if(hadFocus){input.focus();input.setSelectionRange(input.value.length,input.value.length);}
  }
  const messages=$("#raceChatMessages");
  if(messages){
    messages.scrollTop=keepChatAtBottom?messages.scrollHeight:previousChatScrollTop;
  }
}
async function startRaceNow(){
  if(!raceAdminSecret_2027)return;
  try{await raceRequest("/api/race/rooms/"+activeRaceCode+"/start",{method:"POST",headers:{"x-admin-password":raceAdminSecret_2027},body:"{}"});await pollRaceRoom();}
  catch(error){alert(error.message);}
}
async function submitRaceAnswer(choice){
  try{const data=await raceRequest("/api/race/rooms/"+activeRaceCode+"/answer",{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId,choice:choice,questionIndex:activeRaceQuestionIndex})});renderRaceRoom(data.room);}
  catch(error){alert(error.message);}
}
async function pollRaceRoom(){
  if(!activeRaceCode)return;
  try{const room=await raceRequest("/api/race/rooms/"+activeRaceCode+"?playerId="+encodeURIComponent(activeRacePlayerId));if(room.status==="finished")recordFinishedRace(room);renderRaceRoom(room);if(room.status==="finished")stopRacePolling();}
  catch(error){stopRacePolling();const node=$("#raceFullscreen");if(node)node.innerHTML='<section class="race-screen-shell"><p class="race-error">'+escapeHTML(error.message)+'</p></section>';}
}
function startRacePolling(){stopRacePolling();pollRaceRoom();racePollTimer=setInterval(pollRaceRoom,1000);}




// MORE is a collapsible group inside the main navigation.
document.addEventListener("click", event => {
  const toggle = event.target.closest("#mobileMoreToggle");
  if (toggle) {
    const menu = document.querySelector("#mobileMoreItems");
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector("span").textContent = open ? "⌃" : "⌄";
    return;
  }
  if (event.target.closest("#mobileMoreItems .menu-item")) {
    const menu = document.querySelector("#mobileMoreItems");
    const toggle = document.querySelector("#mobileMoreToggle");
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.querySelector("span").textContent = "⌄";
  }
});
