
// Illustrative adult recipes. No live nutritional database, laboratory data or clinical validation.
const ingredientNames={
 radish:['Radis','Radishes'],egg:['Sauce · Œufs durs','Dressing · Hard-boiled eggs','oeuf egg'],vinegar:['Sauce · Vinaigre de cidre','Dressing · Cider vinegar'],mustard:['Sauce · Moutarde','Dressing · Mustard'],
 carrot:['Carottes','Carrots','carotte carrot'],lentil:['Lentilles vertes sèches','Dry green lentils','lentille lentil'],oil:['Huile d’olive','Olive oil','huile olive'],parsley:['Persil frais','Fresh parsley'],lemon:['Jus de citron','Lemon juice'],
 milk:['Lait en poudre','Milk powder','dairy lait écrémé'],squash:['Courge','Squash','pumpkin potiron potimarron'],water:['Eau','Water'],seeds:['Graines de courge','Pumpkin seeds'],apple:['Pommes','Apples','pomme apple'],cinnamon:['Cannelle','Cinnamon'],oats:['Flocons d’avoine','Rolled oats','gluten'],rice:['Riz','Rice'],mushroom:['Champignons','Mushrooms'],cheese:['Fromage à pâte dure sans présure animale','Vegetarian hard cheese','milk lait dairy'],onion:['Oignon','Onion'],butter:['Beurre','Butter','milk lait dairy']
};
const demoRecipes={
 lentils:{name:['Lentilles vertes et carottes rôties','Green lentils and roasted carrots'],type:1,time:50,prep:15,season:[2,3,4],base:[['carrot',80],['lentil',30],['oil',5],['parsley',2],['lemon',3]],allergens:[],textures:['regular','minced','puree'],nutr:[160,180,6,23,6],cost:.4019,
 text:['La douceur des carottes rôties, le fondant des lentilles et une pointe de citron au dernier moment.','Sweet roasted carrots and tender lentils, finished with a squeeze of lemon.'],
 tips:['Répartissez les carottes sur une seule couche. Trop serrées, elles cuisent à la vapeur au lieu de dorer.','Spread the carrots out in one layer. Crowded trays trap steam and prevent browning.'],
 steps:[['Préparer les légumes','Prepare the vegetables','Laver et parer les carottes, puis les couper en deux dans la longueur. Ciseler le persil.','Wash and trim the carrots, then halve them lengthways. Chop the parsley.'],['Cuire séparément','Cook separately','Rôtir les carottes avec une partie de l’huile. Cuire les lentilles à l’eau puis les égoutter.','Roast the carrots with some of the oil. Cook the lentils in water, then drain.'],['Assaisonner et dresser','Season and plate','Mélanger les lentilles avec le reste d’huile, le persil et le jus de citron. Ajouter les carottes.','Toss the lentils with the remaining oil, parsley and lemon juice. Add the carrots.']]},
 soup:{name:['Velouté de courge','Squash soup'],type:0,time:35,prep:10,season:[3,4],base:[['squash',140],['water',80],['oil',3],['seeds',3],['parsley',1]],allergens:[],textures:['regular'],nutr:[200,99,2,13,4],cost:.48,
 text:['Un velouté d’automne aux graines de courge torréfiées.','A smooth autumn soup topped with toasted pumpkin seeds.'],tips:['Réservez une partie du liquide pour ajuster le velouté avant le service.','Set aside some liquid to adjust the consistency before serving.'],steps:[['Préparer','Prepare','Peler et découper la courge. Cuire les dés dans l’eau.','Peel and dice the squash. Cook in water.'],['Mixer','Blend','Mixer avec l’huile. Ajouter les graines torréfiées et le persil au service.','Blend with the oil. Add the toasted seeds and parsley at service.']]},
 mushroom:{name:['Risotto aux champignons','Mushroom risotto'],type:1,time:40,prep:15,season:[1,3,4],base:[['mushroom',80],['rice',60],['water',170],['onion',15],['cheese',10],['butter',6],['parsley',2]],allergens:['milk'],textures:['regular'],nutr:[260,320,10,49,9],cost:1.32,
 text:['Des champignons dorés et un riz crémeux, liés au beurre et au fromage.','Sautéed mushrooms and creamy rice, finished with butter and cheese.'],tips:['Faire revenir les champignons par petites quantités pour préserver leur coloration.','Brown the mushrooms in small batches.'],steps:[['Faire revenir','Sauté','Dorer les champignons dans le beurre. Faire suer les oignons puis nacrer le riz.','Brown mushrooms in butter. Soften the onions, then stir in the rice until translucent.'],['Lier','Finish','Verser progressivement l’eau chaude. Incorporer champignons, fromage et persil.','Add hot water gradually. Fold in the mushrooms, cheese and parsley.']]},
 apple:{name:['Pommes au four','Baked apples'],type:2,time:45,prep:10,season:[1,2,3,4],base:[['apple',130],['oats',8],['cinnamon',.5],['water',15]],allergens:['gluten'],textures:['regular'],nutr:[125,101,1.5,21,1],cost:.38,
 text:['Une pomme fondante garnie de flocons d’avoine et parfumée à la cannelle.','Tender apples filled with rolled oats and scented with cinnamon.'],tips:['Choisissez des fruits de même calibre afin de régulariser la cuisson.','Choose similarly sized apples so they cook evenly.'],steps:[['Garnir','Fill','Laver et évider les pommes. Mélanger les flocons avec la cannelle et garnir les fruits.','Wash and core the apples. Fill with oats mixed with cinnamon.'],['Cuire','Bake','Ajouter un fond d’eau dans le plat et cuire au four jusqu’à ce que la chair soit tendre.','Add a little water to the dish and bake until the apples are tender.']]}
};
demoRecipes.veg={name:['Crudités et sauce aux œufs','Raw vegetables with egg dressing'],type:0,time:20,prep:20,season:[1,2,3],base:[['carrot',50],['radish',35],['egg',20],['mustard',2],['vinegar',4],['oil',6],['parsley',1]],allergens:['egg','mustard'],textures:['regular'],nutr:[118,118,3.5,6,8],cost:.59,
 text:['Carottes et radis croquants, servis avec une vinaigrette aux œufs durs et à la moutarde.','Crunchy carrots and radishes served with hard-boiled egg and mustard dressing.'],
 tips:['Présenter la sauce à part pour conserver le croquant des légumes.','Serve the dressing on the side to keep the vegetables crisp.'],
 steps:[['Tailler les légumes','Slice vegetables','Laver et tailler les carottes et les radis.','Wash and slice the carrots and radishes.'],['Préparer la sauce','Prepare the dressing','Écraser les œufs durs. Mélanger avec la moutarde, le vinaigre, l’huile et le persil.','Mash the hard-boiled eggs. Add mustard, vinegar, oil and parsley.']]};
