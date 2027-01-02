// ELEMENTS - ilk kapsamli prototip
const $ = (selector) => document.querySelector(selector);
// Set this to your Render service URL after deploying server.js. Keep empty for local Node.js.
const API_BASE = window.ELEMENTS_API_BASE || "";
const content = $("#content");

const rawElements = [
["Hydrogen","H"],["Helium","He"],["Lithium","Li"],["Beryllium","Be"],["Boron","B"],["Carbon","C"],["Nitrogen","N"],["Oxygen","O"],["Fluorine","F"],["Neon","Ne"],
["Sodium","Na"],["Magnesium","Mg"],["Aluminium","Al"],["Silicon","Si"],["Phosphorus","P"],["Sulfur","S"],["Chlorine","Cl"],["Argon","Ar"],
["Potassium","K"],["Calcium","Ca"],["Scandium","Sc"],["Titanium","Ti"],["Vanadium","V"],["Chromium","Cr"],["Manganese","Mn"],["Iron","Fe"],["Cobalt","Co"],["Nickel","Ni"],["Copper","Cu"],["Zinc","Zn"],["Gallium","Ga"],["Germanium","Ge"],["Arsenic","As"],["Selenium","Se"],["Bromine","Br"],["Krypton","Kr"],
["Rubidium","Rb"],["Strontium","Sr"],["Yttrium","Y"],["Zirconium","Zr"],["Niobium","Nb"],["Molybdenum","Mo"],["Technetium","Tc"],["Ruthenium","Ru"],["Rhodium","Rh"],["Palladium","Pd"],["Silver","Ag"],["Cadmium","Cd"],["Indium","In"],["Tin","Sn"],["Antimony","Sb"],["Tellurium","Te"],["Iodine","I"],["Xenon","Xe"],
["Caesium","Cs"],["Barium","Ba"],["Lanthanum","La"],["Cerium","Ce"],["Praseodymium","Pr"],["Neodymium","Nd"],["Promethium","Pm"],["Samarium","Sm"],["Europium","Eu"],["Gadolinium","Gd"],["Terbium","Tb"],["Dysprosium","Dy"],["Holmium","Ho"],["Erbium","Er"],["Thulium","Tm"],["Ytterbium","Yb"],["Lutetium","Lu"],
["Hafnium","Hf"],["Tantalum","Ta"],["Tungsten","W"],["Rhenium","Re"],["Osmium","Os"],["Iridium","Ir"],["Platinum","Pt"],["Gold","Au"],["Mercury","Hg"],["Thallium","Tl"],["Lead","Pb"],["Bismuth","Bi"],["Polonium","Po"],["Astatine","At"],["Radon","Rn"],
["Francium","Fr"],["Radium","Ra"],["Actinium","Ac"],["Thorium","Th"],["Protactinium","Pa"],["Uranium","U"],["Neptunium","Np"],["Plutonium","Pu"],["Americium","Am"],["Curium","Cm"],["Berkelium","Bk"],["Californium","Cf"],["Einsteinium","Es"],["Fermium","Fm"],["Mendelevium","Md"],["Nobelium","No"],["Lawrencium","Lr"],
["Rutherfordium","Rf"],["Dubnium","Db"],["Seaborgium","Sg"],["Bohrium","Bh"],["Hassium","Hs"],["Meitnerium","Mt"],["Darmstadtium","Ds"],["Roentgenium","Rg"],["Copernicium","Cn"],["Nihonium","Nh"],["Flerovium","Fl"],["Moscovium","Mc"],["Livermorium","Lv"],["Tennessine","Ts"],["Oganesson","Og"]
];

const positions = {
1:[1,1],2:[18,1],3:[1,2],4:[2,2],5:[13,2],6:[14,2],7:[15,2],8:[16,2],9:[17,2],10:[18,2],
11:[1,3],12:[2,3],13:[13,3],14:[14,3],15:[15,3],16:[16,3],17:[17,3],18:[18,3],
19:[1,4],20:[2,4],21:[3,4],22:[4,4],23:[5,4],24:[6,4],25:[7,4],26:[8,4],27:[9,4],28:[10,4],29:[11,4],30:[12,4],31:[13,4],32:[14,4],33:[15,4],34:[16,4],35:[17,4],36:[18,4],
37:[1,5],38:[2,5],39:[3,5],40:[4,5],41:[5,5],42:[6,5],43:[7,5],44:[8,5],45:[9,5],46:[10,5],47:[11,5],48:[12,5],49:[13,5],50:[14,5],51:[15,5],52:[16,5],53:[17,5],54:[18,5],
55:[1,6],56:[2,6],72:[4,6],73:[5,6],74:[6,6],75:[7,6],76:[8,6],77:[9,6],78:[10,6],79:[11,6],80:[12,6],81:[13,6],82:[14,6],83:[15,6],84:[16,6],85:[17,6],86:[18,6],
87:[1,7],88:[2,7],104:[4,7],105:[5,7],106:[6,7],107:[7,7],108:[8,7],109:[9,7],110:[10,7],111:[11,7],112:[12,7],113:[13,7],114:[14,7],115:[15,7],116:[16,7],117:[17,7],118:[18,7]
};
for(let z=57;z<=71;z++) positions[z]=[z-54,9];
for(let z=89;z<=103;z++) positions[z]=[z-86,10];

const noble = new Set([2,10,18,36,54,86,118]);
const halogens = new Set([9,17,35,53,85,117]);
const metalloids = new Set([5,14,32,33,51,52]);
const nonmetals = new Set([1,6,7,8,15,16,34]);
const postMetals = new Set([13,31,49,50,81,82,83,84,113,114,115,116]);
const lanthanides = new Set(Array.from({length:15},(_,i)=>57+i));
const actinides = new Set(Array.from({length:15},(_,i)=>89+i));
const massValues = [
"1.008","4.0026","6.94","9.0122","10.81","12.011","14.007","15.999","18.998","20.180",
"22.990","24.305","26.982","28.085","30.974","32.06","35.45","39.948","39.098","40.078",
"44.956","47.867","50.942","51.996","54.938","55.845","58.933","58.693","63.546","65.38",
"69.723","72.630","74.922","78.971","79.904","83.798","85.468","87.62","88.906","91.224",
"92.906","95.95","[98]","101.07","102.906","106.42","107.868","112.414","114.818","118.710",
"121.760","127.60","126.904","131.293","132.905","137.327","138.905","140.116","140.908","144.242",
"[145]","150.36","151.964","157.25","158.925","162.500","164.930","167.259","168.934","173.045",
"174.967","178.49","180.948","183.84","186.207","190.23","192.217","195.084","196.967","200.592",
"204.38","207.2","208.980","[209]","[210]","[222]","[223]","[226]","[227]","232.038",
"231.036","238.029","[237]","[244]","[243]","[247]","[247]","[251]","[252]","[257]",
"[258]","[259]","[266]","[267]","[268]","[269]","[270]","[277]","[278]","[281]",
"[282]","[285]","[286]","[289]","[290]","[293]","[294]","[294]"
];
const masses = Object.fromEntries(rawElements.map(([,symbol],i)=>[symbol,massValues[i]]));
function category(z){
 if(lanthanides.has(z)) return "Lanthanide";
 if(actinides.has(z)) return "Actinide";
 if(noble.has(z)) return "Noble gas";
 if(halogens.has(z)) return "Halogen";
 if(metalloids.has(z)) return "Metalloid";
 if(nonmetals.has(z)) return "Nonmetal";
 if(postMetals.has(z)) return "Post-transition metal";
 if(z===1) return "Nonmetal";
 if(z===3||z===11||z===19||z===37||z===55||z===87) return "Alkali metal";
 if(z===4||z===12||z===20||z===38||z===56||z===88) return "Alkaline earth metal";
 if(z>=21&&z<=30||z>=39&&z<=48||z>=72&&z<=80||z>=104&&z<=112) return "Transition metal";
 return "Other / unclassified";
}
const elements = rawElements.map(([name,symbol],i)=>{
 const z=i+1, pos=positions[z]||[null,null];
 return {z,name,symbol,group:pos[0],period:pos[1],mass:masses[symbol]||"Not available",category:category(z)};
});
const categoryClass = c => ({
 "Alkali metal":"cat-alkali","Alkaline earth metal":"cat-alkaline","Transition metal":"cat-transition",
 "Post-transition metal":"cat-post","Metalloid":"cat-metalloid","Nonmetal":"cat-nonmetal",
 "Halogen":"cat-halogen","Noble gas":"cat-noble","Lanthanide":"cat-lanthanide","Actinide":"cat-actinide"
}[c]||"cat-unknown");

const pages = {
 table:["01 / TABLE","Periodic Table","Explore all 118 elements, filter by category and open a dedicated, in-depth element profile."],
 experiment:["02 / EXPERIMENT","Reaction Lab","Construct chemical formulas with subscripts, assemble reactants and study balanced equations."],
 quiz:["03 / QUIZ","Chemistry Quiz","A general knowledge quiz about chemical elements and basic chemistry."],
 "poster-quiz":["MORE / POSTER QUIZ","Poster Quiz","A dedicated quiz about lanthanides, actinides and the poster topics."],
 calculator:["05 / CALCULATOR","Chemistry Calculator","Molar mass, mole conversions and solution concentration tools."],
 shop:["06 / SHOP","ELEMENTS Shop","A sample storefront interface with a working demo cart."],
 poster:["MORE / POSTER","Chemistry Poster","View the project poster PDF here."],
 profile:["06 / PROFILE","Your Profile","Choose the name your classmates will see in chemistry races."],
 info:["07 / INFO","2026 to the Future","A project that starts with curiosity and looks toward bigger ideas."]
};
let selectedElement = elements[25];
let activeQuiz = null, quizIndex = 0, quizScore = 0, quizAnswered = false;
let cart = [];
let racePollTimer = null;
let raceInviteHomePollTimer_2027=null;
let raceInviteToastTimer_2027=null;
let raceInviteToastCurrent_2027=null;
let activeRaceCode = "";
let activeRaceQuestionIndex = 0;
let activeRacePlayerId = localStorage.getItem("elementsRacePlayerId") || (crypto.randomUUID ? crypto.randomUUID() : `p-${Date.now()}-${Math.random()}`);
localStorage.setItem("elementsRacePlayerId", activeRacePlayerId);
const getProfileName = () => (localStorage.getItem("elementsProfileName") || "").trim();
function stopRacePolling(){ if(racePollTimer){clearInterval(racePollTimer);racePollTimer=null;} }

function pageHeader(key){
 const p=pages[key];
 return `<div class="eyebrow">${p[0]}</div><h1 class="page-title">${p[1]}</h1><p class="page-description">${p[2]}</p>`;
}
function renderPage(key){
 stopRacePolling();
 startRaceInviteHomePolling_2027();
 content.classList.remove("is-detail-view","is-table-view");
 if(key==="table"){content.classList.add("is-table-view");renderTable();}
 else if(key==="experiment") renderExperiment();
 else if(key==="quiz" || key==="poster-quiz") renderQuizHome(key==="poster-quiz");
 else if(key==="profile") renderProfile();
 else if(key==="calculator") renderCalculator();
 else if(key==="shop") renderShop();
 else if(key==="poster") renderPoster();
 else if(key==="info") renderInfo();
 document.querySelectorAll(".menu-item").forEach(b=>b.classList.toggle("active",b.dataset.page===key || (key==="element-detail" && b.dataset.page==="table")));
}

const dailyChemistryFacts = [
 {title:"Su: Yaşamın olağanüstü çözücüsü",paragraphs:["Su, yalnızca canlıların yaşamını sürdürmesi için gerekli bir sıvı değildir; aynı zamanda doğadaki pek çok kimyasal olayın gerçekleştiği temel bir ortamdır. Su molekülünde oksijen atomu, hidrojen atomlarından elektronları daha güçlü çektiği için molekülün bir ucu kısmen negatif, diğer uçları kısmen pozitif olur. Bu özelliğe polarlık denir.","Su moleküllerinin bu kutuplu yapısı, tuz gibi iyonik maddelerin ve birçok polar bileşiğin çözünmesini sağlar. Su, çözünmüş maddeleri hücreler içinde taşıyabilir ve kimyasal tepkimelerin gerçekleşmesine yardımcı olur. Bu nedenle suya çoğu zaman evrensel çözücü denir; ancak her maddeyi çözmediğini unutmamak gerekir."]},
 {title:"Elmas ve grafit: Aynı element, farklı özellikler",paragraphs:["Elmas ve grafit, ikisi de yalnızca karbon atomlarından oluşan iki farklı saf madde biçimidir. Kimyasal bileşimleri aynı olmasına rağmen fiziksel özellikleri birbirinden oldukça farklıdır. Bunun nedeni karbon atomlarının katı içindeki dizilişidir.","Elmasta her karbon atomu dört komşusuna güçlü kovalent bağlarla bağlanarak üç boyutlu, dayanıklı bir ağ oluşturur. Grafitte ise karbon atomları altıgen tabakalar hâlinde dizilir; tabakalar arasındaki etkileşimler daha zayıftır. Bu yüzden elmas çok sertken grafit yumuşaktır ve kalem ucunda kullanılabilir."]},
 {title:"Paslanma: Demir neden zamanla aşınır?",paragraphs:["Demir, nemli hava ile temas ettiğinde oksijen ve suyun katıldığı elektrokimyasal süreçler sonucunda korozyona uğrayabilir. Günlük hayatta pas olarak gördüğümüz kahverengi tabaka, farklı demir oksitleri ve oksit-hidroksitlerinden oluşan bir karışımdır.","Tuzlu su, ortamın elektrik iletkenliğini artırarak korozyon sürecini hızlandırabilir. Demiri korumak için yüzey boyanabilir, başka bir metal ile kaplanabilir veya uygun alaşımlar kullanılabilir. Paslanmaz çelikte bulunan krom, yüzeyde ince ve koruyucu bir oksit tabakası oluşturarak metalin daha fazla aşınmasını zorlaştırır."]},
 {title:"Atmosferimizin görünmeyen çoğunluğu: Azot",paragraphs:["Soluduğumuz hava büyük ölçüde azot gazından oluşur. Kuru atmosferin yaklaşık yüzde 78'i azot, yüzde 21'i oksijendir; geri kalan küçük bölümde argon, karbondioksit ve başka gazlar bulunur.","Azot gazı, iki azot atomu arasında bulunan güçlü üçlü bağ nedeniyle normal koşullarda oldukça kararlıdır. Canlıların protein ve DNA üretmek için azota ihtiyacı vardır; ancak atmosferdeki azot gazının çoğu canlı tarafından doğrudan kullanılamaz. Azot döngüsünde bazı bakteriler bu gazı canlıların kullanabileceği bileşiklere dönüştürür."]},
 {title:"Katalizörler: Tepkimeleri kolaylaştıran yardımcılar",paragraphs:["Kimyasal tepkimelerin başlayabilmesi için taneciklerin belirli bir enerji engelini aşması gerekir. Bu enerjiye aktivasyon enerjisi denir. Katalizörler, tepkime için farklı ve daha düşük aktivasyon enerjisine sahip bir yol sağlayarak tepkimenin hızlanmasına yardımcı olur.","Katalizör tepkime sonunda net olarak harcanmaz; bu nedenle az miktarda katalizör çok sayıda tepkime döngüsünde görev alabilir. Otomobillerin egzoz sistemlerinde kullanılan katalitik dönüştürücüler, zararlı gazların daha az zararlı maddelere dönüşmesini kolaylaştırır."]},
 {title:"İzotoplar: Aynı elementin farklı kütleleri",paragraphs:["Bir elementin kimliğini atom çekirdeğindeki proton sayısı belirler. Örneğin bütün karbon atomlarında altı proton bulunur. Ancak çekirdekteki nötron sayısı değişebilir; aynı elementin farklı nötron sayılarına sahip atomlarına izotop denir.","Karbon-12 ve karbon-14 bunun bilinen örnekleridir. İkisinin proton sayısı aynıdır, nötron sayıları farklıdır. Bazı izotoplar kararlıyken bazıları radyoaktiftir. Karbon-14'ün zamanla bozunması, arkeolojik ve tarihî organik kalıntıların yaşını tahmin etmekte kullanılabilir."]},
 {title:"Helyum neden balonları yükseltir?",paragraphs:["Helyum, periyodik tablonun 18. grubunda bulunan renksiz ve tepkimeye girme eğilimi çok düşük bir gazdır. Yoğunluğu havanın yoğunluğundan daha düşük olduğu için helyumla doldurulmuş uygun bir balon, çevresindeki havanın kaldırma kuvveti sayesinde yükselir.","Helyumun önemli bir avantajı yanıcı olmamasıdır. Hidrojen de havadan hafiftir; ancak yanıcı olduğu için aynı kullanımda güvenlik açısından farklı riskler taşır. Helyum ayrıca tıp, bilimsel araştırmalar ve çok düşük sıcaklık gerektiren teknolojilerde de kullanılır."]},
 {title:"Ozon tabakası: Oksijenin farklı bir biçimi",paragraphs:["Soluduğumuz oksijen çoğunlukla iki atomlu O₂ molekülleri hâlindedir. Ozon ise üç oksijen atomundan oluşan O₃ molekülüdür. Aynı elementin atomlarından oluşmalarına rağmen bu iki molekülün özellikleri farklıdır.","Atmosferin stratosfer katmanındaki ozon, Güneş'ten gelen zararlı morötesi ışınımın önemli bir bölümünü soğurur. Yeryüzüne yakın atmosferde oluşan ozon ise hava kirliliğinin bir bileşeni olabilir ve solunum yollarını tahriş edebilir. Yani ozonun etkisi, bulunduğu yere ve miktarına bağlıdır."]},
 {title:"Bakır: Elektriğin iletiminde neden bu kadar önemli?",paragraphs:["Bakır, elektriği ve ısıyı iyi ileten, kolayca tel hâline getirilebilen bir metaldir. Bu özellikleri sayesinde elektrik kablolarında, motorlarda, jeneratörlerde ve elektronik devrelerde yaygın biçimde kullanılır.","Bakırın iletkenliği yüksek olmasının nedeni, metalik yapısında elektrik yükünü taşıyabilen hareketli elektronların bulunmasıdır. Ayrıca bakırın işlenmesi kolaydır ve uygun koşullarda geri dönüştürülebilir. Bu özelliklerin birleşimi onu modern elektrik altyapısının temel malzemelerinden biri hâline getirir."]},
 {title:"Periyodik tablo neden atom numarasına göre düzenlenir?",paragraphs:["Modern periyodik tabloda elementler artan atom numarasına göre sıralanır. Atom numarası, çekirdekteki proton sayısıdır ve elementin kimliğini belirleyen temel özelliktir. Bu sıralama, elementlerin özelliklerinde görülen düzenli tekrarları açık biçimde ortaya çıkarır.","Benzer kimyasal özellik gösteren elementlerin aynı gruplarda yer alması tesadüf değildir. Bunun temelinde özellikle en dış elektronların dizilişi bulunur. Aynı gruptaki elementler benzer değerlik elektronu düzenlerine sahip olduklarından çoğu zaman benzer tepkimeler verirler."]}
];
function renderDailyChemistryFact(){
 const now=new Date();
 const dayNumber=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000);
 const fact=dailyChemistryFacts[((dayNumber%dailyChemistryFacts.length)+dailyChemistryFacts.length)%dailyChemistryFacts.length];
 const dateLabel=new Intl.DateTimeFormat("tr-TR",{day:"numeric",month:"long",year:"numeric"}).format(now);
 return `<article class="daily-chemistry-card">
  <header class="daily-chemistry-header">
   <div class="daily-chemistry-kicker">ELEMENTS • BİLİMİN İÇİNDEN</div>
   <div class="daily-chemistry-heading-row"><h2>Günlük Kimya Makalesi</h2><time class="daily-chemistry-date">${dateLabel}</time></div>
   <div class="daily-chemistry-rule"></div>
  </header>
  <div class="daily-chemistry-article">
   <h3>${fact.title}</h3>
   ${fact.paragraphs.map(paragraph=>`<p>${paragraph}</p>`).join("")}
  </div>
  <footer class="daily-chemistry-footer"><span>ELEMENTS | BY ERDEM</span><span>Her gün yeni bir bilimsel konu</span></footer>
 </article>`;
}

