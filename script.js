// ELEMENTS - ilk kapsamli prototip
const $ = (selector) => document.querySelector(selector);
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
const masses = {H:"1.008",He:"4.0026",Li:"6.94",Be:"9.0122",B:"10.81",C:"12.011",N:"14.007",O:"15.999",F:"18.998",Ne:"20.180",Na:"22.990",Mg:"24.305",Al:"26.982",Si:"28.085",P:"30.974",S:"32.06",Cl:"35.45",Ar:"39.948",K:"39.098",Ca:"40.078",Fe:"55.845",Cu:"63.546",Zn:"65.38",Br:"79.904",Ag:"107.868",I:"126.904",Ba:"137.327",Au:"196.967",Hg:"200.592",Pb:"207.2",U:"238.029"};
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
 return {z,name,symbol,group:pos[0],period:pos[1],mass:masses[symbol]||"Not added",category:category(z)};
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
 info:["08 / INFO","2026 to the Future","A project that starts with curiosity and looks toward bigger ideas."]
};
let selectedElement = elements[25];
let activeQuiz = null, quizIndex = 0, quizScore = 0, quizAnswered = false;
let cart = [];

function pageHeader(key){
 const p=pages[key];
 return `<div class="eyebrow">${p[0]}</div><h1 class="page-title">${p[1]}</h1><p class="page-description">${p[2]}</p>`;
}
function renderPage(key){
 if(key==="table") renderTable();
 else if(key==="experiment") renderExperiment();
 else if(key==="quiz") renderQuizHome(false);
 else if(key==="poster-quiz") renderQuizHome(true);
 else if(key==="calculator") renderCalculator();
 else if(key==="shop") renderShop();
 else if(key==="poster") renderPoster();
 else if(key==="info") renderInfo();
 document.querySelectorAll(".menu-item").forEach(b=>b.classList.toggle("active",b.dataset.page===key || (key==="element-detail" && b.dataset.page==="table")));
}
function renderTable(){
 content.innerHTML=`
 <div class="table-heading"><div><div class="eyebrow">ELEMENTS / 01</div><h1 class="page-title">Periodic Table</h1><p class="page-description">118 elements · Search, filter and select an element to explore its atomic structure.</p></div><div class="table-count">118 ELEMENTS</div></div>
 <section class="panel table-panel">
  <div class="toolbar table-toolbar">
   <input id="elementSearch" class="field" placeholder="Search element, symbol or atomic number..." aria-label="Search elements">
   <select id="categoryFilter" class="select" aria-label="Filter by category"><option value="">All categories</option>${[...new Set(elements.map(e=>e.category))].sort().map(c=>`<option>${c}</option>`).join("")}</select>
   <select id="periodFilter" class="select" aria-label="Filter by period"><option value="">All periods</option>${[1,2,3,4,5,6,7].map(n=>`<option value="${n}">Period ${n}</option>`).join("")}</select>
   <select id="groupFilter" class="select" aria-label="Filter by group"><option value="">All groups</option>${Array.from({length:18},(_,i)=>`<option value="${i+1}">Group ${i+1}</option>`).join("")}</select>
   <button class="btn secondary clear-filters" id="clearElementFilters">Reset</button>
  </div>
  <div class="legend compact-legend">
   ${[["Alkali metal","cat-alkali"],["Alkaline earth","cat-alkaline"],["Transition metal","cat-transition"],["Post-transition","cat-post"],["Metalloid","cat-metalloid"],["Nonmetal","cat-nonmetal"],["Halogen","cat-halogen"],["Noble gas","cat-noble"],["Lanthanide","cat-lanthanide"],["Actinide","cat-actinide"]].map(([n,c])=>`<span class="legend-item"><i class="dot ${c}"></i>${n}</span>`).join("")}
  </div>
  <div class="periodic-wrap"><div id="periodicGrid" class="periodic-grid"></div></div>
  <div class="table-footnote">Select an element to open its detailed profile. On smaller screens, swipe horizontally to view all 18 groups.</div>
  <div id="elementDetail" aria-live="polite"></div>
 </section>`;
 const grid=$("#periodicGrid");
 elements.forEach(e=>{
  const pos=positions[e.z]; if(!pos) return;
  const btn=document.createElement("button");
  btn.className=`element ${categoryClass(e.category)}`;
  btn.style.gridColumn=pos[0]; btn.style.gridRow=pos[1]; btn.dataset.z=e.z;
  btn.innerHTML=`<span class="num">${e.z}</span><span class="sym">${e.symbol}</span><span class="ename">${e.name}</span>`;
  btn.title=`${e.name} (${e.symbol})`; btn.setAttribute("aria-label",`${e.name}, ${e.symbol}, atomic number ${e.z}`);
  btn.addEventListener("click",()=>selectElement(e.z));
  grid.appendChild(btn);
 });
 ["elementSearch","categoryFilter","periodFilter","groupFilter"].forEach(id=>$("#"+id).addEventListener(id==="elementSearch"?"input":"change",filterElements));
 $("#clearElementFilters").onclick=()=>{["elementSearch","categoryFilter","periodFilter","groupFilter"].forEach(id=>$("#"+id).value="");filterElements();};
}
function selectElement(z){
 selectedElement=elements.find(e=>e.z===Number(z));
 document.querySelectorAll(".element").forEach(b=>b.classList.toggle("selected",Number(b.dataset.z)===selectedElement.z));
 renderElementDetail(selectedElement);
 const detail=$("#elementDetail");
 if(detail) detail.scrollIntoView({behavior:"smooth",block:"nearest"});
}
const orbitalOrder=[
 ["1s",2],["2s",2],["2p",6],["3s",2],["3p",6],["4s",2],["3d",10],["4p",6],
 ["5s",2],["4d",10],["5p",6],["6s",2],["4f",14],["5d",10],["6p",6],
 ["7s",2],["5f",14],["6d",10],["7p",6]
];
const orbitalExceptions={
 24:"[Ar] 3d⁵ 4s¹",29:"[Ar] 3d¹⁰ 4s¹",41:"[Kr] 4d⁴ 5s¹",42:"[Kr] 4d⁵ 5s¹",
 44:"[Kr] 4d⁷ 5s¹",45:"[Kr] 4d⁸ 5s¹",46:"[Kr] 4d¹⁰",47:"[Kr] 4d¹⁰ 5s¹",
  "46":"[Kr] 4d¹⁰",57:"[Xe] 5d¹ 6s²",58:"[Xe] 4f¹ 5d¹ 6s²",64:"[Xe] 4f⁷ 5d¹ 6s²",
 78:"[Xe] 4f¹⁴ 5d⁹ 6s¹", "79":"[Xe] 4f¹⁴ 5d¹⁰ 6s¹",89:"[Rn] 6d¹ 7s²",
 90:"[Rn] 6d² 7s²",91:"[Rn] 5f² 6d¹ 7s²",92:"[Rn] 5f³ 6d¹ 7s²",
 93:"[Rn] 5f⁴ 6d¹ 7s²",96:"[Rn] 5f⁷ 6d¹ 7s²",103:"[Rn] 5f¹⁴ 7s² 7p¹"
};
function orbitalConfiguration(z){
 if(orbitalExceptions[z]) return orbitalExceptions[z];
 let left=z, parts=[];
 for(const [orbital,capacity] of orbitalOrder){
  if(left<=0)break;
  const count=Math.min(left,capacity);parts.push(`${orbital}${"⁰¹²³⁴⁵⁶⁷⁸⁹"[count]}`);left-=count;
 }
 return parts.join(" ");
}
function relativeMass(e){return e.mass==="Not added"?"Veri eklenmemiş":`${e.mass} u`;}
function renderElementDetail(e){
 const block=$("#elementDetail");if(!block)return;
 const shellCounts=[];let remaining=e.z;[2,8,18,32,32,18,8].forEach(cap=>{if(remaining>0){const n=Math.min(cap,remaining);shellCounts.push(n);remaining-=n;}});
 const shellText=shellCounts.join(" · ");
 const blockName=e.z<=4?"s":e.z<=10?"p":e.z<=12?"s":e.z<=18?"p":e.z<=20?"s":e.z<=30?"d":e.z<=36?"p":e.z<=38?"s":e.z<=48?"d":e.z<=54?"p":e.z<=56?"s":e.z<=71?"f":e.z<=80?"d":e.z<=86?"p":e.z<=88?"s":e.z<=103?"f":e.z<=112?"d":"p";
 const state=[1,2,7,8,9,10,17,18,36,54,86,118].includes(e.z)?"Gas":[35,80].includes(e.z)?"Liquid":"Usually solid";
 const known={
  1:["Hydrogen is the lightest element and the most abundant element in the universe.","Stars use hydrogen as the main fuel in nuclear fusion. It is also a constituent of water and many compounds.","Nonmetal; diatomic gas (H₂)."],
  6:["Carbon forms an extraordinary range of stable compounds because it can form four covalent bonds.","It is central to organic chemistry, living systems, fuels, polymers and advanced materials such as graphene.","Nonmetal; allotropes include graphite and diamond."],
  7:["Nitrogen makes up most of Earth's atmosphere and is essential to proteins and nucleic acids.","It is used in ammonia and fertilizer production, food packaging and inert atmospheres.","Nonmetal; diatomic gas (N₂)."],
  8:["Oxygen is a reactive nonmetal and a major component of Earth's crust, oceans and atmosphere.","It is essential for aerobic respiration and is used in medicine, metallurgy and chemical production.","Nonmetal; diatomic gas (O₂)."],
  26:["Iron is a transition metal known for strength, magnetic behavior and multiple oxidation states.","It is foundational to steel, construction, machinery and transport; it is also essential in hemoglobin.","Transition metal; ferromagnetic at room temperature."],
  29:["Copper is an excellent electrical and thermal conductor and has been used for thousands of years.","It is used in wiring, electronics, heat exchangers, plumbing and alloys such as bronze and brass.","Transition metal; reddish metallic appearance."],
  79:["Gold is a dense, relatively unreactive precious metal with high electrical conductivity and corrosion resistance.","It is used in jewelry, electronics, specialized coatings and some medical and scientific applications.","Transition metal; native metal can occur in nature."],
  92:["Uranium is a heavy actinide whose isotopes are important in nuclear science and energy.","Its use is tightly regulated and requires specialized facilities, monitoring and safeguards.","Actinide; radioactive. No handling or experimentation outside licensed facilities."]};
 const detail=known[e.z]||[`${e.name} is element ${e.z} in the periodic table. Its chemical behavior is influenced by electron arrangement and periodic position.`,`The element is studied in chemistry, materials science and related fields. Its practical importance depends on physical properties, reactivity, abundance and cost.`,`${e.category}; ${state.toLowerCase()} under ordinary conditions (overview).`];
 const mass=e.mass==="Not added"?"Not available in this prototype":`${e.mass} u`;const valence=shellCounts.at(-1)||"—";
 block.innerHTML=`<section class="element-profile"><div class="profile-top"><button class="btn secondary" id="backToTable">← Back to periodic table</button><span class="profile-kicker">ELEMENT PROFILE · ${String(e.z).padStart(3,"0")}</span></div>
 <div class="profile-hero ${categoryClass(e.category)}"><div class="profile-atomic">${e.z}</div><div class="profile-symbol">${e.symbol}</div><div class="profile-name"><h2>${e.name}</h2><p>${e.category} · Period ${e.period??"—"} · Group ${e.group??"—"}</p></div></div>
 <div class="profile-section-heading"><span>01</span><div><h3>Fundamental properties</h3><p>Core identity and periodic position</p></div></div><div class="profile-grid">${[["Atomic number",e.z],["Chemical symbol",e.symbol],["Standard atomic mass",mass],["Group",e.group??"—"],["Period",e.period??"—"],["Block",`${blockName}-block`],["Element family",e.category],["Valence-shell electrons (simple model)",valence],["Shell distribution",shellText],["Typical state (overview)",state],["Element class","Chemical element"],["Periodic-table position",`Group ${e.group??"—"}, Period ${e.period??"—"}`]].map(([k,v])=>`<div class="profile-property"><span>${k}</span><strong>${v}</strong></div>`).join("")}</div>
 <div class="profile-columns"><article class="profile-info"><div class="profile-section-heading"><span>02</span><div><h3>Atomic structure</h3><p>How the atom is organized</p></div></div><p><strong>Protons:</strong> ${e.z}</p><p><strong>Electrons:</strong> ${e.z} in a neutral atom.</p><p><strong>Neutrons:</strong> depend on the isotope. Standard atomic mass is not a neutron count.</p><p><strong>Shell model:</strong> ${shellText}. This is a simplified introductory model, not a full orbital configuration.</p></article>
 <article class="profile-info"><div class="profile-section-heading"><span>03</span><div><h3>Importance and context</h3><p>What makes this element notable?</p></div></div><p>${detail[0]}</p><p>${detail[1]}</p><p>${detail[2]}</p></article></div>
 <div class="profile-section-heading"><span>04</span><div><h3>Chemical behavior and periodic trends</h3><p>How position helps predict properties</p></div></div><div class="profile-grid"><div class="profile-property"><span>Group relationship</span><strong>${e.group?`Elements in group ${e.group} can share patterns in valence-electron arrangement and chemistry.`:"Group position is not assigned in this table layout."}</strong></div><div class="profile-property"><span>Period relationship</span><strong>${e.period?`Period ${e.period} indicates the principal occupied shell level in the basic periodic model.`:"Period not assigned."}</strong></div><div class="profile-property"><span>Reactivity overview</span><strong>Reactivity depends on electron structure, bonding, conditions and the substances involved; category alone is not enough.</strong></div></div>
 <div class="profile-section-heading"><span>05</span><div><h3>Electron configuration</h3><p>Orbital arrangement and atomic mass</p></div></div>
 <div class="profile-grid orbital-grid">
  <div class="profile-property"><span>Relative atomic mass (Aᵣ)</span><strong>${relativeMass(e)}</strong></div>
  <div class="profile-property orbital-wide"><span>Orbital electron configuration · Aufbau approximation</span><strong class="orbital-value">${orbitalConfiguration(e.z)}</strong></div>
  <div class="profile-property"><span>Shell distribution</span><strong>${shellText}</strong></div>
 </div>
 <div class="profile-note"><strong>Scientific note:</strong> Orbital configurations are generated using the Aufbau filling order; some transition-metal and heavy-element configurations have known exceptions. The common exceptions included here are displayed explicitly. Atomic masses are only populated for selected elements in this prototype; missing values are labelled rather than estimated.</div><div class="toolbar profile-actions"><button class="btn" id="profileExperiment">Use in EXPERIMENT</button><button class="btn secondary" id="profileCalculator">Calculate with ${e.symbol}</button></div></section>`;
 $("#backToTable").onclick=()=>{renderTable();setTimeout(()=>document.querySelector(`[data-z="${e.z}"]`)?.scrollIntoView({block:"center",behavior:"smooth"}),0);};
 $("#profileExperiment").onclick=()=>{renderPage("experiment");$("#compoundInput").value=e.symbol;updateFormulaPreview();};
 $("#profileCalculator").onclick=()=>{renderPage("calculator");$("#formulaInput").value=e.symbol;calculateMolarMass();};
}
function filterElements(){
 const q=$("#elementSearch").value.trim().toLowerCase(),cat=$("#categoryFilter").value,period=$("#periodFilter").value,group=$("#groupFilter").value;
 document.querySelectorAll(".element").forEach(b=>{
  const e=elements[Number(b.dataset.z)-1];
  const match=(!q||e.name.toLowerCase().includes(q)||e.symbol.toLowerCase().includes(q)||String(e.z)===q)&&(!cat||e.category===cat)&&(!period||String(e.period)===period)&&(!group||String(e.group)===group);
  b.classList.toggle("dimmed",!match);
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
function renderExperiment(){
 content.innerHTML=`
 <div class="table-heading"><div><div class="eyebrow">ELEMENTS / 02</div><h1 class="page-title">AI Chemistry Lab</h1><p class="page-description">Build formulas, balance equations and explore the chemistry behind each reaction.</p></div><span class="ai-status"><i></i> SMART STUDY MODE</span></div>
 <div class="experiment-layout">
  <section class="panel experiment-panel">
   <div class="lab-heading"><div><div class="eyebrow">01 / FORMULA BUILDER</div><h2>Compound Builder</h2></div><span class="lab-icon">⌬</span></div>
   <p class="muted small">Choose elements and subscripts to assemble a chemical formula, or type one directly.</p>
   <div class="builder-workspace">
    <div class="builder-controls"><label class="form-label" for="builderIndex">Subscript</label><div class="index-row"><input id="builderIndex" class="field" type="number" min="1" max="99" value="1"><span class="index-hint">1 means no visible subscript</span></div><div class="form-label">Choose an element</div><div class="element-picker" id="elementPicker">${elements.slice(0,36).map(e=>`<button class="symbol-pick" data-symbol="${e.symbol}" title="${e.name} · ${e.z}">${e.symbol}</button>`).join("")}<button class="btn secondary" id="moreElements">All 118</button></div></div>
    <div class="builder-preview"><label class="form-label" for="compoundInput">Chemical formula</label><input id="compoundInput" class="field" placeholder="e.g. Ca(OH)2"><div class="formula-preview" id="formulaPreview">Formula preview</div><div class="toolbar"><button id="addCompound" class="btn">Add to reactants</button><button id="undoFormula" class="btn secondary">Undo</button><button id="clearFormula" class="btn secondary">Clear</button></div></div>
   </div>
  </section>
  <section class="panel">
   <div class="lab-heading"><div><div class="eyebrow">02 / REACTION ANALYSIS</div><h2>Reaction workspace</h2></div><span class="lab-icon">⚗</span></div>
   <label class="form-label" for="reactantsInput">Reactants</label><textarea id="reactantsInput" class="field reactants-field" rows="2" placeholder="Example: H2 + O2"></textarea>
   <div class="toolbar lab-actions"><button class="btn" id="analyzeReaction">Analyze & balance</button><button class="btn secondary" id="clearReaction">Clear workspace</button></div>
   <div id="reactionResult" aria-live="polite"></div>
  </section>
  <section class="panel study-assistant">
   <div class="lab-heading"><div><div class="eyebrow">03 / STUDY ASSISTANT</div><h2>Chemistry guide</h2></div><span class="assistant-tag">AI-READY</span></div>
   <p class="muted small">Ask a guided question about formulas, reaction types or balancing. This prototype provides built-in explanations; connecting a real AI model requires a secure server/API integration.</p>
   <div class="assistant-prompts"><button class="prompt-chip" data-question="How do I balance a chemical equation?">How to balance?</button><button class="prompt-chip" data-question="What is a synthesis reaction?">Synthesis reaction</button><button class="prompt-chip" data-question="What does a subscript mean in a formula?">Subscripts</button></div>
   <div class="assistant-chat" id="assistantChat"><div class="assistant-message">Hello! Choose a topic above and I’ll explain the chemistry step by step.</div></div>
   <form id="assistantForm" class="assistant-input-row"><input id="assistantQuestion" class="field" placeholder="Write a chemistry question..." autocomplete="off"><button class="btn" type="submit">Ask</button></form>
  </section>
 </div>`;
 let history=[];const bindPicker=()=>document.querySelectorAll(".symbol-pick").forEach(b=>b.onclick=()=>{const input=$("#compoundInput"),n=Math.max(1,Math.min(99,Number($("#builderIndex").value)||1));input.value+=b.dataset.symbol+(n>1?n:"");$("#builderIndex").value="1";updateFormulaPreview();input.focus();});bindPicker();
 $("#moreElements").onclick=()=>{$("#elementPicker").innerHTML=elements.map(e=>`<button class="symbol-pick" data-symbol="${e.symbol}" title="${e.name} · ${e.z}">${e.symbol}</button>`).join("");bindPicker();};
 $("#compoundInput").addEventListener("input",updateFormulaPreview);
 $("#addCompound").onclick=()=>{const f=$("#compoundInput").value.trim();if(!f)return;try{parseFormula(f);history.push(f);const r=$("#reactantsInput");r.value=r.value.trim()?r.value.trim()+" + "+f:f;$("#compoundInput").value="";updateFormulaPreview();}catch(e){showReactionMessage(e.message,"error");}};
 $("#undoFormula").onclick=()=>{const f=history.pop();if(!f)return;const r=$("#reactantsInput"),parts=normalizeFormulaList(r.value);parts.pop();r.value=parts.join(" + ");$("#compoundInput").value=f;updateFormulaPreview();};
 $("#clearFormula").onclick=()=>{$("#compoundInput").value="";updateFormulaPreview();};
 $("#analyzeReaction").onclick=analyzeReaction;
 $("#clearReaction").onclick=()=>{$("#reactantsInput").value="";$("#compoundInput").value="";history=[];updateFormulaPreview();$("#reactionResult").innerHTML="";};
 $("#reactantsInput").addEventListener("keydown",e=>{if(e.key==="Enter"&&(e.ctrlKey||e.metaKey)){e.preventDefault();analyzeReaction();}});
 const answerQuestion=q=>{
  const s=q.toLowerCase();let answer;
  if(s.includes("balanc"))answer="To balance an equation, count each type of atom on both sides. Change only the coefficients in front of formulas—not the subscripts inside formulas. Repeat until every element has the same atom count on both sides.";
  else if(s.includes("synthesis")||s.includes("birleş"))answer="A synthesis (combination) reaction is a reaction in which two or more reactants form one product. A general pattern is A + B → AB. The actual products depend on the substances and reaction conditions.";
  else if(s.includes("subscript")||s.includes("indis"))answer="A subscript tells how many atoms of the element immediately before it are present in one formula unit or molecule. For example, H₂O has two hydrogen atoms and one oxygen atom. A coefficient multiplies the entire formula.";
  else answer="I can help with formula writing, subscripts, reaction types and equation balancing. Try one of the suggested topics, or enter reactants in the Reaction workspace to see a balanced classroom example.";
  const chat=$("#assistantChat");chat.insertAdjacentHTML("beforeend",`<div class="user-message">${escapeHTML(q)}</div><div class="assistant-message">${answer}</div>`);chat.scrollTop=chat.scrollHeight;
 };
 $("#assistantForm").onsubmit=e=>{e.preventDefault();const q=$("#assistantQuestion").value.trim();if(!q)return;answerQuestion(q);$("#assistantQuestion").value="";};
 document.querySelectorAll(".prompt-chip").forEach(b=>b.onclick=()=>answerQuestion(b.dataset.question));
 updateFormulaPreview();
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
function renderQuizHome(isPoster){
 const key=isPoster?"poster-quiz":"quiz",qs=isPoster?posterQuestions:generalQuestions;
 content.innerHTML=pageHeader(key)+`<div class="panel"><div class="eyebrow">${isPoster?"POSTER KNOWLEDGE":"GENERAL CHEMISTRY"}</div><h2>${isPoster?"Lanthanides & Actinides":"Test Your Chemistry Knowledge"}</h2><p class="muted small">${qs.length} questions · Multiple choice · Explanations after each answer</p><button class="btn" id="startQuiz">Start quiz</button></div><div id="quizArea"></div>`;
 $("#startQuiz").onclick=()=>startQuiz(qs);
}
function startQuiz(qs){activeQuiz=qs;quizIndex=0;quizScore=0;quizAnswered=false;showQuestion();}
function showQuestion(){
 const area=$("#quizArea"),q=activeQuiz[quizIndex];
 area.innerHTML=`<div class="panel" style="margin-top:16px"><div class="quiz-top"><span>QUESTION ${quizIndex+1} / ${activeQuiz.length}</span><span>SCORE: ${quizScore}</span></div><div class="quiz-question">${q.q}</div><div class="answer-list">${q.a.map((a,i)=>`<button class="answer-option" data-answer="${i}">${String.fromCharCode(65+i)}. ${a}</button>`).join("")}</div><div id="answerFeedback"></div><button class="btn" id="nextQuestion" disabled>${quizIndex===activeQuiz.length-1?"See result":"Next question"}</button></div>`;
 document.querySelectorAll(".answer-option").forEach(b=>b.onclick=()=>answerQuestion(Number(b.dataset.answer)));
 $("#nextQuestion").onclick=()=>{quizIndex++;if(quizIndex<activeQuiz.length)showQuestion();else showQuizResult();};
}
function answerQuestion(choice){
 if(quizAnswered)return;quizAnswered=true;
 const q=activeQuiz[quizIndex];if(choice===q.c)quizScore++;
 document.querySelectorAll(".answer-option").forEach((b,i)=>{b.disabled=true;if(i===q.c)b.classList.add("correct");else if(i===choice)b.classList.add("wrong");});
 $("#answerFeedback").innerHTML=`<p class="small ${choice===q.c?"":"muted"}">${choice===q.c?"Correct!":"Not quite."} ${q.why}</p>`;
 $("#nextQuestion").disabled=false;
}
function showQuizResult(){
 $("#quizArea").innerHTML=`<div class="panel" style="margin-top:16px"><div class="eyebrow">QUIZ COMPLETED</div><h2>Your score: ${quizScore} / ${activeQuiz.length}</h2><p class="muted small">You have completed this quiz.</p><button class="btn" id="retryQuiz">Try again</button></div>`;
 $("#retryQuiz").onclick=()=>startQuiz(activeQuiz);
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

function renderPoster() {
  const posterURL = "https://sbsfilip.github.io/elements-byerdem/poster.webp";

  content.innerHTML = `
    ${pageHeader("poster")}

    <div class="panel poster-panel">
      <div class="poster-toolbar">
        <div>
          <div class="eyebrow">PROJECT POSTER</div>
          <h2>Lanthanides & Actinides</h2>
          <p class="muted small">
            Nadir Toprak & Radyoaktivite Elementleri
          </p>
        </div>

        <a class="btn"
           href="${posterURL}"
           target="_blank"
           rel="noopener">
          Posteri yeni sekmede aç
        </a>
      </div>

      <div style="width:100%; text-align:center;">
        <img
          class="poster-image"
          src="${posterURL}"
          alt="ELEMENTS kimya posteri"
          style="width:100%; height:auto; display:block;"
          onerror="this.style.display='none'; document.getElementById('posterError').style.display='block';"
        >

        <div id="posterError"
             style="display:none; padding:25px; color:#ff9999;">
          Poster yüklenemedi. Lütfen sayfayı yenileyin.
        </div>
      </div>
    </div>
  `;
}

// Navigation
document.querySelectorAll(".menu-item").forEach(button=>{
 button.addEventListener("click",()=>renderPage(button.dataset.page));
});

// Announcements: locally managed by the site owner in this browser.
const ANNOUNCEMENT_KEY="elements_by_erdem_announcements_v1";
function getAnnouncements(){try{return JSON.parse(localStorage.getItem(ANNOUNCEMENT_KEY)||"[]");}catch{return [];}}
function saveAnnouncements(items){localStorage.setItem(ANNOUNCEMENT_KEY,JSON.stringify(items));}
function renderAnnouncements(){
 const items=getAnnouncements(),list=$("#announcementList"),badge=$("#announcementBadge");
 badge.textContent=items.length;badge.hidden=!items.length;
 list.innerHTML=items.length?items.map((a,i)=>`<article class="announcement-card"><div class="announcement-meta">${new Date(a.date).toLocaleDateString("tr-TR")} · BY ERDEM</div><h3>${escapeHTML(a.title)}</h3><p>${escapeHTML(a.body).replace(/\n/g,"<br>")}</p><button class="announcement-delete" data-delete-announcement="${i}">Delete</button></article>`).join(""):`<div class="announcement-empty">No announcements yet.</div>`;
 list.querySelectorAll("[data-delete-announcement]").forEach(b=>b.onclick=()=>{const next=getAnnouncements();next.splice(Number(b.dataset.deleteAnnouncement),1);saveAnnouncements(next);renderAnnouncements();});
}
function initAnnouncements(){
 const drawer=$("#announcementDrawer"),toggle=$("#announcementToggle");
 renderAnnouncements();
 toggle.onclick=()=>{drawer.hidden=!drawer.hidden;toggle.setAttribute("aria-expanded",String(!drawer.hidden));if(!drawer.hidden)renderAnnouncements();};
 $("#closeAnnouncements").onclick=()=>{drawer.hidden=true;toggle.setAttribute("aria-expanded","false");};
 $("#publishAnnouncement").onclick=()=>{const title=$("#announcementTitle").value.trim(),body=$("#announcementBody").value.trim();if(!title||!body){alert("Please enter both a title and announcement.");return;}const items=getAnnouncements();items.unshift({title,body,date:new Date().toISOString()});saveAnnouncements(items);$("#announcementTitle").value="";$("#announcementBody").value="";renderAnnouncements();};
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