const textureLabels=()=>({regular:t('Normale','Regular'),minced:t('Hachée','Minced'),puree:t('Mixée','Puréed')});
const enrichLabels=()=>({base:t('Sans enrichissement','Standard'),protein:t('Protéique','Protein'),energy:t('Énergétique','Energy'),both:t('Combiné','Combined')});
const allergenLabels=()=>({milk:t('Lait','Milk'),egg:t('Œufs','Eggs'),gluten:t('Gluten','Gluten'),mustard:t('Moutarde','Mustard')});
const dishTypes=()=>[t('Entrée','Starter'),t('Plat principal','Main course'),t('Dessert','Dessert')];
const cleanStr=s=>s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/œ/g,'oe').replace(/[’']/g,' ');
const freshSearch=()=>({q:'',texture:'',enrichment:'',omit:[],season:'',type:''});
let filters=freshSearch(), recState={id:'lentils',texture:'regular',enrichment:'base',qty:100};
function variation(id,texture,enrichment){
 const r=demoRecipes[id],milk=['protein','both'].includes(enrichment),oil=['energy','both'].includes(enrichment);
 const ingredients=r.base.map(([key,g])=>[key,g+(oil&&key==='oil'?12:0)]);
 if(milk)ingredients.push(['milk',16]);
 const allergens=r.allergens?[...r.allergens,...(milk?['milk']:[])]:null;
 const [weight,kcal,protein,carbs,fat]=r.nutr;
 const nutritional=[weight+16*milk+12*oil,kcal+57.6*milk+108*oil,protein+5.44*milk,carbs+8*milk,fat+.4*milk+12*oil];
 return {...r,id,texture,enrichment,ingredients,allergens,nutritional,milk,oil};
}
function matches(f){
 const words=cleanStr(f.q).split(/[\s,;]+/).filter(x=>x&&!['de','des','et','and','d','a','the'].includes(x));
 const hits=[];
 for(const [id,r] of Object.entries(demoRecipes)){
  if(f.season&&!r.season.includes(+f.season)||f.type!==''&&+f.type!==r.type)continue;
  const versions=[];
  for(const texture of r.textures){
    if(f.texture&&texture!==f.texture)continue;
    for(const extra of id==='lentils'?Object.keys(enrichLabels()):['base']){
      if(f.enrichment&&extra!==f.enrichment)continue;
      const v=variation(id,texture,extra);
      if(f.omit.length&&(!v.allergens||f.omit.some(a=>v.allergens.includes(a))))continue;
      const text=cleanStr([...r.name,...(id==='veg'?['sauce oeufs egg dressing']:[]),...v.ingredients.flatMap(([key])=>ingredientNames[key])].join(' '));
      if(words.every(w=>text.includes(w)))versions.push(v);
    }
  }
  if(versions.length)hits.push(versions[0]);
 }
 return hits;
}
function startSearch(q){filters={...freshSearch(),q};go('recipes')}
function makeOptions(obj,selected,any=''){return (any?`<option value="" ${selected===''?'selected':''}>${any}</option>`:'')+Object.entries(obj).map(([k,name])=>`<option value="${k}" ${k===String(selected)?'selected':''}>${name}</option>`).join('')}
function filterChange(key,value){filters[key]=value;updateSearch()}
function updateSearch(){
 const hits=matches(filters);
 el('result-count').textContent=`${hits.length} ${t(hits.length<2?'recette':'recettes',hits.length===1?'recipe':'recipes')}`;
 el('recipe-list').innerHTML=hits.length?hits.map(v=>`<button class="story" data-hit="${v.id}" onclick="openRecipe('${v.id}','${v.texture}','${v.enrichment}')"><span class="story-img">${photo(v.id,'')}<span class="tag">${dishTypes()[v.type]}</span></span>
 <span class="story-title">${t(...v.name)}${icon('ArrowUpRight',21)}</span><small>${v.id==='lentils'?t('Accès libre','Free'):t('Premium','Premium')} · ${v.time} min · ${textureLabels()[v.texture]} · ${enrichLabels()[v.enrichment]}</small><small>${v.allergens?.length?t('Allergènes déclarés','Listed allergens')+' · '+v.allergens.map(a=>allergenLabels()[a]).join(', '):t('Exemple de recette','Sample recipe')}</small></button>`).join(''):`<div class="empty"><h3>${t('Aucune variante ne correspond','No matching preparation')}</h3><p>${t('Aucune recette de cet exemple ne répond à tous vos critères. Les exclusions restent actives.','No sample recipe meets all your criteria. Your exclusions are still active.')}</p><button onclick="startSearch('')" class="textlink">${icon('RotateCcw',17)} ${t('Effacer les filtres','Clear filters')}</button></div>`;
}
function recipes(){
 const labels=[['texture',t('Texture','Texture'),textureLabels()],['enrichment',t('Enrichissement','Enrichment'),enrichLabels()],['type',t('Catégorie','Course'),dishTypes()],['season',t('Saison','Season'),{1:t('Printemps','Spring'),2:t('Été','Summer'),3:t('Automne','Autumn'),4:t('Hiver','Winter')}]];
 return `<section class="wrap innerpage collection"><div class="kicker">${t('Recettes et nutrition','Recipes and nutrition')}</div>
 <h1>${t('Le carnet de recettes','Recipe collection')}</h1><div class="finder">
 <form class="searchbox" role="search" onsubmit="event.preventDefault();updateSearch();el('result-count').focus()">${icon('Search')}<input type="search" id="search" aria-label="${t('Rechercher un ingrédient ou une recette','Search by ingredient or recipe')}" oninput="filterChange('q',this.value)" value="${safe(filters.q)}" placeholder="${t('Un ingrédient, une recette…','Ingredient or recipe…')}"><button class="square" aria-label="${t('Rechercher','Search')}">${icon('ArrowRight')}</button></form>
 <button class="textlink clearall" onclick="startSearch('')">${icon('RotateCcw',16)} ${t('Réinitialiser','Reset')}</button></div>
 <div class="filtergrid">${labels.map(([key,label,values])=>`<label>${label}<select id="filter-${key}" onchange="filterChange('${key}',this.value)">${makeOptions(values,filters[key],t(key==='enrichment'?'Tous':'Toutes','Any'))}</select></label>`).join('')}</div>
 <div class="allergen-filter" role="group" aria-label="${t('Exclure les allergènes','Exclude allergens')}"><b>${t('Exclure','Exclude')}</b>${Object.entries(allergenLabels()).map(([val,label])=>`<label><input type="checkbox" id="omit-${val}" ${filters.omit.includes(val)?'checked':''} onchange="filterChange('omit',this.checked?[...filters.omit,'${val}']:filters.omit.filter(x=>x!=='${val}'))">${label}</label>`).join('')}</div>
 <p class="note">${t('Recherche sur les ingrédients déclarés de chaque variante. Exemples fictifs, sans validation des allergènes ni des contacts croisés.','Search checks the listed ingredients of each preparation. Sample data only. Allergens and cross-contact have not been verified.')}</p>
 <div class="section-line"><h2 tabindex="-1" role="status" id="result-count"></h2><span></span></div><div class="trio" id="recipe-list"></div>
 </section>`
}


function openRecipe(id='lentils',texture='regular',enrichment='base',qty=100){
 recState={id,texture,enrichment:enrichment||'base',qty};go('recipe')
}
function setVariant(key,value){
 recState[key]=value;paint();el('variant-'+key)?.focus({preventScroll:true})
}
function setQty(val){
 const raw=String(val),valid=/^\d{1,5}$/.test(raw)&&Number(raw)>0;
 el('quant-error').textContent=valid?'':t('Saisissez un nombre entier de 1 à 99 999.','Enter a whole number from 1 to 99,999.');
 el('portion-qty').setAttribute('aria-invalid',String(!valid));
 el('print-tech').disabled=!valid;
 el('qty-output').hidden=!valid;
 if(!valid)return;
 recState.qty=Number(raw);
 el('qty-output').innerHTML=quantityTable(variation(recState.id,recState.texture,recState.enrichment));
}
function showG(n){return n>=1000?num(n/1000,4)+' kg':num(n,2)+' g'}
function quantityTable(v){
 const q=recState.qty;
 return `<div class="sheet-heading"><h2>${t('Ingrédients','Ingredients')}</h2><b>${num(q)} ${t(q===1?'portion':'portions',q===1?'serving':'servings')}</b></div>
 <table><thead><tr><th>${t('Produit','Ingredient')}</th><th>${t('Net / part','Net / serving')}</th><th>${t('Net total','Net total')}</th><th>${t('Brut total','Gross total')}</th></tr></thead><tbody>${v.ingredients.map(([key,g])=>`<tr><th scope="row">${t(...ingredientNames[key].slice(0,2))}</th><td>${showG(g)}</td><td>${showG(g*q)}</td><td>${showG(g*q*(key==='carrot'?1.25:1))}</td></tr>`).join('')}</tbody></table>
 <p class="note">${t('Poids servi indicatif','Illustrative served weight')} · ${showG(v.nutritional[0])} ${t('par personne','per diner')} · ${showG(v.nutritional[0]*q)} ${t('au total','in total')}. ${['lentils','veg'].includes(v.id)?t('Perte estimée au parage des carottes de 20 %.','Assumed carrot trimming loss of 20%.'):t('Pertes de préparation non renseignées.','Preparation losses have not been entered.')}</p>`;
}
function nutrientTable(v){
 const labels=[t('Énergie (kcal)','Energy (kcal)'),t('Protéines (g)','Protein (g)'),t('Glucides (g)','Carbohydrate (g)'),t('Lipides (g)','Fat (g)')];
 return `<h2>${t('Repères nutritionnels','Nutrition at a glance')}</h2>
 <table><thead><tr><th>${t('Apport','Nutrient')}</th><th>100 g</th><th>${t('Portion','Serving')}</th>${v.id==='lentils'?`<th>${t('Repas','Meal')}</th>`:''}</tr></thead><tbody>${labels.map((label,i)=>`<tr><th scope="row">${label}</th><td>${num(100*v.nutritional[i+1]/v.nutritional[0])}</td><td>${num(v.nutritional[i+1])}</td>${v.id==='lentils'?`<td>${num(v.nutritional[i+1]+demoRecipes.soup.nutr[i+1]+demoRecipes.apple.nutr[i+1])}</td>`:''}</tr>`).join('')}</tbody></table>
 <p class="note">${t('Exemple chiffré fictif, sans connexion à Ciqual. Micronutriments non renseignés.','Illustrative values only. No Ciqual connection. Micronutrients unavailable.')} ${v.id==='lentils'?t('Repas avec velouté de courge et pomme au four.','Meal includes squash soup and a baked apple.'):''}</p>`
}
function recipePage(){
 const {id,texture,enrichment,qty}=recState;
 const v=variation(id,texture,enrichment);
 const name=t(...v.name), free=appState.plan==='free',hero=id==='lentils',preview=free&&!hero;
 const title=textureLabels()[texture]+' · '+enrichLabels()[enrichment];
 const milk=v.milk;
 const extras=[milk?t('16 g de lait en poudre','16 g milk powder'):'',v.oil?t('12 g d’huile supplémentaires','12 g extra oil'):''].filter(Boolean).join(' + ');
 const excludes=v.allergens.filter(a=>filters.omit.includes(a)).map(a=>allergenLabels()[a]);
 return `<article class="wrap recipe-page">
 <div class="rp-top no-print"><button class="textlink" onclick="go('recipes')">${icon('ArrowLeft',17)} ${t('Toutes les recettes','All recipes')}</button><button class="textlink" onclick="proPanel()">${icon('UserRound',17)}${free?t('Accès libre','Free access'):appState.plan==='personal'?t('Individuel','Individual'):t('Cuisine collective','Kitchen profile')}</button></div>
 <div class="rp-intro"><figure class="rp-figure">${photo(id,name,'rp-photo')}${texture!=='regular'||enrichment!=='base'?`<figcaption>${t('Illustration de la version standard','Illustration of the standard recipe')}</figcaption>`:''}</figure><div class="rp-summary"><div class="kicker">${dishTypes()[v.type]} · ${t('Fiche d’exemple','Sample recipe')}</div>
 <h1>${name}</h1><p class="rp-desc">${t(...v.text)}</p>
 <div class="rp-meta"><span>${icon('Clock',17)} ${v.time} min</span><span>${icon('Leaf',17)}${v.allergens.some(a=>['milk','egg'].includes(a))?t('Végétarien','Vegetarian'):t('100 % végétal','Plant-based')}</span><span>${icon('Users',17)} ${t('Adultes','Adults')}</span></div>
 ${hero?`<div class="rp-selects no-print"><label>${t('Texture','Texture')}<select id="variant-texture" onchange="setVariant('texture',this.value)">${makeOptions(textureLabels(),texture)}</select></label><label>${t('Enrichissement','Enrichment')}<select id="variant-enrichment" onchange="setVariant('enrichment',this.value)">${makeOptions(enrichLabels(),enrichment)}</select></label></div>`:''}
 <div class="rp-print-label"><b>${title}</b></div>
 <p class="rp-alert" role="status"><b>${t('Allergènes','Allergens')}</b> · ${v.allergens.length?v.allergens.map(x=>allergenLabels()[x]).join(', '):t('Aucun indiqué dans cet exemple','None listed in this example')} ${excludes.length?`<strong>${t('Cette variante contient un ingrédient exclu','This preparation contains an excluded ingredient')} · ${excludes.join(', ')}</strong>`:''}</p>
 ${hero?`<div class="no-print"><button class="btn" onclick="openScenario()">${t('Préparer le service','Plan the service')} ${icon('ArrowRight',18)}</button><small class="rp-case">${t('Cas pratique distinct · 115 convives','Separate demo · 115 diners')}</small></div>`:''}
 </div></div>
 <p class="rp-notice">${icon('Info',18)} ${t('Données de démonstration. Vérifier les ingrédients, les contacts croisés et les textures avec les professionnels de l’établissement avant tout usage.','Demonstration only. Ingredients, cross-contact and textures require review by qualified staff before use.')}</p>
 ${preview?`<div class="greenband"><div><h2>${t('Aperçu de la recette','Recipe preview')}</h2><p>${t('Essayez le profil individuel pour consulter la fiche complète.','Try the individual profile to see the complete sheet.')}</p></div><button class="btn" onclick="setPlan('personal')">${t('Essayer le profil individuel','Try individual access')}${icon('ArrowRight')}</button></div>`:`
 <div class="rp-toolbar no-print">${free?`<div><b>${t('Recette en accès libre','Free recipe')}</b><p>${t('Référence pour 100 convives','Reference quantities for 100 diners')}</p></div><button class="btn secondary" onclick="setPlan('personal')">${icon('SlidersHorizontal',17)} ${t('Adapter les quantités','Scale quantities')}</button>`:`<label class="qtylabel">${t('Convives','Diners')}<input id="portion-qty" type="number" step="1" min="1" max="99999" inputmode="numeric" aria-describedby="quant-error" value="${qty}" oninput="setQty(this.value)"></label><div class="qtyshort">${[1,100,115].map(n=>`<button onclick="el('portion-qty').value=${n};setQty(${n})">${n}</button>`).join('')}</div><button class="btn secondary" id="print-tech" onclick="window.print()">${icon('Printer',17)}${t('Imprimer / PDF','Print / PDF')}</button>`}</div>
 <div id="quant-error" role="alert"></div>
 ${extras?`<div class="rp-added" role="status"><b>${t('Ajout par portion','Per serving addition')} · ${extras}</b><br>${t('Écart à texture identique','Change for the same texture')} · +${num(v.nutritional[2]-v.nutr[2])} g ${t('de protéines','protein')} · +${num(v.nutritional[1]-v.nutr[1])} kcal.</div>`:''}
 <div class="rp-columns"><div><div id="qty-output">${quantityTable(v)}</div><div class="nutrition">${nutrientTable(v)}</div></div>
 <div><h2>${t('Préparation','Preparation')}</h2>
 ${v.steps.map(([fr,en,detailFr,detailEn],i)=>`<div class="rp-step"><span>0${i+1}</span><div><b>${t(fr,en)}</b><p>${t(detailFr,detailEn)}</p></div></div>`).join('')}
 ${texture!=='regular'?`<p class="rp-alert">${t('Adaptation de texture à valider sur site. Cette fiche présente la méthode de base uniquement.','Texture adaptation requires on-site validation. This sheet shows the base method only.')}</p>`:''}
 <div class="rp-tips"><h3>${icon('ChefHat',25)} ${t('L’astuce du chef','Chef’s tip')}</h3><p>${t(...v.tips)}</p></div>
 <p class="note">${t('Préparation','Preparation')} · ${v.prep} min &nbsp; ${t('Cuisson','Cooking')} · ${v.time-v.prep} min</p>
 <p class="note">${t('Coût indicatif par portion','Sample cost per serving')} · ${new Intl.NumberFormat(t('fr-FR','en-IE'),{currency:'EUR',style:'currency'}).format(v.cost+16*milk*.0097+12*v.oil*.0139)}</p></div>
 </div>`}
 <div class="rp-next no-print"><button class="textlink" onclick="go('training')">${t('Explorer les formations','Explore training')} ${icon('ArrowRight',17)}</button></div>
 </article>`
}
function openScenario(){
 panel(t('Déjeuner pour 115 convives','Lunch for 115 diners'),`<p>${t('Cet exemple de cuisine collective comprend 90 portions normales, 10 hachées et 15 mixées. Sur les 115 portions, 20 sont enrichies avec du lait en poudre.','This kitchen example includes 90 regular, 10 minced and 15 puréed portions. Of the 115 portions, 20 are enriched with milk powder.')}</p>
 <p class="rp-alert">${t('Allergène · Lait. Ce cas pratique ne reprend pas vos filtres ni vos quantités personnelles.','Allergen · Milk. This separate example does not use your search filters or personal quantities.')}</p>
 <button class="btn" onclick="setPlan('kitchen')">${t('Ouvrir la simulation','Open simulation')} ${icon('ArrowRight',17)}</button>`)
}