function renderTable(){
 content.innerHTML=`<section class="table-screen">
  <div class="table-heading"><div><div class="eyebrow">ELEMENTS / 01</div><h1 class="page-title">Periodic Table</h1></div><div class="table-count">118 ELEMENTS</div></div>
  <div class="table-search-row">
   <input id="elementSearch" class="field" placeholder="Search element, symbol or number..." aria-label="Search elements">
   <button type="button" class="btn secondary" id="toggleElementFilters" aria-expanded="false" aria-controls="elementFilterPanel">FILTERS <span aria-hidden="true">⌄</span></button>
  </div>
  <div class="toolbar table-toolbar filter-panel" id="elementFilterPanel" hidden>
   <select id="categoryFilter" class="select" aria-label="Filter by category"><option value="">All categories</option>${[...new Set(elements.map(e=>e.category))].sort().map(c=>`<option>${c}</option>`).join("")}</select>
   <select id="periodFilter" class="select" aria-label="Filter by period"><option value="">All periods</option>${[1,2,3,4,5,6,7].map(n=>`<option value="${n}">Period ${n}</option>`).join("")}</select>
   <select id="groupFilter" class="select" aria-label="Filter by group"><option value="">All groups</option>${Array.from({length:18},(_,i)=>`<option value="${i+1}">Group ${i+1}</option>`).join("")}</select>
   <button class="btn secondary clear-filters" id="clearElementFilters">Reset</button>
  </div>
  <div class="periodic-axis-shell">
   <div class="periodic-wrap"><div id="periodicGrid" class="periodic-grid"></div></div>
  </div>
  <div class="legend compact-legend">${[["Alkali metaller","cat-alkali"],["Toprak alkali metaller","cat-alkaline"],["Geçiş metalleri","cat-transition"],["Geçiş sonrası metaller","cat-post"],["Yarı metaller","cat-metalloid"],["Ametaller","cat-nonmetal"],["Halojenler","cat-halogen"],["Soy gazlar","cat-noble"],["Lantanitler","cat-lanthanide"],["Aktinitler","cat-actinide"]].map(([n,c])=>`<span class="legend-item"><i class="dot ${c}"></i>${n}</span>`).join("")}</div>
  ${renderDailyChemistryFact()}
 </section>`;
 const grid=$("#periodicGrid");
 elements.forEach(e=>{const pos=positions[e.z];if(!pos)return;const btn=document.createElement("button");btn.className=`element ${categoryClass(e.category)}`;btn.style.setProperty("grid-column",String(pos[0]),"important");btn.style.setProperty("grid-row",String(pos[1]),"important");btn.dataset.z=e.z;btn.innerHTML=`<span class="num">${e.z}</span><span class="sym">${e.symbol}</span><span class="ename">${e.name}</span>`;btn.title=`${e.name} (${e.symbol})`;btn.setAttribute("aria-label",`${e.name}, ${e.symbol}, atomic number ${e.z}`);btn.addEventListener("click",()=>selectElement(e.z));grid.appendChild(btn);});
 ["elementSearch","categoryFilter","periodFilter","groupFilter"].forEach(id=>$("#"+id).addEventListener(id==="elementSearch"?"input":"change",filterElements));
 $("#toggleElementFilters").onclick=()=>{const panel=$("#elementFilterPanel");const open=panel.hidden;panel.hidden=!open;$("#toggleElementFilters").setAttribute("aria-expanded",String(open));$("#toggleElementFilters").querySelector("span").textContent=open?"⌃":"⌄";};
 $("#clearElementFilters").onclick=()=>{["elementSearch","categoryFilter","periodFilter","groupFilter"].forEach(id=>$("#"+id).value="");filterElements();};
}
function selectElement(z){
 content.classList.remove("is-table-view");content.classList.add("is-detail-view");
 selectedElement=elements.find(e=>e.z===Number(z));
 renderElementDetail(selectedElement);
 document.querySelectorAll(".menu-item").forEach(b=>b.classList.toggle("active",b.dataset.page==="table"));
 content.scrollTop=0;
}
const orbitalOrder=[["1s",2],["2s",2],["2p",6],["3s",2],["3p",6],["4s",2],["3d",10],["4p",6],["5s",2],["4d",10],["5p",6],["6s",2],["4f",14],["5d",10],["6p",6],["7s",2],["5f",14],["6d",10],["7p",6]];
const orbitalExceptions={
 24:"[Ar] 3d5 4s1",29:"[Ar] 3d10 4s1",41:"[Kr] 4d4 5s1",42:"[Kr] 4d5 5s1",44:"[Kr] 4d7 5s1",45:"[Kr] 4d8 5s1",46:"[Kr] 4d10",47:"[Kr] 4d10 5s1",57:"[Xe] 5d1 6s2",58:"[Xe] 4f1 5d1 6s2",59:"[Xe] 4f3 6s2",60:"[Xe] 4f4 6s2",61:"[Xe] 4f5 6s2",62:"[Xe] 4f6 6s2",63:"[Xe] 4f7 6s2",64:"[Xe] 4f7 5d1 6s2",65:"[Xe] 4f9 6s2",66:"[Xe] 4f10 6s2",67:"[Xe] 4f11 6s2",68:"[Xe] 4f12 6s2",69:"[Xe] 4f13 6s2",70:"[Xe] 4f14 6s2",71:"[Xe] 4f14 5d1 6s2",
 78:"[Xe] 4f14 5d9 6s1",79:"[Xe] 4f14 5d10 6s1",89:"[Rn] 6d1 7s2",90:"[Rn] 6d2 7s2",91:"[Rn] 5f2 6d1 7s2",92:"[Rn] 5f3 6d1 7s2",93:"[Rn] 5f4 6d1 7s2",96:"[Rn] 5f7 6d1 7s2",103:"[Rn] 5f14 7s2 7p1",110:"[Rn] 5f14 6d9 7s1",111:"[Rn] 5f14 6d10 7s1",112:"[Rn] 5f14 6d10 7s2"
};
const nobleCores={He:2,Ne:10,Ar:18,Kr:36,Xe:54,Rn:86};
function occupancyFor(z){
 const config=orbitalExceptions[z];let occ={};
 if(config){const core=config.match(/^\[(He|Ne|Ar|Kr|Xe|Rn)\]/);let left=core?nobleCores[core[1]]:0;if(left){for(const [orb,cap] of orbitalOrder){if(left<=0)break;const n=Math.min(left,cap);occ[orb]=n;left-=n;}}const rest=config.replace(/^\[[A-Za-z]+\]\s*/,"");for(const m of rest.matchAll(/(\d[spdf])(\d+)/g))occ[m[1]]=Number(m[2]);return occ;}
 let left=z;for(const [orb,cap] of orbitalOrder){if(left<=0)break;const n=Math.min(left,cap);occ[orb]=n;left-=n;}return occ;
}
function superscript(n){return String(n).replace(/\d/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)]);}
function orbitalConfiguration(z){const occ=occupancyFor(z);return orbitalOrder.filter(([orb])=>occ[orb]).map(([orb])=>`${orb}${superscript(occ[orb])}`).join(" ");}
function shorthandConfiguration(z){const occ=occupancyFor(z);let core="",coreZ=0;for(const [symbol,n] of Object.entries(nobleCores)){if(n<z&&n>coreZ){coreZ=n;core=symbol;}}if(!core)return orbitalConfiguration(z);const base=occupancyFor(coreZ);const suffix=orbitalOrder.filter(([orb])=>(occ[orb]||0)>(base[orb]||0)).map(([orb])=>`${orb}${superscript((occ[orb]||0)-(base[orb]||0))}`);return `[${core}] ${orbitalOrder.filter(([orb])=>(occ[orb]||0)!==(base[orb]||0)).map(([orb])=>`${orb}${superscript(occ[orb]||0)}`).join(" ")}`;}
function orbitalBoxes(z){const occ=occupancyFor(z);return orbitalOrder.filter(([orb])=>occ[orb]).map(([orb,capacity])=>{const n=occ[orb],boxes=capacity/2;let arrows="";for(let i=0;i<boxes;i++){const up=n>i?"↑":"";const down=n>boxes+i?"↓":"";arrows+=`<span class="orbital-box">${up}${down}</span>`;}return `<div class="orbital-row"><b>${orb}</b><div class="orbital-boxes">${arrows}</div><small>${n}e⁻</small></div>`;}).join("");}
function relativeMass(e){return e.mass?(/^[\[]/.test(e.mass)?`${e.mass} u (radyoaktif izotop kütle numarası)`:`${e.mass} u`):"Veri yok";}
function renderElementDetail(e){
 const shellCounts=[];let remaining=e.z;[2,8,18,32,32,18,8].forEach(cap=>{if(remaining>0){const n=Math.min(cap,remaining);shellCounts.push(n);remaining-=n;}});
 const shellText=shellCounts.join(" · ");
 const blockName=e.z<=2?"s":e.z<=10?"p":e.z<=12?"s":e.z<=18?"p":e.z<=20?"s":e.z<=30?"d":e.z<=36?"p":e.z<=38?"s":e.z<=48?"d":e.z<=54?"p":e.z<=56?"s":e.z<=71?"f":e.z<=80?"d":e.z<=86?"p":e.z<=88?"s":e.z<=103?"f":e.z<=112?"d":"p";
 const state=[1,2,7,8,9,10,17,18,36,54,86,118].includes(e.z)?"Gaz":[35,80].includes(e.z)?"Sıvı":"Katı";
 const fullConfig=orbitalConfiguration(e.z), shortConfig=shorthandConfiguration(e.z);
 content.innerHTML=`<section class="element-detail-page element-profile-redesign">
  <div class="detail-toolbar detail-toolbar-clean"><button class="detail-back-button" id="backToTable" aria-label="Geri" title="Geri"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18 9 12l6-6"/></svg></button></div>
  <section class="element-atom-card ${categoryClass(e.category)}">
   <div class="atom-card-glow"></div>
   <div class="atom-visual" aria-hidden="true">
    <div class="atom-orbit atom-orbit-one"><i></i></div>
    <div class="atom-orbit atom-orbit-two"><i></i></div>
    <div class="atom-orbit atom-orbit-three"><i></i></div>
    <div class="atom-nucleus"><strong>${e.symbol}</strong></div>
   </div>
   <div class="atom-card-identity">
    <span class="atom-card-kicker">ELEMENT ${String(e.z).padStart(3,"0")}</span>
    <h1>${e.name}</h1>
    <div class="atom-card-symbol">${e.symbol}</div>
    <p>${e.category} · ${e.period??"—"}. periyot · ${e.group??"—"}. grup</p>
   </div>
   <div class="atom-card-number"><span>ATOM NUMARASI</span><strong>${e.z}</strong></div>
  </section>
  <section class="element-general-section">
   <div class="detail-section-title"><span>01</span><div><h2>Genel özellikler</h2><p>${e.name} elementinin temel atomik ve kimyasal bilgileri</p></div></div>
   <div class="detail-grid element-general-grid">
    <article class="detail-card"><span>Atom numarası</span><strong>${e.z}</strong></article>
    <article class="detail-card"><span>Atom kütlesi</span><strong>${relativeMass(e)}</strong></article>
    <article class="detail-card"><span>Mol kütlesi</span><strong>${e.mass?`${e.mass} g/mol${e.mass.startsWith("[")?" (yaklaşık)":""}`:"Veri yok"}</strong></article>
    <article class="detail-card"><span>Grup</span><strong>${e.group??"—"}</strong></article>
    <article class="detail-card"><span>Periyot</span><strong>${e.period??"—"}</strong></article>
    <article class="detail-card"><span>Blok</span><strong>${blockName}-blok</strong></article>
    <article class="detail-card"><span>Fiziksel hâl (oda sıcaklığı)</span><strong>${state}</strong></article>
    <article class="detail-card"><span>Elektron katmanları</span><strong>${shellText}</strong></article>
    <article class="detail-card element-config-card"><span>Orbitalde elektron dizilimi</span><strong class="config-short">${shortConfig}</strong><small>Tam gösterim</small><strong class="config-full">${fullConfig}</strong></article>
   </div>
  </section>
 </section>`;
 $("#backToTable").onclick=()=>renderPage("table");
 content.scrollTop=0;
}
function filterElements(){
 const input=$("#elementSearch");
 const q=(input?.value||"").trim().toLocaleLowerCase("tr");
 const cat=$("#categoryFilter")?.value||"",period=$("#periodFilter")?.value||"",group=$("#groupFilter")?.value||"";
 // If the query is an exact element symbol, prioritize that unique match.
 const exactSymbolElement=q?elements.find(item=>String(item.symbol||"").toLocaleLowerCase("tr")===q):null;
 document.querySelectorAll("#periodicGrid .element[data-z]").forEach(button=>{
  const z=Number(button.dataset.z);
  const e=elements.find(item=>Number(item.z)===z);
  if(!e){button.classList.add("dimmed");return;}
  const name=String(e.name||"").toLocaleLowerCase("tr");
  const symbol=String(e.symbol||"").toLocaleLowerCase("tr");
  const number=String(e.z);
  const textMatch=!q||(exactSymbolElement?Number(e.z)===Number(exactSymbolElement.z):(name===q||number===q||symbol.startsWith(q)||name.includes(q)));
  const categoryMatch=!cat||e.category===cat;
  const periodMatch=!period||String(e.period??"")===period;
  const groupMatch=!group||String(e.group??"")===group;
  button.classList.toggle("dimmed",!(textMatch&&categoryMatch&&periodMatch&&groupMatch));
 });
}
// EXPERIMENT LAB
// Product prediction is intentionally limited to a small set of well-known,
// classroom-level reactions. Unknown reactions are never guessed.
const reactionRules = [
 {reactants:["H2","O2"],products:["H2O"],title:"Hydrogen and oxygen combination",kind:"Synthesis",explain:"Hydrogen and oxygen can combine to form water. The atoms are rearranged: hydrogen atoms bond with oxygen atoms to make water molecules. This is a theoretical equation; it is not an instruction to carry out the reaction."},
 {reactants:["N2","H2"],products:["NH3"],title:"Ammonia formation",kind:"Synthesis",explain:"Nitrogen and hydrogen atoms can form ammonia (NH₃). The equation represents the overall chemical change. Industrial ammonia production requires carefully controlled industrial equipment and is not a home experiment."},
 {reactants:["CH4","O2"],products:["CO2","H2O"],title:"Methane combustion",kind:"Combustion",explain:"In complete combustion, methane reacts with oxygen to form carbon dioxide and water. Combustion is an oxidation process that releases energy. This equation is for classroom theory only; do not attempt to produce or ignite gases."},
 {reactants:["Na","Cl2"],products:["NaCl"],title:"Sodium chloride formation",kind:"Synthesis",explain:"Sodium and chlorine atoms form sodium chloride, an ionic compound. This is a conceptual example only: the starting materials are hazardous and this reaction must not be attempted outside professional facilities."},
 {reactants:["Mg","O2"],products:["MgO"],title:"Magnesium oxide formation",kind:"Synthesis / oxidation",explain:"Magnesium combines with oxygen to form magnesium oxide. The equation illustrates oxidation and formation of an ionic compound. It is not a practical procedure."},
 {reactants:["HCl","NaOH"],products:["NaCl","H2O"],title:"Acid-base neutralization",kind:"Neutralization",explain:"Hydrochloric acid and sodium hydroxide are represented as reacting to form sodium chloride and water. This is a neutralization reaction. The substances are corrosive, so this is an equation-learning example, not a home experiment."},
 {reactants:["C","O2"],products:["CO2"],title:"Carbon oxidation",kind:"Combustion / oxidation",explain:"Carbon reacts with oxygen to form carbon dioxide in this simplified complete-oxidation equation. It illustrates how atoms are conserved during a reaction."},
 {reactants:["Fe","O2"],products:["Fe2O3"],title:"Iron oxidation",kind:"Oxidation",explain:"Iron can react with oxygen to form iron(III) oxide. Real rusting is more complex and often involves water and several iron oxide or hydroxide compounds; this is a simplified classroom model."},
 {reactants:["Al","O2"],products:["Al2O3"],title:"Aluminium oxidation",kind:"Oxidation",explain:"Aluminium reacts with oxygen to form aluminium oxide. A thin oxide layer can form on aluminium surfaces and help protect the metal from further corrosion."},
 {reactants:["CaCO3"],products:["CaO","CO2"],title:"Calcium carbonate decomposition",kind:"Decomposition",explain:"Calcium carbonate can decompose into calcium oxide and carbon dioxide under industrial heating. The equation is a conceptual representation; it is not a heating instruction."}
];
function parseFormula(formula){
 const tokens=formula.match(/[A-Z][a-z]?|\d+|\(|\)/g);
 if(!tokens||tokens.join("")!==formula.replace(/\s/g,"")) throw new Error(`Invalid formula: ${formula}`);
 let i=0;
 function group(){let counts={};while(i<tokens.length&&tokens[i]!==")"){
  if(tokens[i]==="("){i++;const inner=group();if(tokens[i]!==")")throw new Error("Missing closing parenthesis.");i++;let mult=1;if(/^\d+$/.test(tokens[i]||""))mult=Number(tokens[i++]);Object.entries(inner).forEach(([s,n])=>counts[s]=(counts[s]||0)+n*mult);}
  else {const sym=tokens[i++];if(!elements.some(e=>e.symbol===sym))throw new Error(`Unknown element symbol: ${sym}`);let n=1;if(/^\d+$/.test(tokens[i]||""))n=Number(tokens[i++]);counts[sym]=(counts[sym]||0)+n;}
 }return counts;}
 const out=group();if(i!==tokens.length)throw new Error("Unexpected closing parenthesis.");return out;
}
function balanceEquation(reactants,products){
 const formulas=[...reactants,...products], parsed=formulas.map(parseFormula);
 const atoms=[...new Set(parsed.flatMap(x=>Object.keys(x)))];
 const rN=reactants.length, total=formulas.length, max=12;
 let answer=null;
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 function walk(index,coeff){
  if(answer)return;
  if(index===total){
   for(const atom of atoms){
    let left=0,right=0;
    parsed.forEach((counts,j)=>{const amount=(counts[atom]||0)*coeff[j];if(j<rN)left+=amount;else right+=amount;});
    if(left!==right)return;
   }
   const common=coeff.reduce((a,b)=>gcd(a,b),0);
   if(common!==1)return;
   answer=coeff.slice();return;
  }
  for(let n=1;n<=max;n++){coeff[index]=n;walk(index+1,coeff);if(answer)return;}
 }
 walk(0,Array(total).fill(1));
 if(!answer)throw new Error("Could not balance this equation with the current simple balancing range.");
 const left=formulas.slice(0,rN).map((f,i)=>(answer[i]===1?"":answer[i])+f).join(" + ");
 const right=formulas.slice(rN).map((f,i)=>(answer[rN+i]===1?"":answer[rN+i])+f).join(" + ");
 return {left,right,coefficients:answer};
}
function normalizeFormulaList(value){return value.split("+").map(x=>x.trim().replace(/\s/g,"")).filter(Boolean);}
function findReaction(reactants){
 const key=reactants.slice().sort().join("|");
 return reactionRules.find(rule=>rule.reactants.slice().sort().join("|")===key)||null;
}
const experimentMissions=[
{id:"titration",title:"Asit–Baz Titrasyonu",icon:"⚗️",description:"İndikatör ve büret kullanarak asit–baz titrasyonunu gerçekleştir.",steps:["Beheri çalışma tezgâhına yerleştir.","Behere baz çözeltisi ekle.","İndikatör ekle.","Büreti asit çözeltisiyle doldur.","Asidi kontrollü biçimde damlat ve renk değişimini gözlemle."],tools:[["beaker","Beher"],["base","Baz çözeltisi"],["indicator","İndikatör"],["burette","Büret"],["acid","Asit çözeltisi"],["drop","Asit damlat"]]},
{id:"diffusion",title:"Gaz Difüzyonu",icon:"💨",description:"İki izleyici gazın kapalı bir kapta yayılıp karışmasını gözlemle.",steps:["Gözlem kabını tezgâha yerleştir.","A gazı kaynağını sol bölmeye koy.","B gazı kaynağını sağ bölmeye koy.","Gaz kaynaklarının kapaklarını aç.","Difüzyonu başlat ve gazların karışmasını gözlemle."],tools:[["chamber","Gözlem kabı"],["gasA","A gazı kaynağı"],["gasB","B gazı kaynağı"],["open","Kapakları aç"],["diffuse","Difüzyonu başlat"]]}
];
let activeExperimentTimer=null,activeExperimentState=null,labPollTimer=null,labThreeRenderer=null,labThreeScene=null,labThreeCamera=null,labThreeCleanup=null;
function renderExperiment(){
 let earned=[];
 try{earned=JSON.parse(localStorage.getItem("elementsExperimentBadges")||"[]");if(!Array.isArray(earned))earned=[];}catch{earned=[];}
 const completed=experimentMissions.filter(m=>earned.includes(m.id)).length;
 const cards=experimentMissions.map((m,i)=>{
  const done=earned.includes(m.id),level=String(i+1).padStart(2,"0");
  const reward=m.id==="titration"?"Titrasyon Ustası":"Difüzyon Kaşifi";
  return '<article class="quest-level-card quest-level-'+m.id+(done?' is-complete':'')+'"><div class="quest-level-art"><span class="quest-level-tag">BÖLÜM '+level+'</span><span class="quest-level-state">'+(done?'✓ TAMAMLANDI':'YENİ GÖREV')+'</span><div class="quest-level-orbit quest-orbit-one"></div><div class="quest-level-orbit quest-orbit-two"></div><div class="quest-level-emblem">'+m.icon+'</div><div class="quest-level-art-title">'+(m.id==="titration"?"MOLEKÜL ARENASI":"GAZ GALAKSİSİ")+'</div></div><div class="quest-level-info"><div class="quest-level-kicker"><span>'+(m.id==="titration"?"KİMYASAL DENGE":"MADDE HAREKETİ")+'</span><span>★ '+(done?"USTA SEVİYESİ":"BAŞLANGIÇ")+'</span></div><h3>'+m.title+'</h3><p>'+m.description+'</p><div class="quest-level-details"><span>⏱ 05:00</span><span>◆ '+m.steps.length+' görev</span><span>🏅 '+reward+'</span></div><button class="btn quest-enter-button" data-mission="'+m.id+'">'+(done?'TEKRAR OYNA':'BÖLÜME GİR')+' <span>→</span></button></div></article>';
 }).join("");
 content.innerHTML='<section class="experiment-arcade-hub"><div class="quest-hero"><div class="quest-hero-copy"><div class="quest-eyebrow"><span></span> ELEMENTS · SCIENCE ADVENTURE</div><h2>Bilim <em>macerası</em> başlıyor!</h2><p>Laboratuvar kapılarını aç, görevleri tamamla, bilim rozetlerini topla. Her bölüm yeni bir keşif.</p><div class="quest-hero-chips"><span>🎮 3D OYUN ALANI</span><span>👥 ARKADAŞLARINLA OYNA</span><span>🏆 ROZET KAZAN</span></div></div><div class="quest-hero-visual"><div class="quest-hero-ring quest-ring-a"></div><div class="quest-hero-ring quest-ring-b"></div><div class="quest-hero-atom">⚛</div><span class="quest-spark quest-spark-a">✦</span><span class="quest-spark quest-spark-b">✧</span><span class="quest-hero-orbit-label">DISCOVER<br>· EXPLORE ·</span></div></div><div class="quest-dashboard"><div class="quest-dashboard-item"><span class="quest-dashboard-icon">🧭</span><div><small>KEŞFEDİLEN BÖLÜM</small><strong>'+completed+' <i>/ '+experimentMissions.length+'</i></strong></div></div><div class="quest-dashboard-item"><span class="quest-dashboard-icon">🏅</span><div><small>KAZANILAN ROZET</small><strong>'+completed+' <i>ROZET</i></strong></div></div><div class="quest-dashboard-item"><span class="quest-dashboard-icon">⏳</span><div><small>BÖLÜM SÜRESİ</small><strong>05:00 <i> / BÖLÜM</i></strong></div></div></div><div class="quest-map-heading"><div><div class="quest-eyebrow">GÖREV HARİTASI</div><h3>Keşif rotanı seç</h3></div><span>'+completed+' / '+experimentMissions.length+' TAMAMLANDI</span></div><div class="quest-level-grid">'+cards+'</div><div class="quest-bottom-tip"><span>💡</span><p><strong>Bilim insanı ipucu</strong> Her bölümde malzemeleri topla, görev sırasını takip et ve süre bitmeden deneyi tamamla.</p></div></section><div id="experimentSimulationHost"></div>';
 content.querySelectorAll("[data-mission]").forEach(b=>b.onclick=()=>chooseExperimentMode(b.dataset.mission));
}
function chooseExperimentMode(id){
 const m=experimentMissions.find(x=>x.id===id);if(!m)return;
 startLabRoom(id,false);
}
async function startLabRoom(id,group,friendIds=[]){
 try{
  await registerLabProfile();
  const d=await labRequest("/api/lab/rooms",{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId,missionId:id})});
  openExperimentWaitingRoom(d.room,false);
 }catch(e){alert(e.message);}
}
function openExperimentWaitingRoom(room,joined){
 const mission=experimentMissions.find(m=>m.id===room.missionId);if(!mission)return;
 clearInterval(activeExperimentTimer);clearInterval(labPollTimer);
 if(labThreeCleanup)labThreeCleanup();labThreeCleanup=null;labThreeRenderer=null;labThreeScene=null;
 activeExperimentState={mission,step:0,seconds:300,started:false,finished:false,roomCode:room.code,group:true,lastApplied:0,waiting:true,hostId:room.hostId||activeRacePlayerId};
 const host=$("#experimentSimulationHost");if(!host)return;
 host.innerHTML='<div class="experiment-simulation-backdrop experiment-game-backdrop lab-waiting-backdrop"><section class="experiment-simulation-window experiment-game-window lab-waiting-window" role="dialog" aria-modal="true"><header class="experiment-simulation-header"><div class="lab-room-brand"><span class="lab-room-brand-icon">✦</span><div><span class="eyebrow">ELEMENTS · BİLİM MERKEZİ</span><h2>'+mission.title+'</h2></div></div><div class="lab-game-header-right"><span class="lab-room-code">ODA '+room.code+'</span><button class="experiment-close" id="closeExperimentWaiting" aria-label="Odadan çık">×</button></div></header><div class="lab-waiting-layout"><div class="experiment-game-viewport lab-waiting-viewport"><div id="lab3dLoading" class="lab3d-loading">Bilim merkezi hazırlanıyor…</div><div id="lab3dCanvas" class="lab3d-canvas"></div><div class="lab-waiting-scene-caption"><span class="lab-scene-live-dot"></span> ORTAK DENEY ALANI <span>•</span> ARKADAŞLARINI BEKLE</div></div><aside class="lab-waiting-sidebar"><div class="lab-welcome-card"><span class="lab-welcome-orbit">⚛</span><div class="eyebrow">EKİBİNİ TOPLA</div><h3>Bilim merkezine hoş geldin!</h3><p>Arkadaşlarını davet et, laboratuvara birlikte geçin ve deneyi tamamlayın.</p><div class="lab-mission-chip"><span>'+mission.icon+'</span><div><small>BUGÜNÜN DENEYİ</small><strong>'+mission.title+'</strong></div></div></div><div class="lab-team-heading"><div><span class="eyebrow">TAKIMIN</span><h3>Deney ekibi</h3></div><span class="lab-team-count" id="labWaitingCount">1 kişi</span></div><button class="btn lab-open-friends" id="labOpenFriends"><span>＋</span> Arkadaşlarını davet et</button><div id="labWaitingParticipants" class="lab-waiting-participants"></div><div class="lab-waiting-spacer"></div><div class="lab-waiting-bottom"><div class="lab-waiting-tip"><span>💡</span><span>Herkes hazır olduğunda laboratuvar kapısını aç.</span></div><button class="btn lab-start-experiment" id="labStartExperiment">LABORATUVARA GEÇ <span>→</span></button><small id="labWaitingStatus">Arkadaşların bekleniyor…</small></div></aside></div></section></div>';
 $("#closeExperimentWaiting").onclick=closeExperimentMission;$("#labOpenFriends").onclick=()=>showLabWaitingFriendPicker_2027(room.code);
 const isHost=String(room.hostId||activeRacePlayerId)===String(activeRacePlayerId);$("#labStartExperiment").hidden=!isHost;$("#labStartExperiment").onclick=startLabExperimentNow_2027;
 renderLabWaitingParticipants_2027(room);ensureThreeWaitingRoom_2027().catch(()=>{const l=$("#lab3dLoading");if(l)l.textContent="3D bekleme odası yüklenemedi. Sayfayı yenileyip tekrar dene.";});
 labPollTimer=setInterval(syncLabRoom,250);syncLabRoom();
}
function renderLabWaitingParticipants_2027(room){
 const list=$("#labWaitingParticipants");if(!list)return;
 const participants=room.participants||[],count=$("#labWaitingCount");if(count)count.textContent=participants.length+" kişi";
 list.innerHTML=participants.map(p=>'<div class="lab-waiting-player"><span class="lab-waiting-player-avatar">⚗</span><strong>'+escapeHTML(p.name)+'</strong><small>'+(String(p.id)===String(room.hostId||"")?"Oda sahibi":"Katılımcı")+'</small></div>').join("")||'<small>Henüz katılımcı yok.</small>';
}
function showLabWaitingFriendPicker_2027(roomCode){
 document.querySelector(".lab-waiting-friends-layer")?.remove();
 const layer=document.createElement("div");layer.className="lab-waiting-friends-layer";
 layer.innerHTML='<section class="lab-waiting-friends-card" role="dialog" aria-modal="true"><button type="button" class="race-invite-picker-close" aria-label="Kapat">×</button><h3>Arkadaşlarını davet et</h3><p>Deney odasına katılmasını istediğin arkadaşının yanındaki + işaretine bas.</p><div id="labWaitingFriendRows">Arkadaşlar yükleniyor…</div></section>';
 document.body.appendChild(layer);
 const close=()=>layer.remove();layer.querySelector(".race-invite-picker-close").onclick=close;layer.addEventListener("click",e=>{if(e.target===layer)close();});
 (async()=>{try{
  await registerLabProfile();const data=await labRequest("/api/lab/friends/"+encodeURIComponent(activeRacePlayerId));const rows=layer.querySelector("#labWaitingFriendRows");
  rows.innerHTML=data.friends.length?data.friends.map(f=>'<div class="race-invite-friend-row"><span><strong>'+escapeHTML(f.name)+'</strong><small>'+(f.online?"Çevrimiçi":"Çevrimdışı")+'</small></span><button type="button" class="race-invite-plus" data-lab-invite="'+escapeHTML(f.id)+'" aria-label="Davet et">＋</button></div>').join(""):'<p>Henüz arkadaşın yok. Profil bölümünden arkadaş ekleyebilirsin.</p>';
  rows.querySelectorAll("[data-lab-invite]").forEach(b=>b.onclick=async()=>{b.disabled=true;try{await labRequest("/api/lab/rooms/"+encodeURIComponent(roomCode)+"/invite",{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId,friendId:b.dataset.labInvite})});b.textContent="✓";b.classList.add("sent");}catch(e){b.disabled=false;alert(e.message);}});
 }catch(e){const rows=layer.querySelector("#labWaitingFriendRows");if(rows)rows.textContent=e.message;}})();
}
async function startLabExperimentNow_2027(){
 const s=activeExperimentState;if(!s?.roomCode)return;
 const b=$("#labStartExperiment");if(b)b.disabled=true;
 try{await labRequest("/api/lab/rooms/"+encodeURIComponent(s.roomCode)+"/start",{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId})});}
 catch(e){if(b)b.disabled=false;alert(e.message);}
}
function ensureThreeWaitingRoom_2027(){
 return new Promise((resolve,reject)=>{
  const boot=()=>{try{buildThreeWaitingRoom_2027();resolve();}catch(e){reject(e);}};
  if(window.THREE){boot();return;}
  const existing=document.querySelector('script[data-three-lab]');
  if(existing){existing.addEventListener("load",boot,{once:true});existing.addEventListener("error",reject,{once:true});return;}
  const script=document.createElement("script");script.src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";script.dataset.threeLab="1";script.onload=boot;script.onerror=reject;document.head.appendChild(script);
 });
}
function createLabAvatarModel_2027(THREE,person){
 const group=new THREE.Group();
 const material=(color,roughness=.78,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
 const coat=material(0xe9eeeb,.88),coatShadow=material(0xcbd6d4,.9),shirt=material(0x24566a,.8),skin=material(0xc98f6d,.88),hair=material(0x252b30,.95),trousers=material(0x273746,.9),shoes=material(0x111a20,.75),gloves=material(0xe4ece9,.82),glass=material(0x73c8dc,.2,.35),metal=material(0x82969b,.35,.7);
 const add=(parent,geometry,mat,x,y,z,sx=1,sy=1,sz=1)=>{const mesh=new THREE.Mesh(geometry,mat);mesh.position.set(x,y,z);mesh.scale.set(sx,sy,sz);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;};
 add(group,new THREE.CylinderGeometry(.34,.29,.82,20,1),coat,0,1.23,0);
 add(group,new THREE.BoxGeometry(.28,.7,.035),shirt,0,1.23,.18);
 add(group,new THREE.BoxGeometry(.16,.58,.045),coatShadow,-.105,1.27,.19,1,.95,1);
 add(group,new THREE.BoxGeometry(.16,.58,.045),coatShadow,.105,1.27,.19,1,.95,1);
 for(const side of [-1,1]){
  const lapel=add(group,new THREE.BoxGeometry(.13,.43,.055),coat,side*.105,1.43,.215);lapel.rotation.z=side*.2;
  add(group,new THREE.BoxGeometry(.15,.13,.035),coatShadow,side*.205,1.06,.185);
  add(group,new THREE.BoxGeometry(.13,.025,.045),coat,side*.205,1.13,.21);
 }
 for(let y=1.02;y<1.51;y+=.14)add(group,new THREE.SphereGeometry(.018,8,8),metal,0,y,.224);
 const headPivot=new THREE.Group();headPivot.position.set(0,1.68,0);group.add(headPivot);
 add(group,new THREE.CylinderGeometry(.075,.09,.17,12),skin,0,-.06,0);
 add(headPivot,new THREE.SphereGeometry(.225,24,20),skin,0,.17,0,.91,1.08,.88);
 add(headPivot,new THREE.SphereGeometry(.235,24,14,0,Math.PI*2,0,Math.PI*.53),hair,0,.28,-.018,1,.82,1);
 add(headPivot,new THREE.SphereGeometry(.065,12,10),skin,-.215,.15,0);
 add(headPivot,new THREE.SphereGeometry(.065,12,10),skin,.215,.15,0);
 add(headPivot,new THREE.SphereGeometry(.035,10,8),skin,0,.13,.197,.8,1,1);
 for(const side of [-1,1]){
  add(headPivot,new THREE.SphereGeometry(.025,10,8),material(0x20272b,.5),side*.083,.205,.18);
  add(headPivot,new THREE.BoxGeometry(.105,.025,.035),hair,side*.083,.25,.176);
 }
 add(headPivot,new THREE.BoxGeometry(.19,.105,.045),glass,-.083,.205,.205);
 add(headPivot,new THREE.BoxGeometry(.19,.105,.045),glass,.083,.205,.205);
 add(headPivot,new THREE.BoxGeometry(.045,.025,.05),metal,0,.21,.21);
 add(headPivot,new THREE.BoxGeometry(.045,.035,.035),metal,-.23,.205,.13);
 add(headPivot,new THREE.BoxGeometry(.045,.035,.035),metal,.23,.205,.13);
 const arms=[],legs=[];
 for(const side of [-1,1]){
  const arm=new THREE.Group();arm.position.set(side*.37,1.52,0);group.add(arm);
  add(arm,new THREE.SphereGeometry(.125,16,12),coat,0,-.08,0,1,1.2,1);
  add(arm,new THREE.CylinderGeometry(.105,.09,.43,14),coat,0,-.31,0);
  add(arm,new THREE.CylinderGeometry(.092,.092,.075,12),coatShadow,0,-.54,0);
  add(arm,new THREE.SphereGeometry(.09,14,12),gloves,0,-.63,.015);arms.push(arm);
  const leg=new THREE.Group();leg.position.set(side*.145,.79,0);group.add(leg);
  add(leg,new THREE.CylinderGeometry(.125,.105,.62,14),trousers,0,-.31,0);
  add(leg,new THREE.BoxGeometry(.24,.13,.38),shoes,0,-.66,.055);
  add(leg,new THREE.BoxGeometry(.22,.025,.18),material(0x39464d,.7),0,-.59,.17);legs.push(leg);
 }
 add(group,new THREE.BoxGeometry(.15,.12,.025),material(0x2b7282,.5,.2),.22,1.48,.19);
 add(group,new THREE.CylinderGeometry(.012,.012,.17,8),material(0x2e4654,.4,.2),.27,1.36,.22);
 const headPhase=String(person.id||person.name||"").split("").reduce((n,ch)=>(n*31+ch.charCodeAt(0))%628,0);
 group.scale.setScalar(1.65);group.userData={arms,legs,headPivot,targetX:Number(person.x)||0,targetZ:Number(person.z)||0,targetYaw:(Number(person.yaw)||0)+Math.PI,walkPhase:0,headPhase,walking:false,lastFrameAt:performance.now()};
 group.position.set(Number(person.x)||0,0,Number(person.z)||0);group.rotation.y=Number(person.yaw)||0;return group;
}
function syncLabAvatarModels_2027(THREE,scene,people){
 const models=scene.userData.remoteLabPlayers||(scene.userData.remoteLabPlayers=new Map()),active=new Set(),now=performance.now();
 (people||[]).forEach((p,index)=>{
  if(String(p.id)===String(activeRacePlayerId))return;
  const id=String(p.id);active.add(id);let model=models.get(id);
  if(!model){model=createLabAvatarModel_2027(THREE,p);models.set(id,model);scene.add(model);}
  const x=Number.isFinite(Number(p.x))?Number(p.x):((index%3)-1)*1.5,z=Number.isFinite(Number(p.z))?Number(p.z):(-1-Math.floor(index/3)*1.5),u=model.userData;
  u.targetX=x;u.targetZ=z;u.targetYaw=(Number(p.yaw)||0)+Math.PI;
 });
 for(const [id,model] of models){if(!active.has(id)){scene.remove(model);model.traverse(o=>{o.geometry?.dispose?.();if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose();}});models.delete(id);}}
 for(const model of models.values()){
  const u=model.userData,dt=Math.min(.06,Math.max(.001,(now-(u.lastFrameAt||now))/1000));u.lastFrameAt=now;
  const alpha=1-Math.exp(-dt*12),dx=u.targetX-model.position.x,dz=u.targetZ-model.position.z;
  model.position.x+=dx*alpha;model.position.z+=dz*alpha;
  let angle=((u.targetYaw-model.rotation.y+Math.PI*3)%(Math.PI*2))-Math.PI;model.rotation.y+=angle*alpha;
  u.walking=Math.hypot(dx,dz)>.018;if(u.walking)u.walkPhase+=dt*9;
  const phase=u.walkPhase;
  u.legs[0].rotation.x=u.walking?Math.sin(phase)*.48:0;u.legs[1].rotation.x=u.walking?-Math.sin(phase)*.48:0;
  u.arms[0].rotation.x=u.walking?-Math.sin(phase)*.38:0;u.arms[1].rotation.x=u.walking?Math.sin(phase)*.38:0;
  u.headPivot.rotation.y=Math.sin(now*.00055+u.headPhase)*.075;u.headPivot.rotation.x=Math.sin(now*.0008+u.headPhase)*.025;
  model.position.y=u.walking?Math.abs(Math.sin(phase*2))*.025:0;
 }
}
function leaveLabRoom_2027(){
 const st=activeExperimentState;if(!st?.roomCode)return;
 const url=API_BASE+"/api/lab/rooms/"+encodeURIComponent(st.roomCode)+"/leave";
 const payload=JSON.stringify({playerId:activeRacePlayerId});
 try{if(navigator.sendBeacon){navigator.sendBeacon(url,new Blob([payload],{type:"application/json"}));return;}}catch(e){}
 fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:payload,keepalive:true}).catch(()=>{});
}
window.addEventListener("pagehide",leaveLabRoom_2027);
function sendLabPosition_2027(player,yaw){
 const st=activeExperimentState;if(!st?.roomCode||!player)return;
 const now=Date.now();if(now-(st.lastPositionSentAt||0)<100)return;st.lastPositionSentAt=now;
 labRequest("/api/lab/rooms/"+encodeURIComponent(st.roomCode)+"/position",{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId,x:player.position.x,z:player.position.z,yaw})}).catch(()=>{});
}
function addLabInventory_2027(viewport){
 const inventory=document.createElement("div");inventory.className="lab-player-inventory";
 inventory.setAttribute("aria-label","Hızlı envanter");
 inventory.innerHTML='<div class="lab-hotbar" role="toolbar" aria-label="Hızlı envanter">'+Array.from({length:9},(_,i)=>'<button type="button" class="lab-hotbar-slot" data-slot="'+i+'" aria-label="'+(i+1)+'. envanter yuvası"><span class="lab-hotbar-icon"></span><small class="lab-hotbar-count"></small><i>'+(i+1)+'</i></button>').join("")+'</div>';
 viewport.appendChild(inventory);
 const slots=Array.from(inventory.querySelectorAll(".lab-hotbar-slot")),items=Array(9).fill(null);let selected=0;
 const render=()=>slots.forEach((slot,i)=>{const item=items[i];slot.classList.toggle("selected",i===selected);slot.querySelector(".lab-hotbar-icon").textContent=item?.icon||"";slot.querySelector(".lab-hotbar-count").textContent=item&&item.count>1?String(item.count):"";slot.title=item?item.name:"Boş yuva";slot.setAttribute("aria-label",item?item.name+" "+item.count+" adet":(i+1)+". boş yuva");});
 const select=index=>{selected=(index+9)%9;render();};
 const cycle=direction=>select(selected+(direction>=0?1:-1));
 const addItem=item=>{if(!item?.id)return false;let slot=items.findIndex(x=>x&&x.id===item.id);if(slot>=0)items[slot].count+=1;else{slot=items.findIndex(x=>!x);if(slot<0)return false;items[slot]={...item,count:1};}select(slot);return true;};
 slots.forEach((slot,i)=>slot.addEventListener("click",()=>select(i)));
 const onWheel=e=>{e.preventDefault();cycle(e.deltaY);};
 viewport.addEventListener("wheel",onWheel,{passive:false});
 inventory.addItem=addItem;inventory.cycle=cycle;inventory.selectSlot=select;inventory.getItems=()=>items.map(x=>x?{...x}:null);
 inventory.dispose=()=>viewport.removeEventListener("wheel",onWheel);
 render();return inventory;
}
function addLabMobileControls_2027(viewport,keys,onInteract,onLook,onDrop,onUse){
 const panel=document.createElement("div");panel.className="lab-mobile-controls";
 panel.innerHTML='<div class="lab-mobile-look-pad" aria-label="Kamerayı çevirmek için sağ tarafta sürükle"></div><div class="lab-mobile-joystick" role="application" aria-label="Hareket konsolu"><div class="lab-mobile-joystick-ring"><div class="lab-mobile-joystick-knob"></div></div></div><button class="lab-mobile-interact" type="button" aria-label="Yakındaki malzemeyi al" hidden>✋</button><button class="lab-mobile-step" type="button" hidden>⚗️ İşlemi yap</button><div class="lab-mobile-held" hidden><span class="lab-mobile-held-icon"></span><span class="lab-mobile-held-name"></span><button type="button" class="lab-mobile-use">Kullan</button><button type="button" class="lab-mobile-drop">Bırak</button></div>';
 viewport.appendChild(panel);const base=panel.querySelector(".lab-mobile-joystick-ring"),knob=panel.querySelector(".lab-mobile-joystick-knob"),interact=panel.querySelector(".lab-mobile-interact"),lookPad=panel.querySelector(".lab-mobile-look-pad"),held=panel.querySelector(".lab-mobile-held"),stepButton=panel.querySelector(".lab-mobile-step");let movePointer=null,lookPointer=null,lastX=0,lastY=0,nearby=null,carried=null;
 const resetMove=()=>{movePointer=null;knob.style.transform="translate(-50%,-50%)";keys._mobileX=0;keys._mobileY=0;["KeyW","KeyA","KeyS","KeyD"].forEach(code=>keys[code]=false);};
 const move=e=>{if(movePointer!==e.pointerId)return;e.preventDefault();const r=base.getBoundingClientRect(),portrait=window.matchMedia("(max-width:900px) and (orientation:portrait)").matches,screenDx=e.clientX-(r.left+r.width/2),screenDy=e.clientY-(r.top+r.height/2),dx=portrait?screenDy:screenDx,dy=portrait?-screenDx:screenDy,max=Math.min(r.width,r.height)*.39,len=Math.hypot(dx,dy),scale=len>max?max/len:1,x=dx*scale,y=dy*scale;knob.style.transform="translate(calc(-50% + "+x+"px),calc(-50% + "+y+"px))";const nx=x/max,ny=y/max,t=.13;keys._mobileX=nx;keys._mobileY=ny;keys.KeyW=ny< -t;keys.KeyS=ny>t;keys.KeyA=nx< -t;keys.KeyD=nx>t;};
 base.addEventListener("pointerdown",e=>{e.preventDefault();movePointer=e.pointerId;base.setPointerCapture?.(e.pointerId);move(e);});base.addEventListener("pointermove",move);base.addEventListener("pointerup",resetMove);base.addEventListener("pointercancel",resetMove);base.addEventListener("lostpointercapture",resetMove);
 lookPad.addEventListener("pointerdown",e=>{if(e.pointerType!=="touch"&&e.pointerType!=="pen")return;e.preventDefault();lookPointer=e.pointerId;lastX=e.clientX;lastY=e.clientY;lookPad.setPointerCapture?.(e.pointerId);});
 lookPad.addEventListener("pointermove",e=>{if(lookPointer!==e.pointerId)return;e.preventDefault();const dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;const rotatedMobile=window.matchMedia("(max-width:900px) and (orientation:portrait)").matches;onLook?.(rotatedMobile?dy:dx,rotatedMobile?-dx:dy);});
 const stop=e=>{if(lookPointer===e.pointerId)lookPointer=null;};lookPad.addEventListener("pointerup",stop);lookPad.addEventListener("pointercancel",stop);lookPad.addEventListener("lostpointercapture",stop);
 interact.addEventListener("pointerdown",e=>{e.preventDefault();if(nearby&&!carried)onInteract?.();});panel.querySelector(".lab-mobile-drop").addEventListener("pointerdown",e=>{e.preventDefault();if(carried)onDrop?.(carried);});panel.querySelector(".lab-mobile-use").addEventListener("pointerdown",e=>{e.preventDefault();if(carried)onUse?.();});stepButton.addEventListener("pointerdown",e=>{e.preventDefault();onUse?.();});
 panel.setNearby=item=>{if(nearby===item)return;nearby=item;interact.hidden=!item||!!carried;};panel.setAtBench=value=>{stepButton.hidden=!value;};panel.setHeld=item=>{carried=item||null;held.hidden=!carried;interact.hidden=!nearby||!!carried;panel.querySelector(".lab-mobile-held-icon").textContent=carried?.icon||"";panel.querySelector(".lab-mobile-held-name").textContent=carried?.name||"";};panel.remove=()=>panel.parentNode?.removeChild(panel);return panel;
}
function buildThreeWaitingRoom_2027(){
 const THREE=window.THREE,container=$("#lab3dCanvas");if(!container)throw new Error("3D alan bulunamadı");
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x182b42);scene.fog=new THREE.Fog(0x182b42,17,39);
 const camera=new THREE.PerspectiveCamera(72,container.clientWidth/container.clientHeight,.1,100);
 const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(container.clientWidth,container.clientHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;container.appendChild(renderer.domElement);
 const mat=(color,roughness=.72,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
 const add=(geometry,material,x,y,z,parent=scene)=>{const o=new THREE.Mesh(geometry,material);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;};
 const box=(x,y,z,w,h,d,color,rough=.72,metal=0)=>add(new THREE.BoxGeometry(w,h,d),mat(color,rough,metal),x,y,z);
 box(0,-.16,0,24,.32,20,0x344a61,.58,.18);box(0,.012,0,21,.025,17,0x526b7c,.52,.15);
 for(let x=-9;x<=9;x+=3)box(x,.03,0,.025,.012,16,0x89a6b7,.45,.25);
 for(let z=-7;z<=7;z+=3)box(0,.031,z,20,.012,.025,0x89a6b7,.45,.25);
 box(0,5,-10,24,10,.35,0x344b62);box(-12,5,0,.35,10,20,0x293f55);box(12,5,0,.35,10,20,0x293f55);box(0,10,0,24,.3,20,0x24384d);
 for(const x of [-10.8,-6,0,6,10.8]){box(x,4.8,-9.78,.12,9.2,.12,0x65c6d7,.35,.55);box(x,4.8,9.78,.12,9.2,.12,0xb77cf0,.35,.5);}
 box(0,9.15,-9.72,21,.12,.1,0x54d9d0,.28,.6);box(0,9.15,9.72,21,.12,.1,0xc18af5,.28,.5);
 for(const x of [-8,-4,0,4,8]){const pane=box(x,5.3,-9.79,3.3,3.2,.06,0x6bb9d4,.18,.35);pane.material.transparent=true;pane.material.opacity=.38;box(x,3.68,-9.7,3.4,.08,.12,0x9de4ef,.3,.5);box(x,6.92,-9.7,3.4,.08,.12,0x9de4ef,.3,.5);}
 const colors=[0x36c8b4,0x52a9ed,0xb17cf0,0xf2b75d,0xe77e9d,0x7bd7a6];
 for(let i=0;i<12;i++){const x=-8.25+(i%6)*3.3,z=9.77,y=3.5+Math.floor(i/6)*2.25,col=colors[i%colors.length];const tile=box(x,y,z,2.45,1.55,.08,col,.38,.25);tile.material.emissive=new THREE.Color(col);tile.material.emissiveIntensity=.13;box(x,y-.52,z-.055,.85,.045,.035,0xe9f5ff,.45,.1);box(x,y+.48,z-.055,.45,.045,.035,0xffffff,.45,.1);}
 for(const x of [-7,-2.3,2.3,7]){const panel=box(x,9.78,0,2.8,.08,5.4,0xd8f5ff,.25,.25);panel.material.emissive=new THREE.Color(0x7ac8f0);panel.material.emissiveIntensity=.28;const p=new THREE.PointLight(0x9edcff,1.25,11);p.position.set(x,8.9,0);scene.add(p);}
 scene.add(new THREE.HemisphereLight(0xcceaff,0x26384c,1.25));const key=new THREE.DirectionalLight(0xffe4c2,1.65);key.position.set(-5,9,7);key.castShadow=true;scene.add(key);const rim=new THREE.PointLight(0x9b72ff,1.5,18);rim.position.set(0,5,7);scene.add(rim);
 const tableMat=mat(0xc4d9df,.35,.45);
 for(const z of [-4.8,4.8])for(const x of [-7,7]){box(x,.55,z,3.1,.55,1.15,0x24465e,.55,.15);box(x,1.05,z-.12,3.1,.42,.95,0x36758a,.5,.12);box(x,.93,z+.47,3.1,.12,.12,0x55c9c0,.3,.45);add(new THREE.CylinderGeometry(.65,.72,.12,32),tableMat,x,.72,z+(z<0?1.25:-1.25));add(new THREE.CylinderGeometry(.09,.13,.68,16),mat(0x819aa9,.35,.65),x,.35,z+(z<0?1.25:-1.25));}
 for(const [x,z] of [[-10,-6],[10,-6],[-10,6],[10,6]]){add(new THREE.CylinderGeometry(.34,.4,.55,18),mat(0x9b7655,.85),x,.28,z);for(let i=0;i<7;i++){const leaf=add(new THREE.ConeGeometry(.18,1.25,8),mat(i%2?0x3e9b75:0x55b987,.8),x+Math.sin(i*1.3)*.28,.95,z+Math.cos(i*1.3)*.28);leaf.rotation.z=Math.sin(i)*.35;leaf.rotation.x=Math.cos(i)*.3;}}
 box(0,2.25,-9.55,4.5,4.5,.42,0x9dbbc9,.35,.35);const door=new THREE.Group();add(new THREE.BoxGeometry(3.8,4.05,.18),mat(0x174a68,.35,.45),1.9,2.02,0,door);door.position.set(-1.9,0,-9.25);scene.add(door);
 const glow=box(0,2.25,-9.24,3.95,4.1,.06,0x2bb9ca,.25,.45);glow.material.emissive=new THREE.Color(0x087f9b);glow.material.emissiveIntensity=.35;
 for(let i=0;i<5;i++){const orb=add(new THREE.SphereGeometry(.1,16,12),mat(colors[i],.25,.25),-7+i*3.5,8.35,-9.4);orb.material.emissive=orb.material.color;orb.material.emissiveIntensity=.5;}
 const player=new THREE.Group(),coat=mat(0x2c79a5),skin=mat(0xe0b18b),dark=mat(0x263744);
 const torso=new THREE.Mesh(new THREE.BoxGeometry(.55,.82,.32),coat);torso.position.y=1.15;player.add(torso);const head=new THREE.Mesh(new THREE.SphereGeometry(.23,18,14),skin);head.position.y=1.78;player.add(head);const hair=new THREE.Mesh(new THREE.SphereGeometry(.235,18,10,0,Math.PI*2,0,Math.PI*.55),dark);hair.position.y=1.88;player.add(hair);
 const arms=[];for(const x of [-.39,.39]){const a=new THREE.Mesh(new THREE.BoxGeometry(.16,.68,.17),coat);a.position.set(x,1.18,0);player.add(a);arms.push(a);}const legs=[];for(const x of [-.15,.15]){const l=new THREE.Mesh(new THREE.BoxGeometry(.2,.72,.22),dark);l.position.set(x,.39,0);player.add(l);legs.push(l);}
 player.position.set(0,0,2.8);player.visible=false;scene.add(player);
 // Solid obstacles: counters and cabinets block movement, but wall clearance stays generous.
 const blockers=[[-6.45,-.75,-4.95,-3.05],[-6.45,-.75,.05,1.95],[1.15,6.45,-4.95,-3.05],[1.2,6.4,.05,1.95],[-2.95,2.95,-.92,1.42],[-11.25,-10.05,-5.35,-2.65],[-11.25,-10.05,-1.25,1.25],[-11.25,-10.05,2.75,5.25],[10.05,11.25,-5.35,-2.65],[10.05,11.25,-1.25,1.25],[10.05,11.25,2.75,5.25],[-10.45,-6.55,-2.48,.08]];
 function blockedAt(x,z){const radius=.34;if(x-radius< -11.78||x+radius>11.78||z-radius< -7.78||z+radius>7.78)return true;return blockers.some(([minX,maxX,minZ,maxZ])=>x+radius>minX&&x-radius<maxX&&z+radius>minZ&&z-radius<maxZ);}
 function moveWithCollision(dx,dz){const nx=player.position.x+dx,nz=player.position.z+dz;if(!blockedAt(nx,player.position.z))player.position.x=nx;if(!blockedAt(player.position.x,nz))player.position.z=nz;}
 const keys={};let yaw=0,pitch=-0.14,locked=false,frame=0;const mobileControls=addLabMobileControls_2027(container,keys,null,(dx,dy)=>{yaw-=dx*.007;pitch=Math.max(-1.1,Math.min(1.1,pitch-dy*.007));});
 const onKey=e=>{keys[e.code]=true;if(["KeyW","KeyA","KeyS","KeyD","Space"].includes(e.code))e.preventDefault();},offKey=e=>{keys[e.code]=false;},onMouse=e=>{if(!locked)return;yaw-=e.movementX*.0022;pitch=Math.max(-1.1,Math.min(1.1,pitch-e.movementY*.0022));},onLock=()=>{locked=document.pointerLockElement===renderer.domElement;},onClick=()=>renderer.domElement.requestPointerLock?.();
 renderer.domElement.addEventListener("click",onClick);document.addEventListener("pointerlockchange",onLock);document.addEventListener("mousemove",onMouse);document.addEventListener("keydown",onKey);document.addEventListener("keyup",offKey);
 function animate(){if(!renderer.domElement.isConnected)return;const st=activeExperimentState;if(!st)return;frame=requestAnimationFrame(animate);const forward=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw)),right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));const axisX=keys._mobileX??((keys.KeyD?1:0)-(keys.KeyA?1:0)),axisY=keys._mobileY??((keys.KeyS?1:0)-(keys.KeyW?1:0));let moveX=axisX,moveY=-axisY,len=Math.hypot(moveX,moveY);if(len>1){moveX/=len;moveY/=len;}const moving=len>.08;if(moving){player.position.addScaledVector(right,moveX*.075);player.position.addScaledVector(forward,moveY*.075);}player.position.x=Math.max(-9,Math.min(9,player.position.x));player.position.z=Math.max(-7,Math.min(7,player.position.z));player.rotation.y=yaw;syncLabAvatarModels_2027(THREE,scene,st.participants||[]);sendLabPosition_2027(player,yaw);const walk=Math.sin(frame*.22)*.35;if(moving){legs[0].rotation.x=walk;legs[1].rotation.x=-walk;arms[0].rotation.x=-walk;arms[1].rotation.x=walk;}else{legs.forEach(x=>x.rotation.x=0);arms.forEach(x=>x.rotation.x=0);}if(st.doorOpening){door.rotation.y=Math.min(Math.PI/2,(Date.now()-st.doorOpeningAt)/850*Math.PI/2);if(door.rotation.y>=Math.PI/2&&!st.doorTransitioned){st.doorTransitioned=true;setTimeout(()=>{if(activeExperimentState===st){if(labThreeCleanup)labThreeCleanup();labThreeCleanup=null;labThreeRenderer=null;labThreeScene=null;openExperimentRoom({code:st.roomCode,missionId:st.mission.id,step:0,participants:st.participants||[]},true);}},550);}}camera.position.set(player.position.x,1.62,player.position.z);const look=new THREE.Vector3(-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch));camera.lookAt(camera.position.clone().add(look));renderer.render(scene,camera);}
 const resize=()=>{if(!container.isConnected)return;camera.aspect=container.clientWidth/container.clientHeight;camera.updateProjectionMatrix();renderer.setSize(container.clientWidth,container.clientHeight);};window.addEventListener("resize",resize);labThreeRenderer=renderer;labThreeScene=scene;labThreeCamera=camera;const loading=$("#lab3dLoading");if(loading)loading.remove();
 labThreeCleanup=()=>{cancelAnimationFrame(frame);document.exitPointerLock?.();renderer.domElement.removeEventListener("click",onClick);mobileControls.remove();document.removeEventListener("pointerlockchange",onLock);document.removeEventListener("mousemove",onMouse);document.removeEventListener("keydown",onKey);document.removeEventListener("keyup",offKey);window.removeEventListener("resize",resize);renderer.dispose();scene.traverse(o=>{o.geometry?.dispose?.();if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose();}});};animate();
}
function openExperimentRoom(room,joined){
 const mission=experimentMissions.find(m=>m.id===room.missionId);if(!mission)return;
 clearInterval(activeExperimentTimer);clearInterval(labPollTimer);
 activeExperimentState={mission,step:room.step||0,seconds:300,started:true,finished:false,roomCode:room.code,group:room.participants.length>1||joined,lastApplied:0};
 const host=$("#experimentSimulationHost");if(!host)return;
 const notes=mission.steps.map(x=>"<li>"+x+"</li>").join("");
 const tools=mission.tools.map((t,i)=>'<button class="experiment-tool" type="button" data-tool="'+t[0]+'" aria-label="'+t[1]+'"><span>'+(["🧪","🧴","🧬","⚗️","💧","✨"][i]||"⚗️")+'</span><small>'+t[1]+'</small></button>').join("");
 const steps=mission.steps.map((x,i)=>'<div class="experiment-step '+(i===0?"current":"")+'" data-step="'+i+'"><span>'+(i+1)+'</span>'+x+'</div>').join("");
 host.innerHTML='<div class="experiment-simulation-backdrop experiment-game-backdrop"><section class="experiment-simulation-window experiment-game-window" role="dialog" aria-modal="true"><header class="experiment-simulation-header"><div><span class="eyebrow quest-game-level-label">SCIENCE ADVENTURE · BÖLÜM '+(mission.id==="titration"?"01":"02")+'</span><h2>'+mission.title+'</h2></div><div class="lab-game-header-right"><span id="labRoomCode">ODA '+room.code+'</span><span class="experiment-clock" id="experimentClock">05:00</span><button class="experiment-close" id="closeExperiment">×</button></div></header><div class="experiment-game-layout"><div class="experiment-game-viewport"><div id="lab3dLoading" class="lab3d-loading">3D laboratuvar hazırlanıyor…</div><div id="lab3dCanvas" class="lab3d-canvas"></div><div class="lab3d-crosshair" aria-hidden="true"></div><div class="lab-game-controls-hint"><span><kbd>W A S D</kbd> Hareket</span><span><kbd>F</kbd> Malzeme al</span><span><kbd>E</kbd> Tezgâhta kullan</span><span><kbd>G</kbd> Bırak</span></div><div class="lab-game-objective" id="lab3dObjective">İLK HEDEF · Beheri bul ve çalışma tezgâhına getir.</div><div class="lab-interaction-prompt" id="labInteractionPrompt" hidden></div><div class="lab-held-prompt" id="labHeldPrompt" hidden></div></div><aside class="experiment-game-sidebar"><section class="experiment-note-game"><div class="eyebrow">🎯 GÖREV MERKEZİ</div><h3>'+mission.title+'</h3><p>'+mission.description+'</p><div class="lab-task-deadline">⏱ <strong>5 dakika</strong><span>Görevleri sırayla tamamla</span></div><ol>'+notes+'</ol></section><section class="experiment-inventory"><div class="eyebrow">🎒 OYUN ENVANTERİ</div><p class="lab-tool-hint">Malzemeye yaklaş: F ile al · Tezgâhta E ile kullan · G ile bırak.</p><div class="experiment-tool-grid">'+tools+'</div></section><section class="experiment-progress"><div class="lab-task-title"><div class="eyebrow">🏆 LEVEL İLERLEMESİ</div><span class="lab-task-counter" id="labTaskCounter">0 / '+mission.steps.length+'</span></div><div id="experimentStepList">'+steps+'</div><div class="experiment-action-feedback" id="experimentFeedback">WASD ile ilerle · F ile malzeme al · E ile tezgâhta kullan · G ile bırak.</div><div class="lab-players" id="labPlayers"></div></section></aside></div><div class="experiment-result-layer" id="experimentResult" hidden></div></section></div>';
 $("#closeExperiment").onclick=closeExperimentMission;
 document.querySelectorAll(".experiment-tool").forEach(b=>b.onclick=()=>{const action=window.elementsUseNextLabStep;if(typeof action==="function")action();else{const f=$("#experimentFeedback");if(f)f.textContent="Laboratuvar hazırlanıyor…";}});
 ensureThreeLab(mission).catch(e=>{console.error("3D laboratuvar başlatılamadı:",e);const l=$("#lab3dLoading");if(l)l.textContent="3D laboratuvar yüklenemedi: "+(e?.message||"Bilinmeyen hata");});
 activeExperimentTimer=setInterval(()=>{if(!activeExperimentState)return;const s=activeExperimentState;s.seconds=Math.max(0,s.seconds-1);const c=$("#experimentClock");if(c)c.textContent=String(Math.floor(s.seconds/60)).padStart(2,"0")+":"+String(s.seconds%60).padStart(2,"0");if(s.seconds<=0)finishExperimentMission(false);},1000);
 labPollTimer=setInterval(syncLabRoom,1000);syncLabRoom();
}
function closeExperimentMission(){window.elementsUseNextLabStep=null;leaveLabRoom_2027();clearInterval(activeExperimentTimer);clearInterval(labPollTimer);activeExperimentTimer=null;labPollTimer=null;if(labThreeCleanup)labThreeCleanup();labThreeCleanup=null;labThreeRenderer=null;labThreeScene=null;activeExperimentState=null;const h=$("#experimentSimulationHost");if(h)h.innerHTML="";}
function ensureThreeLab(mission){
 const loadScript=(src,attribute,isReady)=>new Promise((resolve,reject)=>{
  if(isReady())return resolve();
  let script=document.querySelector("script["+attribute+"]");
  if(script?.dataset.loaded==="true"&&!isReady()){script.remove();script=null;}
  if(!script){script=document.createElement("script");script.setAttribute(attribute,"1");script.src=src;}
  let settled=false,timer;
  const cleanup=()=>{clearTimeout(timer);script.removeEventListener("load",done);script.removeEventListener("error",fail);};
  const done=()=>{
   if(settled)return;settled=true;cleanup();script.dataset.loaded="true";
   if(isReady())resolve();else reject(new Error("Dosya yüklendi ancak beklenen Three.js bileşeni bulunamadı."));
  };
  const fail=()=>{if(settled)return;settled=true;cleanup();script.remove();reject(new Error("CDN bağlantısı başarısız: "+src));};
  script.addEventListener("load",done,{once:true});script.addEventListener("error",fail,{once:true});
  timer=setTimeout(()=>{if(!settled){settled=true;cleanup();script.remove();reject(new Error("CDN zaman aşımına uğradı: "+src));}},15000);
  if(!script.isConnected)document.head.appendChild(script);
 });
 const loadFirst=async(sources,attribute,isReady)=>{
  let lastError;
  for(let i=0;i<sources.length;i++){
   if(isReady())return;
   try{await loadScript(sources[i],attribute+(i?"-fallback-"+i:""),isReady);if(isReady())return;}
   catch(error){lastError=error;console.warn("3D kitaplığı alternatif kaynağa geçiliyor:",error.message);}
  }
  throw lastError||new Error("3D kitaplığı yüklenemedi.");
 };
 const loadThree=()=>loadFirst([
  "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",
  "https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js",
  "https://unpkg.com/three@0.128.0/build/three.min.js"
 ],"data-three-lab",()=>!!window.THREE&&String(window.THREE.REVISION)==="128");
 const loadGltf=()=>loadFirst([
  "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js",
  "https://unpkg.com/three@0.128.0/examples/js/loaders/GLTFLoader.js",
  "https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/js/loaders/GLTFLoader.js"
 ],"data-three-lab-loader",()=>typeof window.THREE?.GLTFLoader==="function");
 return loadThree().then(loadGltf).then(()=>{
  if(typeof window.THREE?.GLTFLoader!=="function")throw new Error("GLTFLoader kurucusu bulunamadı.");
  buildThreeLab(mission);
 }).catch(error=>{
  const loading=$("#lab3dLoading");if(loading)loading.textContent="3D laboratuvar yüklenemedi: "+(error?.message||"Bilinmeyen hata");
  console.error("3D laboratuvar yüklenemedi:",error);throw error;
 });
}
function buildThreeLab(mission){
 const THREE=window.THREE,container=$("#lab3dCanvas");if(!container)throw new Error("3D alan bulunamadı");
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x152b3c);scene.fog=new THREE.Fog(0x294858,34,78);
 const fallbackRoom=new THREE.Group();scene.add(fallbackRoom);
 const fallbackMat=(color,rough=.72,metal=0)=>new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal});
 const fallbackBox=(x,y,z,w,h,d,color,rough=.72,metal=0)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),fallbackMat(color,rough,metal));o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;fallbackRoom.add(o);return o;};
 fallbackBox(0,-.22,0,24,.42,17,0x304c5d,.58,.18);fallbackBox(0,4.7,-8.35,24,9.8,.3,0x29485b);fallbackBox(-11.85,4.7,0,.3,9.8,17,0x29485b);fallbackBox(11.85,4.7,0,.3,9.8,17,0x29485b);fallbackBox(0,9.55,0,24,.25,17,0x20394c);
 for(let x=-10;x<=10;x+=2)fallbackBox(x,.012,0,.018,.015,16,0x6d9ca0,.5,.2);for(let z=-7;z<=7;z+=2)fallbackBox(0,.013,z,22,.015,.018,0x6d9ca0,.5,.2);
 fallbackBox(0,.94,-.3,8.8,.22,2.35,0x8caeb4,.3,.35);for(const x of [-3.9,3.9])for(const z of [-1.15,.55])fallbackBox(x,.43,z,.18,.9,.18,0x526d7c,.4,.55);
 fallbackBox(6.4,1.65,-4.6,5.2,.16,1.35,0x78979d,.35,.3);for(const x of [4.1,5.5,6.9,8.3]){fallbackBox(x,2.25,-5.05,.055,1.1,.055,0x4f7180,.35,.5);fallbackBox(x,2.8,-5.05,1.05,.08,.7,0x9bb7b8,.32,.25);}
 const fallbackSign=fallbackBox(0,5.8,-8.13,5.4,1.1,.12,0x126b70,.3,.25);fallbackSign.material.emissive=new THREE.Color(0x073d48);fallbackSign.material.emissiveIntensity=.5;
 const camera=new THREE.PerspectiveCamera(74,container.clientWidth/container.clientHeight,.1,100);camera.position.set(0,3,10);
 const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(container.clientWidth,container.clientHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;container.appendChild(renderer.domElement);
 scene.add(new THREE.HemisphereLight(0xb9e8ed,0x354653,1.35));const light=new THREE.DirectionalLight(0xffe5c2,2.05);light.position.set(-5,10,7);light.castShadow=true;scene.add(light);const tealFill=new THREE.PointLight(0x39bcb0,1.15,24);tealFill.position.set(-7,5,3);scene.add(tealFill);const violetFill=new THREE.PointLight(0x8b79d8,.8,20);violetFill.position.set(7,4,-5);scene.add(violetFill);
 const mat=(color,rough=.75,metal=0)=>new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal});
 function box(x,y,z,w,h,d,color){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(color));o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o;}
 // Lab apparatus placed on central bench
 const glass=new THREE.MeshPhysicalMaterial({color:0xa8e4ee,transparent:true,opacity:.35,roughness:.08,metalness:0,side:THREE.DoubleSide});
 const beaker=new THREE.Mesh(new THREE.CylinderGeometry(.42,.34,.9,32,1,true),glass);beaker.position.set(-2.4,1.55,-2);scene.add(beaker);
 const beakerLiquid=new THREE.Mesh(new THREE.CylinderGeometry(.3,.29,.24,24),new THREE.MeshStandardMaterial({color:0x7fc5e8,transparent:true,opacity:.78,roughness:.2}));beakerLiquid.position.set(-2.4,1.23,-2);beakerLiquid.visible=false;scene.add(beakerLiquid);
 const flask=new THREE.Mesh(new THREE.SphereGeometry(.43,24,16),glass);flask.scale.y=1.1;flask.position.set(-.9,1.45,-2);scene.add(flask);
 const neck=new THREE.Mesh(new THREE.CylinderGeometry(.12,.16,.55,20),glass);neck.position.set(-.9,2,-2);scene.add(neck);
 const burette=box(.5,2.05,-2,.12,1.7,.12,0x9ed5e3);const buretteTap=box(.5,1.2,-2,.4,.08,.08,0xd2b26e);
 const bottle=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,.65,20),mat(0x5b9aab,.25));bottle.position.set(2,1.45,-2);scene.add(bottle);
 const chamber=box(3.8,1.55,-2,1.4,1.1,1.2,0x9ec6d0);
 const gasDots=[];
 for(let n=0;n<35;n++){const dot=new THREE.Mesh(new THREE.SphereGeometry(.055,8,8),mat(n%2?0x3f8ee8:0xc45ed5));dot.position.set(3.35+Math.random()*.9,1.2+Math.random()*.7,-2.45+Math.random()*.9);scene.add(dot);gasDots.push(dot);}
 // Deney etkileşimi için çeker ocak cam kapağı; oda geometrisi GLB modelinden gelir.
 // Removed the unused legacy hood-glass prop from the lab scene.
 // Labelled acid, base, indicator and gas reagent jars on the prep bench
 function makeReagentJar(x,y,z,color,label){
  const jar=new THREE.Mesh(new THREE.CylinderGeometry(.22,.24,.62,20),new THREE.MeshPhysicalMaterial({color:0xb9e5e8,transparent:true,opacity:.48,roughness:.1,side:THREE.DoubleSide}));jar.position.set(x,y,z);scene.add(jar);
  const liquid=new THREE.Mesh(new THREE.CylinderGeometry(.17,.18,.28,18),new THREE.MeshStandardMaterial({color,transparent:true,opacity:.88,roughness:.22}));liquid.position.set(x,y-.13,z);scene.add(liquid);
  const cap=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,.1,18),mat(0xd7b66b,.35,.2));cap.position.set(x,y+.36,z);scene.add(cap);
  const tagCanvas=document.createElement("canvas");tagCanvas.width=256;tagCanvas.height=96;const tc=tagCanvas.getContext("2d");tc.fillStyle="#f5f3e9";tc.fillRect(0,0,256,96);tc.fillStyle="#203b49";tc.font="bold 29px Arial";tc.textAlign="center";tc.fillText(label,128,59);
  const tag=new THREE.Mesh(new THREE.PlaneGeometry(.48,.19),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(tagCanvas),transparent:true}));tag.position.set(x,y,z+.245);scene.add(tag);return jar;
 }
 const baseJar=makeReagentJar(4.4,1.75,-4.55,0x4b9fe2,"BAZ"),indicatorJar=makeReagentJar(5.8,1.75,-4.55,0xe779ad,"İNDİKATÖR"),acidJar=makeReagentJar(7.2,1.75,-4.55,0xe6b84e,"ASİT"),gasAJar=makeReagentJar(8.6,1.75,-4.55,0x4d9fe8,"A GAZI"),gasBJar=makeReagentJar(9.9,1.75,-4.55,0xc46be0,"B GAZI");
 gasDots.forEach(dot=>dot.visible=false);
 scene.userData.labProps={beaker,beakerLiquid,flask,burette,buretteTap,bottle,chamber,gasDots,baseJar,indicatorJar,acidJar,gasAJar,gasBJar};
 // Third-person student avatar
 const player=new THREE.Group();
 const coat=mat(0x2c79a5),skin=mat(0xe0b18b),dark=mat(0x263744),shoe=mat(0x18232b);
 const torso=new THREE.Mesh(new THREE.BoxGeometry(.55,.82,.32),coat);torso.position.y=1.15;torso.castShadow=true;player.add(torso);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.23,18,14),skin);head.position.y=1.78;head.castShadow=true;player.add(head);
 const hair=new THREE.Mesh(new THREE.SphereGeometry(.235,18,10,0,Math.PI*2,0,Math.PI*.55),dark);hair.position.y=1.88;player.add(hair);
 const armL=new THREE.Mesh(new THREE.BoxGeometry(.16,.68,.17),coat);armL.position.set(-.39,1.18,0);armL.rotation.z=-.12;player.add(armL);
 const armR=armL.clone();armR.position.x=.39;armR.rotation.z=.12;player.add(armR);
 const legL=new THREE.Mesh(new THREE.BoxGeometry(.2,.72,.22),dark);legL.position.set(-.15,.39,0);player.add(legL);
 const legR=legL.clone();legR.position.x=.15;player.add(legR);
 const footL=new THREE.Mesh(new THREE.BoxGeometry(.22,.12,.36),shoe);footL.position.set(-.15,.08,-.06);player.add(footL);
 const footR=footL.clone();footR.position.x=.15;player.add(footR);
 player.position.set(0,0,6.2);player.visible=false;scene.add(player);
 // Collision map: only solid furniture is blocked; open aisles and wall edges remain walkable.
 let labObstacles=[];
 let labBounds={minX:-11.35,maxX:11.35,minZ:-7.45,maxZ:7.45};
 function labBlockedAt(x,z){
  const r=.30;
  if(x-r<labBounds.minX||x+r>labBounds.maxX||z-r<labBounds.minZ||z+r>labBounds.maxZ)return true;
  return labObstacles.some(([left,right,back,front])=>x+r>left&&x-r<right&&z+r>back&&z-r<front);
 }
 function moveLabPlayer(dx,dz){
  const nextX=player.position.x+dx,nextZ=player.position.z+dz;
  if(!labBlockedAt(nextX,player.position.z))player.position.x=nextX;
  if(!labBlockedAt(player.position.x,nextZ))player.position.z=nextZ;
 }
 const targetObjects=[beaker,flask,neck,burette,buretteTap,bottle,chamber,baseJar,indicatorJar,acidJar,gasAJar,gasBJar];
 const raycaster=new THREE.Raycaster(),keys={};let yaw=0,pitch=-0.12,locked=false,frame=0;
 const isMobileLab=window.matchMedia('(pointer: coarse)').matches||window.matchMedia('(max-width: 900px)').matches;let mobileControls=null,heldMobileItem=null;
 const pickupGroups=[
  {id:"beaker",name:"Beher",icon:"🧪",objects:[beaker]},
  {id:"flask",name:"Erlenmayer",icon:"⚗️",objects:[flask,neck]},
  {id:"burette",name:"Büret",icon:"🧫",objects:[burette,buretteTap]},
  {id:"reagent",name:"Reaktif şişesi",icon:"🧴",objects:[bottle]},
  {id:"chamber",name:"Gaz kabı",icon:"🧪",objects:[chamber]},
  {id:"base",name:"Baz çözeltisi",icon:"🧴",objects:[baseJar]},
  {id:"indicator",name:"İndikatör",icon:"🧪",objects:[indicatorJar]},
  {id:"acid",name:"Asit çözeltisi",icon:"⚗️",objects:[acidJar]},
  {id:"gasA",name:"A gazı",icon:"💨",objects:[gasAJar]},
  {id:"gasB",name:"B gazı",icon:"💨",objects:[gasBJar]}
 ];
 // Gerçekçi, açık tavanlı araştırma laboratuvarı modelini yükle.
 const labAssetLoader=new THREE.GLTFLoader();
 const modelLoading=$("#lab3dLoading");
 if(modelLoading)modelLoading.textContent="Gerçekçi laboratuvar modeli indiriliyor…";
 let modelLoadFinished=false;
 const labModelController=new AbortController();
 const modelLoadTimeout=setTimeout(()=>{
  if(modelLoadFinished)return;
  labModelController.abort();
  labModelError(new Error("Laboratuvar model sunucusu 60 saniye içinde yanıt vermedi."));
 },60000);
  const labAssetBase=new URL("assets/lab/",document.baseURI).href;
  const labModelUrl=new URL("elements_science_lab.glb",labAssetBase).href;
 const labModelError=error=>{
  if(modelLoadFinished)return;
  modelLoadFinished=true;clearTimeout(modelLoadTimeout);
  console.error("Gerçekçi laboratuvar GLB yüklenemedi:",error);
  const loading=$("#lab3dLoading");
  if(loading)loading.remove();
 };
 fetch(labModelUrl,{method:"GET",cache:"no-store",signal:labModelController.signal})
  .then(async response=>{
   if(!response.ok){
    let detail="";
    try{const body=await response.json();detail=body?.error||body?.message||"";}catch{}
    throw new Error("Model sunucusu HTTP "+response.status+(detail?": "+detail:"")+" yanıtı verdi.");
   }
   const type=response.headers.get("content-type")||"";
   if(type.includes("application/json")||type.includes("text/html")){
    let detail="";
    try{const body=await response.json();detail=body?.error||body?.message||"";}catch{}
    throw new Error(detail||"Model sunucusu GLB yerine "+type+" döndürdü.");
   }
   return response.arrayBuffer();
  })
  .then(buffer=>{
   if(modelLoadFinished)return;
   if(buffer.byteLength<1000||new DataView(buffer).getUint32(0,true)!==0x46546c67)throw new Error("Sunucudan geçerli GLB dosyası gelmedi.");
    labAssetLoader.parse(buffer,labAssetBase,gltf=>{
    if(modelLoadFinished)return;
    modelLoadFinished=true;clearTimeout(modelLoadTimeout);
    const model=gltf.scene;
    // The source GLB is Z-up; convert it to Three.js Y-up before measuring bounds.
    model.rotation.x=-Math.PI/2;
    model.updateMatrixWorld(true);
    const bounds=new THREE.Box3().setFromObject(model),size=bounds.getSize(new THREE.Vector3()),center=bounds.getCenter(new THREE.Vector3());
    if(!(size.x>0&&size.y>0&&size.z>0)){
     const loading=$("#lab3dLoading");if(loading)loading.textContent="Laboratuvar modeli indirildi ancak 3D dosyanın boyutları geçersiz.";
     console.error("GLB model bounds geçersiz:",size);return;
    }
    const scale=Math.min(22.5/size.x,15.5/size.z,8/size.y);
    model.scale.setScalar(scale);
    model.position.set(-center.x*scale,-bounds.min.y*scale,-center.z*scale);
    model.traverse(object=>{
     if(!object.isMesh)return;
     object.castShadow=true;object.receiveShadow=true;
     const materials=Array.isArray(object.material)?object.material:[object.material];
     materials.forEach(material=>{
      if(!material)return;
      const palette={floor:0x526f79,tile:0x719a98,wall:0x527f91,wall2:0x345e73,steel:0x536e7b,white:0xcbdedb,screen:0x25a994,blue:0x347fa5,red:0xc65d61,green:0x3e9b78,purple:0x7864ad,dark:0x1d3543,navy:0x183c55,amber:0xd18d3e,yellow:0xd7b64e};
      if(palette[material.name]!==undefined&&material.color)material.color.setHex(palette[material.name]);
      if(material.name==="glass"&&material.color)material.color.setHex(0x8ed7df);
      material.needsUpdate=true;
     });
    });
    scene.add(model);scene.userData.labEnvironment=model;fallbackRoom.visible=false;
    const loading=$("#lab3dLoading");if(loading)loading.remove();
    console.info("Gerçekçi laboratuvar modeli yüklendi.",{size,scale,meshes:model.children.length});
   },labModelError);
  })
  .catch(error=>{
   if(error?.name==="AbortError"&&modelLoadFinished)return;
   labModelError(error);
  });
 const objectItems=new Map();pickupGroups.forEach(item=>item.objects.forEach(object=>objectItems.set(object,item)));
 function findNearbyLabMaterial(){const fx=-Math.sin(yaw),fz=-Math.cos(yaw);let best=null,score=Infinity;for(const item of pickupGroups){if(item.collected)continue;const o=item.objects.find(x=>x.visible);if(!o)continue;const dx=o.position.x-player.position.x,dz=o.position.z-player.position.z,dist=Math.hypot(dx,dz);if(dist>3.25)continue;const facing=(dx*fx+dz*fz)/Math.max(.001,dist);if(facing<-.15)continue;const value=dist+(1-facing)*.8;if(value<score){best=item;score=value;}}return best;}
 let heldDisplay=null;
 function clearHeldDisplay(){if(heldDisplay){camera.remove(heldDisplay);heldDisplay=null;}}
 function showHeldDisplay(item){clearHeldDisplay();heldDisplay=new THREE.Group();const visual=item.objects[0].clone(true);visual.position.set(0,0,0);visual.rotation.set(0,0,0);visual.scale.setScalar(.42);heldDisplay.add(visual);camera.add(heldDisplay);heldDisplay.position.set(.42,-.36,-.9);heldDisplay.rotation.set(.12,-.22,.08);}
 function dropHeldLabMaterial(){if(!heldMobileItem)return;const item=heldMobileItem,fx=-Math.sin(yaw),fz=-Math.cos(yaw),x=player.position.x+fx*1.15,z=player.position.z+fz*1.15;item.objects.forEach((o,i)=>{o.visible=true;o.position.set(x+i*.12,.62+i*.12,z);o.rotation.set(0,yaw,0);});item.collected=false;clearHeldDisplay();heldMobileItem=null;mobileControls?.setHeld(null);}
 function pickupLabMaterial(){if(!activeExperimentState||activeExperimentState.finished)return;if(heldMobileItem){dropHeldLabMaterial();return;}const item=findNearbyLabMaterial();if(!item||item.collected)return;heldMobileItem=item;item.collected=true;item.objects.forEach(object=>{object.visible=false;});showHeldDisplay(item);mobileControls?.setHeld(item);const f=$("#experimentFeedback");if(f){f.textContent=item.name+" alındı. Tezgâha götür ve E ile kullan.";f.classList.remove("mistake");}}
 mobileControls=addLabMobileControls_2027(container,keys,pickupLabMaterial,(dx,dy)=>{yaw-=dx*.005;pitch=Math.max(-1.2,Math.min(1.2,pitch-dy*.005));},dropHeldLabMaterial,()=>useNextLabStep());
 const onKey=e=>{keys[e.code]=true;if(["KeyW","KeyA","KeyS","KeyD","Space","KeyF"].includes(e.code))e.preventDefault();if(e.code==="KeyE"&&!e.repeat)useNextLabStep();if(e.code==="KeyF"&&!e.repeat)pickupLabMaterial();if(e.code==="KeyG"&&!e.repeat)dropHeldLabMaterial();};
 const offKey=e=>{keys[e.code]=false;};
 const onMouse=e=>{if(!locked)return;yaw-=e.movementX*.0022;pitch-=e.movementY*.0022;pitch=Math.max(-1.25,Math.min(1.25,pitch));};
 const onLock=()=>{locked=document.pointerLockElement===renderer.domElement;};
 const onClick=()=>{renderer.domElement.requestPointerLock?.();};
 renderer.domElement.addEventListener("click",onClick);document.addEventListener("pointerlockchange",onLock);document.addEventListener("mousemove",onMouse);document.addEventListener("keydown",onKey);document.addEventListener("keyup",offKey);
 
 function useNextLabStep(){
  const s=activeExperimentState;if(!s||s.finished||s.actionInFlight)return;
  
  if(Math.hypot(player.position.x,player.position.z-.25)>4.25){const f=$("#experimentFeedback");if(f){f.textContent="Malzemeyi yapım tezgâhına getir ve tezgâhın önünde işlemi gerçekleştir.";f.classList.add("mistake");}return;}
  const required=(s.mission.id==="titration"?["beaker","base","indicator","burette","acid"]:["chamber","gasA","gasB",null,null])[s.step];
  if(required&&(!heldMobileItem||heldMobileItem.id!==required)){const f=$("#experimentFeedback");if(f){f.textContent="Bu adım için önce "+(s.mission.tools.find(t=>t[0]===required)?.[1]||required)+" alıp yapım tezgâhına getir.";f.classList.add("mistake");}return;}
  const consumedItem=required?heldMobileItem:null;
  const action=(s.mission.id==="titration"?["beaker","base","indicator","burette","drop"]:["chamber","gasA","gasB","open","diffuse"])[s.step];
  if(action)useExperimentTool(action,consumedItem);
 }
 window.elementsUseNextLabStep=useNextLabStep;
 function animate(){if(!activeExperimentState||!renderer.domElement.isConnected)return;frame=requestAnimationFrame(animate);const forward=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw)),right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));const axisX=keys._mobileX??((keys.KeyD?1:0)-(keys.KeyA?1:0)),axisY=keys._mobileY??((keys.KeyS?1:0)-(keys.KeyW?1:0));let moveX=axisX,moveY=-axisY;const moveLength=Math.hypot(moveX,moveY);if(moveLength>1){moveX/=moveLength;moveY/=moveLength;}const moving=moveLength>.08,speed=.075;if(moving){const dx=(right.x*moveX+forward.x*moveY)*speed,dz=(right.z*moveX+forward.z*moveY)*speed;moveLabPlayer(dx,dz);}const nearbyItem=heldMobileItem?null:findNearbyLabMaterial();if(isMobileLab){mobileControls?.setNearby(nearbyItem);mobileControls?.setAtBench(Math.hypot(player.position.x,player.position.z-.25)<=4.25);}const prompt=$("#labInteractionPrompt");if(prompt){prompt.hidden=!!heldMobileItem||!nearbyItem;prompt.textContent=nearbyItem?"F · "+nearbyItem.name+" AL":"";}const heldPrompt=$("#labHeldPrompt");if(heldPrompt){heldPrompt.hidden=!heldMobileItem;heldPrompt.textContent=heldMobileItem?heldMobileItem.icon+" "+heldMobileItem.name+" · E: KULLAN / G: BIRAK":"";}player.position.x=Math.max(-11.44,Math.min(11.44,player.position.x));player.position.z=Math.max(-7.44,Math.min(7.44,player.position.z));player.rotation.y=yaw;syncLabAvatarModels_2027(THREE,scene,activeExperimentState?.participants||[]);sendLabPosition_2027(player,yaw);const walk=Math.sin(frame*.22)*.35;if(moving){legL.rotation.x=walk;legR.rotation.x=-walk;armL.rotation.x=-walk;armR.rotation.x=walk;}else{legL.rotation.x=legR.rotation.x=armL.rotation.x=armR.rotation.x=0;}camera.position.set(player.position.x,player.position.y+1.68,player.position.z);const lookDirection=new THREE.Vector3(-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch));camera.lookAt(camera.position.clone().add(lookDirection));gasDots.forEach((d,i)=>{if(activeExperimentState?.mission.id==="diffusion"&&activeExperimentState.step>=4){d.position.x=3.2+Math.sin(frame*.025+i)*.7;d.position.y=1.25+Math.cos(frame*.031+i*2)*.35;d.position.z=-2+Math.sin(frame*.02+i*3)*.55;}});renderer.render(scene,camera);}
 animate();
 const resize=()=>{if(!container.isConnected)return;camera.aspect=container.clientWidth/container.clientHeight;camera.updateProjectionMatrix();renderer.setSize(container.clientWidth,container.clientHeight);};
 window.addEventListener("resize",resize);
 labThreeRenderer=renderer;labThreeScene=scene;labThreeCamera=camera;
 const dispose=()=>{window.elementsUseNextLabStep=null;clearHeldDisplay();cancelAnimationFrame(frame);document.exitPointerLock?.();renderer.domElement.removeEventListener("click",onClick);mobileControls.remove();document.removeEventListener("pointerlockchange",onLock);document.removeEventListener("mousemove",onMouse);document.removeEventListener("keydown",onKey);document.removeEventListener("keyup",offKey);window.removeEventListener("resize",resize);renderer.dispose();scene.traverse(o=>{o.geometry?.dispose?.();if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose();}});};
 labThreeCleanup=dispose;
}
async function useExperimentTool(tool,consumedItem=null){
 const s=activeExperimentState;if(!s||s.finished||s.actionInFlight)return;s.actionInFlight=true;
 try{
  const d=await labRequest("/api/lab/rooms/"+encodeURIComponent(s.roomCode)+"/action",{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId,action:tool})});
  applyLabRoom(d.room,d.remaining);
  if(consumedItem&&heldMobileItem===consumedItem){consumedItem.objects.forEach(o=>o.visible=false);if(labThreeScene?.userData?.labProps){const props=labThreeScene.userData.labProps;if(tool==="beaker")props.beaker.visible=true;if(tool==="burette"){props.burette.visible=true;props.buretteTap.visible=true;}if(tool==="chamber")props.chamber.visible=true;}consumedItem.collected=true;clearHeldDisplay();heldMobileItem=null;mobileControls?.setHeld(null);}
 }catch(e){const f=$("#experimentFeedback");if(f){f.textContent=e.message;f.classList.add("mistake");}}
 finally{if(activeExperimentState===s)s.actionInFlight=false;}
}
function applyLabRoom(room,remaining){
 const s=activeExperimentState;if(!s||!room)return;s.participants=room.participants||[];
 const steps=$("#experimentStepList");if(steps){steps.querySelectorAll(".experiment-step").forEach((el,i)=>{el.classList.toggle("done",i<room.step);el.classList.toggle("current",i===room.step);});}
 s.step=room.step;const taskCounter=$("#labTaskCounter");if(taskCounter)taskCounter.textContent=room.step+" / "+s.mission.steps.length;
 if(labThreeScene?.userData?.labProps){
  const props=labThreeScene.userData.labProps,actions=room.actions.map(a=>a.action),has=a=>actions.includes(a);
  if(has("beaker")){props.beaker.visible=true;props.beaker.position.set(-2.4,1.55,-2);}
  if(has("base")){props.beakerLiquid.visible=true;props.beakerLiquid.material.color.set(has("drop")?0x8cdbb5:has("indicator")?0xe77ca9:0x7fc5e8);}
  if(has("indicator")){props.beakerLiquid.scale.y=1.25;props.beakerLiquid.material.color.set(has("drop")?0x8cdbb5:0xe779ad);}
  if(has("burette")){props.burette.visible=true;props.buretteTap.visible=true;}
  if(has("drop")){props.beakerLiquid.material.color.set(0x8cdbb5);props.beakerLiquid.scale.y=1.45;}
  if(has("chamber")){props.chamber.visible=true;props.chamber.position.set(3.8,1.55,-2);}
  if(has("gasA"))props.gasDots.slice(0,17).forEach(dot=>{dot.visible=true;dot.material.color.set(0x4d9fe8);});
  if(has("gasB"))props.gasDots.slice(17).forEach(dot=>{dot.visible=true;dot.material.color.set(0xc46be0);});
  if(has("diffuse"))props.gasDots.forEach(dot=>dot.visible=true);
 }
 const objective=$("#lab3dObjective");if(objective)objective.textContent=room.step<s.mission.steps.length?"Görev: "+s.mission.steps[room.step]:"Deney tamamlandı!";
 const players=$("#labPlayers");if(players)players.innerHTML="<strong>Laboratuvardakiler:</strong> "+room.participants.map(p=>escapeHTML(p.name)).join(", ");
 const feedback=$("#experimentFeedback");if(feedback&&room.actions.length){const last=room.actions[room.actions.length-1];feedback.textContent=(room.participants.find(p=>p.id===last.by)?.name||"Bir oyuncu")+" işlemi tamamladı. "+(room.step<s.mission.steps.length?"Sıradaki hedef: "+s.mission.steps[room.step]:"Tüm hedefler tamamlandı!");feedback.classList.remove("mistake");}if(objective)objective.textContent=room.step<s.mission.steps.length?"HEDEF "+(room.step+1)+" / "+s.mission.steps.length+" · "+s.mission.steps[room.step]:"GÖREV TAMAMLANDI · Tebrikler!";
 if(room.step===s.mission.steps.length&&!s.finished)finishExperimentMission(true);
}
async function syncLabRoom(){
 const st=activeExperimentState;if(!st||!st.roomCode||st.finished||st.syncInFlight)return;
 st.syncInFlight=true;
 try{
  const d=await labRequest("/api/lab/rooms/"+encodeURIComponent(st.roomCode));const room=d.room;
  if(st.waiting){
   st.participants=room.participants||[];renderLabWaitingParticipants_2027(room);
   if(room.status==="running"&&!st.doorOpening){
    st.waiting=false;st.started=true;st.seconds=d.remaining||300;st.participants=room.participants||[];
    const status=$("#labWaitingStatus");if(status)status.textContent="Kapı açılıyor…";
    const start=$("#labStartExperiment");if(start)start.hidden=true;
    st.doorOpening=true;st.doorOpeningAt=Date.now();
   }
   if(room.status==="waiting"){const status=$("#labWaitingStatus");if(status)status.textContent=(room.participants||[]).length+" kişi odada";}
   return;
  }
  if(room.status==="running"||room.status==="finished"){applyLabRoom(room,d.remaining);if(d.remaining<=0&&!st.finished)finishExperimentMission(false);}
 }catch(e){}finally{st.syncInFlight=false;}
}
function finishExperimentMission(success){
 const s=activeExperimentState;if(!s||s.finished)return;s.finished=true;clearInterval(activeExperimentTimer);clearInterval(labPollTimer);activeExperimentTimer=null;labPollTimer=null;
 const score=success?Math.max(70,Math.round(70+30*s.seconds/300)):Math.round(40*s.step/s.mission.steps.length);
 if(success){const earned=JSON.parse(localStorage.getItem("elementsExperimentBadges")||"[]");if(!earned.includes(s.mission.id)){earned.push(s.mission.id);localStorage.setItem("elementsExperimentBadges",JSON.stringify(earned));}}
 const result=$("#experimentResult");result.hidden=false;result.innerHTML='<div class="experiment-result-card"><div class="experiment-result-icon">'+(success?"🏆":"⏱️")+'</div><div class="eyebrow">'+(success?"DENEY TAMAMLANDI":"SÜRE DOLDU")+'</div><h2>'+(success?"Harika iş çıkardın!":"Bu kez olmadı.")+'</h2><p>'+(success?"Deneyi doğru sırayla tamamladın.":"Tamamlanan adım: "+s.step+"/"+s.mission.steps.length)+'</p><div class="experiment-score">'+score+'<small> / 100 PUAN</small></div>'+(success?'<div class="experiment-earned-badge">🏅 '+(s.mission.id==="titration"?"Titrasyon Ustası":"Difüzyon Kaşifi")+' rozeti profilinde açıldı.</div>':"")+'<button class="btn" id="retryExperiment">Tekrar Dene</button><button class="btn secondary" id="finishExperiment">Deney listesine dön</button></div>';
 $("#retryExperiment").onclick=()=>{const id=s.mission.id;closeExperimentMission();chooseExperimentMode(id);};$("#finishExperiment").onclick=()=>{closeExperimentMission();renderExperiment();};
}


function escapeHTML(value){return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
function updateFormulaPreview(){const input=$("#compoundInput"),preview=$("#formulaPreview");if(!input||!preview)return;const raw=input.value.trim();if(!raw){preview.textContent="Formula preview";return;}try{parseFormula(raw);preview.innerHTML=raw.replace(/([A-Z][a-z]?)(\d+)/g,"$1<sub>$2</sub>").replace(/\)(\d+)/g,")<sub>$1</sub>");}catch(e){preview.textContent="Check formula syntax · "+e.message;}}
function showReactionMessage(message,type="info"){const target=$("#reactionResult");target.innerHTML="";const box=document.createElement("div");box.className=`reaction-message ${type}`;if(type==="error")box.textContent=message;else box.innerHTML=message;target.appendChild(box);}
function formatEquation(side){return side.split(" + ").map(part=>part.replace(/^([0-9]+)?(.*)$/,(_,coef,formula)=>`${coef||""}${formula.replace(/([A-Z][a-z]?)([0-9]+)/g,"$1<sub>$2</sub>").replace(/\)([0-9]+)/g,")<sub>$1</sub>")}`)).join(" + ");}
function analyzeReaction(){
 const raw=$("#reactantsInput").value.trim();if(!raw){showReactionMessage("Enter at least one reactant formula first.","error");return;}
 let reactants;try{reactants=normalizeFormulaList(raw);reactants.forEach(parseFormula);}catch(e){showReactionMessage(e.message,"error");return;}
 const rule=findReaction(reactants);
 if(!rule){showReactionMessage(`<strong>No verified reaction template found.</strong><p>ELEMENTS will not invent products for an unfamiliar combination. This version can explain a curated set of classroom examples. A future verified chemistry data/AI service can expand coverage.</p><p>Check that formulas are valid and that you entered only reactants separated by +.</p>`,"warning");return;}
 let balanced;try{balanced=balanceEquation(rule.reactants,rule.products);}catch(e){showReactionMessage(e.message,"error");return;}
 $("#reactionResult").innerHTML=`<div class="reaction-result">
  <div class="eyebrow">ANALYSIS RESULT</div><h3>${rule.title}</h3>
  <div class="equation-box">${formatEquation(balanced.left)} <span class="equation-arrow">→</span> ${formatEquation(balanced.right)}</div>
  <div class="reaction-facts"><div><span>Reaction type</span><strong>${rule.kind}</strong></div><div><span>Reactants</span><strong>${rule.reactants.join(" + ")}</strong></div><div><span>Products</span><strong>${rule.products.join(" + ")}</strong></div></div>
  <h4>What is formed?</h4><p>${rule.explain}</p>
  <h4>How is the equation balanced?</h4><p>The coefficient numbers in the balanced equation make the number of atoms of each element equal on both sides. Atoms are rearranged; they are not created or destroyed. The equation is a symbolic model of the overall change.</p>
  <h4>About carrying out the experiment</h4><p>This page provides a theoretical explanation, not a laboratory procedure. Some listed reactants can be corrosive, toxic, flammable or otherwise hazardous. Do not mix chemicals or attempt these reactions yourself. Actual laboratory work requires a qualified teacher, an approved lab risk assessment and appropriate supervision.</p>
 </div>`;
}

function renderInfo(){
 content.innerHTML=pageHeader("info")+`
 <section class="info-hero"><div class="eyebrow">OUR VISION</div><h2>2026'dan Geleceğe</h2><p>Bugün bir poster hazırladık. Ama yarın belki daha büyük teknolojiler ya da dünyayı değiştirecek projeler yapacağız.</p><p>ELEMENTS, merakla başlayan bir üretim yolculuğunun ilk adımlarından biri. Bilimi öğrenmek, fikirleri denemek ve yeni şeyler geliştirmek için buradayız. 2026 bizim başlangıç noktamız; gelecek ise birlikte üreteceğimiz fikirlerle şekillenecek.</p><div class="info-signature">ELEMENTS <span>·</span> BY ERDEM</div></section>
 <div class="cards info-cards"><article class="feature-card"><h3>Our beginning</h3><p>A chemistry poster became the inspiration for a wider learning and creation platform.</p></article><article class="feature-card"><h3>Our direction</h3><p>Learning, experimenting with ideas and building useful technology step by step.</p></article><article class="feature-card"><h3>Our future</h3><p>Today a small project. Tomorrow, perhaps a much bigger idea.</p></article></div>
 <section class="panel contact-panel"><div class="eyebrow">CONTACT</div><h2>Get in touch</h2><p class="muted small">For project questions and collaboration messages, use the ELEMENTS project email address.</p><a class="contact-placeholder" href="mailto:mrfilip.business@gmail.com">mrfilip.business@gmail.com</a></section>`;
}

// Quiz content - poster quiz is focused on the poster's lanthanide/actinide subject.
const generalQuestions=[
 {q:"What is the chemical symbol for oxygen?",a:["O","Ox","Og","Oy"],c:0,why:"Oxygen's chemical symbol is O."},
 {q:"How many elements are currently included in the periodic table?",a:["92","108","118","120"],c:2,why:"The periodic table currently contains 118 recognized elements."},
 {q:"Which particle has a negative electric charge?",a:["Proton","Neutron","Electron","Nucleus"],c:2,why:"Electrons carry a negative electric charge."},
 {q:"Which element has the symbol Fe?",a:["Fluorine","Iron","Francium","Fermium"],c:1,why:"Fe comes from the Latin name ferrum."},
 {q:"Which group contains the noble gases?",a:["Group 1","Group 2","Group 17","Group 18"],c:3,why:"Noble gases are located in group 18."}
];
const posterQuestions=[
 {q:"Lanthanides are generally associated with which part of the periodic table?",a:["The f-block","Group 1 only","The halogens","The noble gases"],c:0,why:"Lanthanides are commonly shown in the f-block."},
 {q:"Which of these is a lanthanide?",a:["Uranium","Neodymium","Radium","Plutonium"],c:1,why:"Neodymium is a lanthanide."},
 {q:"Which of these belongs to the actinide series?",a:["Cerium","Europium","Uranium","Terbium"],c:2,why:"Uranium is an actinide."},
 {q:"What is one important use of neodymium?",a:["Permanent magnets","Table salt","Glass of water","Paper production"],c:0,why:"Neodymium is used in powerful permanent magnets."},
 {q:"What is an important environmental concern in rare-earth extraction?",a:["Mining waste and pollution","No energy use","No land disturbance","It creates oxygen"],c:0,why:"Mining and processing can create waste and pollution if not managed well."}
];
function labRequest(path,options={}){
 return fetch(API_BASE+path,{...options,headers:{"Content-Type":"application/json",...(options.headers||{})}}).then(async r=>{const d=await r.json().catch(()=>({error:"Sunucu yanıt vermedi."}));if(!r.ok)throw new Error(d.error||"İşlem tamamlanamadı.");return d;});
}
async function registerLabProfile(){
 const name=getProfileName();if(!name)return null;
 return labRequest("/api/lab/profile",{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId,name,avatar:getProfileAvatar(),flag:localStorage.getItem("elementsProfileFlag")||"🇹🇷",badges:getProfileBadgeData_2027()})});
}
function renderProfile(){
 const current=getProfileName();
 const badges=[{id:"titration",name:"Titrasyon Ustası",icon:"⚗️"},{id:"diffusion",name:"Difüzyon Kaşifi",icon:"💨"}];
 const earned=JSON.parse(localStorage.getItem("elementsExperimentBadges")||"[]");
 content.innerHTML=pageHeader("profile")+'<section class="panel profile-panel"><div class="eyebrow">CLASSROOM IDENTITY</div><h2>How should we call you?</h2><p class="muted small">This name will appear in the live race room and laboratory.</p><label class="profile-label" for="profileNameInput">Display name</label><input id="profileNameInput" class="field" maxlength="24" placeholder="Enter your name" value="'+escapeHTML(current)+'"><div class="profile-actions"><button class="btn" id="saveProfile">Save profile</button><span id="profileSaved" class="muted small">'+(current?"Current name: "+escapeHTML(current):"No name saved yet.")+'</span></div></section><section class="panel lab-profile-panel"><div class="eyebrow">LABORATORY ACHIEVEMENTS</div><h2>Deney Rozetlerim</h2><p class="muted small">Tamamladığın deneylerden kazandığın rozetler burada görünür.</p><div class="profile-lab-badges">'+badges.map(b=>'<div class="profile-lab-badge '+(earned.includes(b.id)?"unlocked":"")+'"><span>'+b.icon+'</span><div><strong>'+b.name+'</strong><small>'+(earned.includes(b.id)?"Kazanıldı":"Kilitli")+'</small></div><b>'+(earned.includes(b.id)?"✓":"🔒")+'</b></div>').join("")+'</div></section><section class="panel lab-friends-panel"><div class="eyebrow">LAB PARTNERS</div><h2>Arkadaşlarım</h2><p class="muted small">Arkadaşının altı haneli laboratuvar kodunu ekle. Sonra deney odana davet edebilirsin.</p><div class="lab-friend-code"><span>Senin arkadaş kodun</span><strong id="myLabFriendCode">Yükleniyor…</strong><button class="btn secondary" id="copyLabFriendCode">Kodu Kopyala</button></div><div class="lab-add-friend"><input id="labFriendCodeInput" class="field" inputmode="numeric" maxlength="6" placeholder="Arkadaş kodu (6 hane)"><button class="btn" id="addLabFriend">Arkadaş Ekle</button></div><div id="labFriendMessage" class="muted small"></div><div id="labFriendRequests" class="lab-pending-invites"></div><div id="labFriendList" class="lab-friend-list">Arkadaşlar yükleniyor…</div><div id="labPendingInvites" class="lab-pending-invites"></div></section>';
 $("#saveProfile").onclick=async()=>{const name=$("#profileNameInput").value.trim();if(!name){alert("Please enter your name.");return;}localStorage.setItem("elementsProfileName",name);$("#profileSaved").textContent="Saved as: "+name;await refreshLabFriends();};
 $("#addLabFriend").onclick=async()=>{const code=$("#labFriendCodeInput").value.replace(/\D/g,"").slice(0,6);try{await registerLabProfile();const d=await labRequest("/api/lab/friends",{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId,friendCode:code})});$("#labFriendMessage").textContent=d.friend.name+" arkadaş listene eklendi.";$("#labFriendCodeInput").value="";refreshLabFriends();}catch(e){$("#labFriendMessage").textContent=e.message;}};
 $("#copyLabFriendCode").onclick=()=>{const code=$("#myLabFriendCode").textContent;if(code&&code!=="Yükleniyor…")navigator.clipboard?.writeText(code);};
 if(current)refreshLabFriends();else{$("#labFriendList").textContent="Önce profil adını kaydet.";}
}
function showLabFriendProfile_2027(friend){
 document.querySelector(".race-participant-profile-layer")?.remove();
 const layer=document.createElement("div");layer.className="race-participant-profile-layer";
 const badges=Array.isArray(friend.badges)?friend.badges:[];
 layer.innerHTML='<section class="race-participant-profile friend-profile-detail" role="dialog" aria-modal="true" aria-label="Arkadaş profili"><button type="button" class="race-participant-profile-close" aria-label="Kapat">×</button><div class="race-participant-profile-kicker">✦ ELEMENTS MEMBER</div><div class="race-participant-profile-avatar"><strong>'+escapeHTML(friend.avatar||"H")+'</strong><span>'+escapeHTML(friend.flag||"🇹🇷")+'</span></div><h2>'+escapeHTML(friend.name||"İsimsiz kullanıcı")+'</h2><div class="friend-profile-id"><span>ID</span><strong>'+escapeHTML(friend.code||"—")+'</strong></div><div class="friend-profile-badges"><span class="race-participant-badges-title">KAZANILAN ROZETLER</span>'+(badges.length?badges.map(b=>'<span class="race-participant-badge"><strong>'+escapeHTML(b.icon||"✦")+'</strong><small>'+escapeHTML(b.name||"Rozet")+'</small></span>').join(""):'<p class="race-participant-no-badges">Henüz kazanılmış rozet yok.</p>')+'</div><div class="race-participant-profile-hint">'+(friend.online?"● Çevrimiçi":"○ Çevrimdışı")+'</div></section>';
 document.body.appendChild(layer);
 const close=()=>{layer.remove();document.removeEventListener("keydown",onKey);};
 const onKey=event=>{if(event.key==="Escape")close();};
 layer.querySelector(".race-participant-profile-close").onclick=close;
 layer.addEventListener("click",event=>{if(event.target===layer)close();});
 document.addEventListener("keydown",onKey);
}
async function refreshLabFriends(){
 try{
  const me=await registerLabProfile();if(!me)return;
  const data=await labRequest("/api/lab/friends/"+encodeURIComponent(activeRacePlayerId));
  const code=$("#profileFriendCode");if(code){code.textContent=data.code;code.dataset.code=data.code;}
  const list=$("#labFriendList");if(list)list.innerHTML=data.friends.length?data.friends.map(f=>'<div class="lab-friend-row"><div><strong>'+escapeHTML(f.name)+'</strong><small>'+(f.online?"● Çevrimiçi":"○ Çevrimdışı")+'</small></div><div class="lab-friend-actions"><button type="button" class="lab-friend-profile-button" data-open-friend-profile="'+escapeHTML(f.id)+'" aria-label="Arkadaşın profilini aç" title="Profili aç">Profil</button><button type="button" class="lab-friend-remove-button" data-remove-friend="'+escapeHTML(f.id)+'" aria-label="Arkadaşı kaldır" title="Arkadaşı kaldır">🗑</button></div></div>').join(""):'<p class="muted small">Henüz bir arkadaşın yok.</p>';
  list?.querySelectorAll("[data-open-friend-profile]").forEach(b=>b.onclick=()=>{const f=data.friends.find(x=>String(x.id)===b.dataset.openFriendProfile);if(f)showLabFriendProfile_2027(f);});
  list?.querySelectorAll("[data-remove-friend]").forEach(b=>b.onclick=async()=>{const f=data.friends.find(x=>String(x.id)===b.dataset.removeFriend);if(!f||!confirm(f.name+" arkadaş listesinden kaldırılsın mı?"))return;b.disabled=true;try{await labRequest("/api/lab/friends/"+encodeURIComponent(f.id)+"/remove",{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId})});const m=$("#labFriendMessage");if(m)m.textContent=f.name+" arkadaş listesinden kaldırıldı.";await refreshLabFriends();}catch(e){b.disabled=false;const m=$("#labFriendMessage");if(m)m.textContent=e.message;}});
  const requests=$("#labFriendRequests");
  if(requests)requests.innerHTML=data.requests.length?'<h3>Arkadaşlık istekleri</h3>'+data.requests.map(r=>'<div class="lab-invite-row friend-request-row"><span><strong>'+escapeHTML(r.name)+'</strong> arkadaş olmak istiyor.</span><div><button type="button" class="btn" data-friend-accept="'+escapeHTML(r.id)+'">Kabul Et</button><button type="button" class="btn secondary" data-friend-decline="'+escapeHTML(r.id)+'">Reddet</button></div></div>').join(""):"";
  requests?.querySelectorAll("[data-friend-accept]").forEach(b=>b.onclick=async()=>{try{await labRequest("/api/lab/friend-requests/"+encodeURIComponent(b.dataset.friendAccept)+"/accept",{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId})});const m=$("#labFriendMessage");if(m)m.textContent="Arkadaşlık isteği kabul edildi.";await refreshLabFriends();}catch(e){const m=$("#labFriendMessage");if(m)m.textContent=e.message;}});
  requests?.querySelectorAll("[data-friend-decline]").forEach(b=>b.onclick=async()=>{try{await labRequest("/api/lab/friend-requests/"+encodeURIComponent(b.dataset.friendDecline)+"/decline",{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId})});const m=$("#labFriendMessage");if(m)m.textContent="Arkadaşlık isteği reddedildi.";await refreshLabFriends();}catch(e){const m=$("#labFriendMessage");if(m)m.textContent=e.message;}});
  const sent=$("#labSentFriendRequests");
  if(sent)sent.innerHTML=data.sentRequests.length?'<h3>Gönderilen istekler</h3>'+data.sentRequests.map(r=>'<div class="lab-invite-row"><span>'+escapeHTML(r.name)+' kişisine gönderilen istek bekliyor.</span></div>').join(""):"";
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
  const profileCard = '<section class="panel profile-element-card '+(editMode?'is-editing':'')+'" id="profileFlagCard"><div class="profile-flag-backdrop" id="profileFlagBackdrop">'+selectedFlag+'</div><div class="profile-element-identity"><div class="profile-element-symbol" id="profileDefaultSymbol">'+escapeHTML(selected)+'</div><div class="profile-element-user"><span class="profile-card-kicker">ELEMENTS MEMBER</span><strong>'+escapeHTML(current||"Kullanıcı adı belirlenmedi")+'</strong><div class="profile-friend-code-line"><span>ID:</span><strong id="profileFriendCode">Yükleniyor…</strong><button type="button" class="profile-friend-code-copy" id="copyProfileFriendCode" aria-label="ID kodunu kopyala" title="Kodu kopyala">⧉</button></div></div></div><div class="profile-card-side"><span class="profile-card-status">'+(editMode?'CANLI ÖNİZLEME':'PROFİLİN')+'</span><button type="button" class="profile-pencil-button" id="editProfile" aria-label="Profili düzenle" title="Profili düzenle">✎</button></div></section>';
  const editor = editMode ? '<section class="panel profile-editor profile-element-editor"><div class="profile-editor-intro"><span class="profile-editor-step">01 / PERSONALIZE</span><h2>Profilini düzenle</h2><p>Seçimlerin yukarıdaki profil kartına anında yansır. Kaydetmediğin değişiklikler korunmaz.</p></div><label class="profile-label" for="profileNameInput">Kullanıcı adı</label><input id="profileNameInput" class="field" maxlength="24" placeholder="Kullanıcı adını yaz" value="'+escapeHTML(current)+'"><div class="profile-picker-heading"><h3>Profil flaman</h3><span>12 SEÇENEK</span></div><div class="profile-flag-picker">'+flags.map(flag=>'<button type="button" class="profile-flag-option '+(flag===selectedFlag?'selected':'')+'" data-flag="'+flag+'" aria-label="'+flag+' flamasını seç">'+flag+'</button>').join('')+'</div><div class="profile-picker-heading"><h3>Profil elementin</h3><span>118 ELEMENT</span></div><div class="profile-element-picker">'+RACE_AVATARS.map(item=>'<button type="button" class="profile-element-option '+(item.value===selectedElement?'selected':'')+'" data-element="'+item.value+'" title="'+escapeHTML(item.label)+'"><small>'+item.number+'</small><strong>'+item.value+'</strong></button>').join('')+'</div><div class="profile-actions"><button class="btn" id="saveProfile">DEĞİŞİKLİKLERİ KAYDET</button><button class="profile-reset-button" id="cancelProfileEdit">İPTAL ET</button></div></section>' : '';
  content.innerHTML = profileHeader + profileCard + editor + '<section class="panel profile-badges-panel"><div class="profile-badges-heading"><h2>Rozet Koleksiyonu</h2><span>'+badgeItems.filter(item=>item.earned).length+' / '+badgeItems.length+' KAZANILDI</span></div><div class="profile-badges-grid">'+badgeItems.map((item,i)=>'<button type="button" class="profile-badge-item '+(item.earned?'earned':'locked')+'" data-badge-index="'+i+'"><span class="profile-badge-icon">'+item.icon+'</span><strong>'+item.name+'</strong><small class="profile-badge-status">'+(item.earned?'✓ KAZANILDI':'🔒 KİLİTLİ')+'</small></button>').join('')+'</div></section>' + '<section class="panel lab-friends-panel"><h2>Arkadaşlarım</h2><div class="lab-add-friend"><input id="labFriendCodeInput" class="field" inputmode="numeric" maxlength="6" placeholder="Arkadaş kodu (6 hane)"><button type="button" class="btn" id="addLabFriend">Arkadaş Ekle</button></div><div id="labFriendMessage" class="muted small"></div><div id="labFriendRequests" class="lab-pending-invites"></div><div id="labSentFriendRequests" class="lab-pending-invites"></div><div id="labFriendList" class="lab-friend-list">Arkadaşlar yükleniyor…</div><div id="labPendingInvites" class="lab-pending-invites"></div></section>';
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
  const friendList=$("#labFriendList");
  if(getProfileName()) refreshLabFriends();
  else if(friendList) friendList.textContent="Önce kullanıcı adını kaydet.";
  $("#addLabFriend")?.addEventListener("click",async()=>{
    const code=($("#labFriendCodeInput")?.value||"").replace(/\D/g,"").slice(0,6);
    const message=$("#labFriendMessage");
    if(code.length!==6){if(message)message.textContent="Lütfen 6 haneli arkadaş kodunu gir.";return;}
    try{
      await registerLabProfile();
      const result=await labRequest("/api/lab/friends",{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId,friendCode:code})});
      if(message)message.textContent=result.friend.name+" kişisine arkadaşlık isteği gönderildi.";
      $("#labFriendCodeInput").value="";
      await refreshLabFriends();
    }catch(error){if(message)message.textContent=error.message;}
  });
  $("#labFriendCodeInput")?.addEventListener("input",event=>{event.target.value=event.target.value.replace(/\D/g,"").slice(0,6);});
  $("#copyProfileFriendCode")?.addEventListener("click",()=>{
    const code=$("#profileFriendCode")?.dataset.code||"";
    if(code)GenUI.copy(code);
  });
  if(getProfileName()) refreshLabFriends();
  if(window.labFriendsRefreshTimer)clearInterval(window.labFriendsRefreshTimer);
  window.labFriendsRefreshTimer=setInterval(()=>{
    if($("#labFriendList"))refreshLabFriends();
    else{clearInterval(window.labFriendsRefreshTimer);window.labFriendsRefreshTimer=null;}
  },5000);
  if (!editMode) return;
  const nameInput=$("#profileNameInput");
  document.querySelectorAll(".profile-element-option").forEach(button=>button.onclick=()=>{
    selectedElement=button.dataset.element;
    document.querySelectorAll(".profile-element-option").forEach(item=>item.classList.toggle("selected",item.dataset.element===selectedElement));
    const symbol=$("#profileDefaultSymbol");
    if(symbol)symbol.textContent=selectedElement;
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
function closeRaceInviteToast_2027(){
 if(raceInviteToastTimer_2027){clearInterval(raceInviteToastTimer_2027);raceInviteToastTimer_2027=null;}
 document.querySelector(".race-home-invite-toast")?.remove();
 raceInviteToastCurrent_2027=null;
}
async function respondRaceHomeInvite_2027(inviteId,decision){
 const toast=document.querySelector(".race-home-invite-toast");
 const buttons=toast?.querySelectorAll("button");buttons?.forEach(button=>button.disabled=true);
 try{
  const result=await raceRequest("/api/race/invites/"+encodeURIComponent(inviteId)+"/"+decision,{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId})});
  closeRaceInviteToast_2027();
  if(decision==="accept"){
   stopRaceInviteHomePolling_2027();
   activeRaceCode=result.room.code;
   raceChatDraft="";
   renderRaceRoom(result.room);
   startRacePolling();
  }
 }catch(error){
  closeRaceInviteToast_2027();
  if(error.message)console.warn("Yarışma daveti:",error.message);
 }
}
let labInviteToastCurrent_2027=null,labInviteToastTimer_2027=null;
function closeLabInviteToast_2027(){if(labInviteToastTimer_2027){clearInterval(labInviteToastTimer_2027);labInviteToastTimer_2027=null;}document.querySelector(".lab-home-invite-toast")?.remove();labInviteToastCurrent_2027=null;}
function renderLabInviteToast_2027(invite){
 closeLabInviteToast_2027();labInviteToastCurrent_2027=invite;
 const toast=document.createElement("section");toast.className="race-home-invite-toast lab-home-invite-toast";toast.setAttribute("role","dialog");toast.setAttribute("aria-label","Deney daveti");
 toast.innerHTML='<div class="race-home-invite-top"><div class="race-home-invite-symbol">⚗</div><div class="race-home-invite-copy"><strong>'+escapeHTML(invite.fromName||"Arkadaşın")+'</strong><span>seni deney odasına davet ediyor.</span><small>'+escapeHTML(invite.missionTitle||"Ortak deney")+' · Oda '+escapeHTML(invite.roomCode)+'</small></div><div class="race-invite-countdown"><svg viewBox="0 0 40 40" aria-hidden="true"><circle class="race-invite-countdown-track" cx="20" cy="20" r="16"></circle><circle class="race-invite-countdown-snake" cx="20" cy="20" r="16"></circle></svg><strong id="labInviteCountdownValue">10</strong></div></div><div class="race-home-invite-actions"><button type="button" class="race-home-invite-accept" aria-label="Daveti kabul et">✓</button><button type="button" class="race-home-invite-decline" aria-label="Daveti reddet">×</button></div>';
 document.body.appendChild(toast);toast.querySelector(".race-home-invite-accept").onclick=()=>respondLabHomeInvite_2027(invite.id,"accept");toast.querySelector(".race-home-invite-decline").onclick=()=>respondLabHomeInvite_2027(invite.id,"decline");
 const update=()=>{const remaining=Math.max(0,10-(Date.now()-Number(invite.createdAt||Date.now()))/1000);const v=toast.querySelector("#labInviteCountdownValue");if(v)v.textContent=String(Math.ceil(remaining));const snake=toast.querySelector(".race-invite-countdown-snake");if(snake)snake.style.strokeDashoffset=String(100.53*(1-remaining/10));if(remaining<=0)closeLabInviteToast_2027();};update();labInviteToastTimer_2027=setInterval(update,100);
}
async function syncLabHomeInvites_2027(){
 if(!getProfileName()||document.body.classList.contains("race-screen-open")||activeExperimentState?.roomCode)return;
 try{await registerLabProfile();const d=await labRequest("/api/lab/notifications/"+encodeURIComponent(activeRacePlayerId));if(labInviteToastCurrent_2027&&!(d.invites||[]).some(x=>x.id===labInviteToastCurrent_2027.id))closeLabInviteToast_2027();if(!labInviteToastCurrent_2027&&(d.invites||[]).length)renderLabInviteToast_2027(d.invites[0]);}catch(e){}
}
async function respondLabHomeInvite_2027(inviteId,decision){
 try{const d=await labRequest("/api/lab/invites/"+encodeURIComponent(inviteId)+"/"+decision,{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId})});closeLabInviteToast_2027();if(decision==="accept"){stopRaceInviteHomePolling_2027();const mission=experimentMissions.find(m=>m.id===d.room.missionId);if(!mission)return;const page=$("#experimentSimulationHost");if(!page){renderPage("experiment");}const host=$("#experimentSimulationHost");if(host)openExperimentWaitingRoom(d.room,true);}}catch(e){closeLabInviteToast_2027();alert(e.message);}
}
function renderRaceHomeInviteToast_2027(invite){
 closeRaceInviteToast_2027();
 raceInviteToastCurrent_2027=invite;
 const toast=document.createElement("section");toast.className="race-home-invite-toast";toast.setAttribute("role","dialog");toast.setAttribute("aria-label","Yarışma daveti");
 toast.innerHTML='<div class="race-home-invite-top"><div class="race-home-invite-symbol">✦</div><div class="race-home-invite-copy"><strong>'+escapeHTML(invite.fromName||"Arkadaşın")+'</strong><span>seni yarışma odasına davet ediyor.</span><small>Oda kodu: '+escapeHTML(invite.roomCode)+'</small></div><div class="race-invite-countdown"><svg viewBox="0 0 40 40" aria-hidden="true"><circle class="race-invite-countdown-track" cx="20" cy="20" r="16"></circle><circle class="race-invite-countdown-snake" cx="20" cy="20" r="16"></circle></svg><strong id="raceInviteCountdownValue">10</strong></div></div><div class="race-home-invite-actions"><button type="button" class="race-home-invite-accept" aria-label="Daveti kabul et">✓</button><button type="button" class="race-home-invite-decline" aria-label="Daveti iptal et">×</button></div>';
 document.body.appendChild(toast);
 toast.querySelector(".race-home-invite-accept").onclick=()=>respondRaceHomeInvite_2027(invite.id,"accept");
 toast.querySelector(".race-home-invite-decline").onclick=()=>respondRaceHomeInvite_2027(invite.id,"decline");
 const update=()=>{
  const remaining=Math.max(0,10-(Date.now()-Number(invite.createdAt||Date.now()))/1000);
  const value=toast.querySelector("#raceInviteCountdownValue");
  if(value)value.textContent=String(Math.ceil(remaining));
  const snake=toast.querySelector(".race-invite-countdown-snake");
  if(snake)snake.style.strokeDashoffset=String(100.53*(1-remaining/10));
  if(remaining<=0)closeRaceInviteToast_2027();
 };
 update();raceInviteToastTimer_2027=setInterval(update,100);
}
async function syncRaceHomeInvites_2027(){
 if(!getProfileName()||document.body.classList.contains("race-screen-open"))return;
 try{
  await registerLabProfile();
  const data=await raceRequest("/api/race/notifications/"+encodeURIComponent(activeRacePlayerId));
  if(raceInviteToastCurrent_2027){
   const stillPending=(data.invites||[]).some(invite=>invite.id===raceInviteToastCurrent_2027.id);
   if(!stillPending)closeRaceInviteToast_2027();
  }
  if(!raceInviteToastCurrent_2027&&(data.invites||[]).length)renderRaceHomeInviteToast_2027(data.invites[0]);
 }catch(error){/* Ana sayfa davet kontrolü başarısız olursa sessizce tekrar dene. */}
}
function stopRaceInviteHomePolling_2027(){
 if(raceInviteHomePollTimer_2027){clearInterval(raceInviteHomePollTimer_2027);raceInviteHomePollTimer_2027=null;}
}
function startRaceInviteHomePolling_2027(){
 stopRaceInviteHomePolling_2027();
 if(!getProfileName())return;
 syncRaceHomeInvites_2027();syncLabHomeInvites_2027();
 raceInviteHomePollTimer_2027=setInterval(()=>{syncRaceHomeInvites_2027();syncLabHomeInvites_2027();},1000);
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
    '<div class="race-participant-profile-details"><div class="race-profile-score"><span>YARIŞMA PUANI</span><strong>'+Number(player.score||0)+'</strong></div><button type="button" class="race-profile-add-friend" id="raceProfileAddFriend">Arkadaş Ekle</button></div>'+
    '<div class="race-participant-badges"><span class="race-participant-badges-title">KAZANILAN ROZETLER</span>'+((player.badges||[]).length?(player.badges||[]).map(b=>'<span class="race-participant-badge" title="'+escapeHTML(b.name)+'"><strong>'+escapeHTML(b.icon)+'</strong><small>'+escapeHTML(b.name)+'</small></span>').join(""):'<p class="race-participant-no-badges">Henüz kazanılmış rozet yok.</p>')+'</div>'+
    '<div class="race-participant-profile-hint">Katılımcının profilinde herkese açık olan bilgiler.</div>'+
    '</section>';
  document.body.appendChild(layer);
  const close=()=>{layer.remove();document.removeEventListener("keydown",onKey);};
  const onKey=event=>{if(event.key==="Escape")close();};
  layer.querySelector(".race-participant-profile-close").onclick=close;
  const addFriendButton=layer.querySelector("#raceProfileAddFriend");
  if(String(player.id)===String(activeRacePlayerId)){addFriendButton.disabled=true;addFriendButton.textContent="Bu sensin";}
  addFriendButton.addEventListener("click",async()=>{
    addFriendButton.disabled=true;
    try{
      await registerLabProfile();
      await labRequest("/api/lab/friends/by-id",{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId,friendId:player.id})});
      addFriendButton.textContent="İstek gönderildi";
    }catch(error){addFriendButton.disabled=false;addFriendButton.textContent=error.message;}
  });
  layer.addEventListener("click",event=>{if(event.target===layer)close();});
  document.addEventListener("keydown",onKey);
}
function showRaceInvitePicker_2027(roomCode){
  document.querySelector(".race-invite-picker-layer")?.remove();
  const layer=document.createElement("div");
  layer.className="race-invite-picker-layer";
  layer.innerHTML='<section class="race-invite-picker-card" role="dialog" aria-modal="true"><button class="race-invite-picker-close" type="button" aria-label="Kapat">×</button><h3>Arkadaşlarını davet et</h3><p>Bekleme odasına katılmaları için bir arkadaş seç.</p><div id="raceInviteFriendRows">Arkadaşlar yükleniyor…</div></section>';
  document.body.appendChild(layer);
  const close=()=>layer.remove();
  layer.querySelector(".race-invite-picker-close").onclick=close;
  layer.addEventListener("click",event=>{if(event.target===layer)close();});
  (async()=>{
    try{
      await registerLabProfile();
      const data=await labRequest("/api/lab/friends/"+encodeURIComponent(activeRacePlayerId));
      const rows=layer.querySelector("#raceInviteFriendRows");
      rows.innerHTML=data.friends.length?data.friends.map(friend=>'<div class="race-invite-friend-row"><span><strong>'+escapeHTML(friend.name)+'</strong><small>'+(friend.online?"Çevrimiçi":"Çevrimdışı")+'</small></span><button type="button" class="race-invite-plus" data-invite-friend="'+escapeHTML(friend.id)+'" aria-label="Davet et">＋</button></div>').join(""):'<p>Henüz arkadaşın yok. Önce arkadaş ekleyebilirsin.</p>';
      rows.querySelectorAll("[data-invite-friend]").forEach(button=>button.addEventListener("click",async()=>{
        button.disabled=true;
        try{await raceRequest("/api/race/rooms/"+encodeURIComponent(roomCode)+"/invite",{method:"POST",body:JSON.stringify({playerId:activeRacePlayerId,friendId:button.dataset.inviteFriend})});button.textContent="✓";button.classList.add("sent");}
        catch(error){button.disabled=false;alert(error.message);}
      }));
    }catch(error){const rows=layer.querySelector("#raceInviteFriendRows");if(rows)rows.textContent=error.message;}
  })();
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
    return '<div class="race-periodic-slot '+(p?"occupied":"empty")+'" style="grid-column:'+pos[0]+' !important;grid-row:'+pos[1]+' !important;'+(p?"--player-color:"+(p.color||"#7657E8"):"")+'"'+(p?' title="'+escapeHTML(p.name)+' · Profili görüntüle" role="button" tabindex="0" data-profile-player-id="'+escapeHTML(p.id)+'"':' title="Arkadaşlarını davet et" role="button" tabindex="0" data-empty-race-slot="'+index+'"')+'>'+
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
    node.querySelectorAll("[data-empty-race-slot]").forEach(tile=>{
      tile.addEventListener("click",()=>showRaceInvitePicker_2027(room.code));
      tile.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();showRaceInvitePicker_2027(room.code);}});
    });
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