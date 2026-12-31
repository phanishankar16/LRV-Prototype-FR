
const appState={route:'home',lang:'fr',large:false,contrast:false,plan:'free'};
const t=(fr,en)=>appState.lang==='en'?en:fr;
const num=(value,digits=2)=>Number(value).toLocaleString(t('fr-FR','en-GB'),{maximumFractionDigits:digits});
const safe=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function photo(id,alt,cls=''){return `<img class="${cls}" data-photo="${id}" src="${images[id]}" alt="${safe(alt)}">`}
function icon(name,size=20){return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">${iconPaths[name]||''}</svg>`}
function artichoke(){
  const petals=`<path d="M24 44Q8 42 5 25Q12 25 18 31M8 25Q4 17 7 11Q14 13 19 20M11 12Q12 7 17 4Q20 6 22 11M14 28Q11 23 12 16Q21 19 24 27M15 37Q10 34 8 29M8 14L10 21M16 20L18 25M14 8L16 13M17 35Q11 32 6 26M19 41Q15 40 12 37"/><path d="M24 53L21 53L22 44"/>`;
  return `<svg class="artichoke" viewBox="0 0 48 56" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${petals}<g transform="translate(48 0) scale(-1 1)">${petals}</g><path d="M17 18Q18 12 24 9Q30 13 31 18M19 6L24 1L29 6M21 19L24 14L27 19M24 44Q11 37 24 26Q37 37 24 44Z" fill="var(--paper)"/><path d="M24 31L24 41M21 35L23 40M27 35L25 40" stroke-width="1.1"/></svg>`
}
function wordmark(){return `<a href="#home" class="wordmark" aria-label="Le Référentiel Végétal">${artichoke()}<span>Le Référentiel<br>Végétal</span></a>`}
function navItems(){return [['home',t('Accueil','Home')],['recipes',t('Recettes','Recipes')],['training',t('Formations','Training')],['resources',t('Ressources','Resources')]]}
function topBar(){
  const active=({recipe:'recipes',lesson:'training',programme:'training',guide:'resources',booklet:'resources'})[appState.route]||appState.route;
  return `<a class="skip" href="#content" onclick="event.preventDefault();el('content').focus()">${t('Aller au contenu','Skip to content')}</a><header class="top"><div class="wrap topline">${wordmark()}
    <nav class="navdesk">${navItems().map(([key,name])=>`<a href="#${key}" ${active===key?'aria-current="page"':''}>${name}</a>`).join('')}</nav>
    <div class="head-tools">
    <button class="square search-shortcut" onclick="openSearch()" aria-label="${t('Rechercher','Search')}">${icon('Search',21)}</button>
    <button class="language" onclick="languagePanel()" aria-label="${t('Choisir la langue','Choose language')}">${appState.lang.toUpperCase()} ${icon('ChevronDown',15)}</button>
    <button class="btn pro" onclick="proPanel()">${icon('UserRound',17)}${t('Espace pro','Pro area')}</button>
    <button class="square mobile-nav" onclick="navPanel()" aria-label="Menu">${icon('Menu',25)}</button>
    </div></div><nav class="mobile-routes">${navItems().slice(1).map(([key,name])=>`<a href="#${key}">${name}</a>`).join('')}</nav></header>`
}
function footer(){
 return `<footer class="bottom"><div class="wrap"><div class="footline">${wordmark()}<div class="footlinks"><button onclick="go('guide')">${t('Guide gratuit','Free guide')}</button><button onclick="go('direction')">${t('Direction artistique','Visual direction')}</button><button onclick="languagePanel()">${icon('Accessibility',17)}${t('Affichage et langue','Display and language')}</button></div></div>
 <p>${t('Prototype de travail · Contenus et chiffres fictifs, sans validation professionnelle. Aucune donnée transmise.','Review prototype · Illustrative content and figures without professional validation. No data is sent.')}</p></div></footer>`
}
const el=id=>document.getElementById(id);
let toastTimer;
function toast(msg){el('toast').textContent=msg;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el('toast').textContent='',4300)}
function panel(title,inner){
 const node=el('panel');
 node.innerHTML=`<div class="panel-head"><h2 id="dialog-title">${title}</h2><button class="square" aria-label="${t('Fermer','Close')}" onclick="dismiss()">${icon('X',24)}</button></div>${inner}`;
 if(!node.open)node.showModal()
}
function dismiss(){el('panel').close()}
el('panel').addEventListener('click',e=>{if(e.target===el('panel')){const r=el('panel').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()}})
function navPanel(){
 panel('Menu', `<div class="menu-stack">${navItems().concat([['guide',t('Le guide gratuit','Free guide')]]).map(([key,name])=>`<button onclick="go('${key}')">${name}${icon('ArrowRight')}</button>`).join('')}<button onclick="languagePanel()">${t('Affichage et langue','Display and language')}${icon('Accessibility')}</button>
 <button onclick="proPanel()">${t('Espace pro','Pro area')}${icon('UserRound')}</button></div>`)
}
function languagePanel(){
 panel(t('Affichage et langue','Display and language'),`<div class="menu-stack">
 ${[['fr','Français'],['en','English']].map(([val,label])=>`<button onclick="setLanguage('${val}')" lang="${val}" aria-pressed="${val===appState.lang}">${label}${val===appState.lang?icon('Check'):''}</button>`).join('')}
 ${[['large',t('Texte agrandi','Larger text')],['contrast',t('Contraste élevé','High contrast')]].map(([key,title])=>`<button onclick="toggleMode('${key}')" aria-pressed="${appState[key]}">${title}<span class="toggle">${appState[key]?t('Oui','On'):t('Non','Off')}</span></button>`).join('')}</div>`)
}
function setLanguage(lang){appState.lang=lang;dismiss();paint()}
function toggleMode(key){appState[key]=!appState[key];document.documentElement.classList.toggle(key,appState[key]);languagePanel();el('panel').querySelectorAll('[aria-pressed]')[key==='large'?2:3].focus()}
function proPanel(){
 const options=[
 ['free',t('Visiteur','Visitor'),t('Une recette sur cinq en accès libre pour 100 convives.','One in five recipes available free for 100 diners.')],
 ['personal',t('Abonnement individuel','Individual subscription'),t('Adapter les quantités et imprimer une fiche technique.','Scale ingredients and print a technical sheet.')],
 ['kitchen',t('Cuisine collective','Institutional kitchen'),t('Préparer le déjeuner pour 115 convives, le menu et le brouillon de commande.','Plan the 115-person lunch, the menu and a draft order.')]];
 panel(t('Espace pro','Pro area'),`<p class="panel-note">${t('Choisissez un profil de démonstration. Aucun compte ni paiement réel.','Choose a demonstration profile. No live accounts or payments.')}</p><div class="menu-stack">${options.map(([key,name,note])=>`<button onclick="setPlan('${key}')"><span><b>${name}</b><small>${note}</small></span>${icon('ArrowRight')}</button>`).join('')}</div><p class="panel-note">${t('Le projet prévoit 20 % de recettes en libre accès. Les formations sont vendues séparément.','The planned free collection covers 20% of recipes. Training is sold separately.')}</p>`)
}
function setPlan(plan){
 appState.plan=plan;dismiss();
 if(plan==='kitchen'){
    if(JSON.stringify([svc.total,svc.minced,svc.puree,...svc.enriched])!=='["115","10","15","10","5","5"]'||svc.supply.some((r,i)=>r.packs!==null||+r.stock!==svcIngredients[i][4]||+r.delivery!==svcIngredients[i][5])){
    panel(t('Reprendre le service ?','Resume service?'),`<div class="menu-stack"><button onclick="go('service')">${t('Reprendre mes modifications','Continue with my edits')}${icon('ArrowRight')}</button><button onclick="resetService();go('service')">${t('Rétablir l’exemple de 115 convives','Reset the 115-person example')}${icon('RotateCcw')}</button></div>`);return}
    go('service');return
 }
 if(plan==='free')openRecipe('lentils','regular',false,100);
 else if(appState.route==='recipe'){paint();toast(t('Profil individuel activé','Individual profile enabled'))}
 else openRecipe('lentils','regular',false,115)
}
function openSearch(){
 panel(t('Chercher une recette','Find a recipe'),`<form class="quick-search" onsubmit="event.preventDefault();startSearch(this.query.value)"><label for="quick-q">${t('Recette ou ingrédient','Recipe or ingredient')}</label><div class="searchbox">${icon('Search')}<input autofocus autocomplete="off" id="quick-q" name="query" placeholder="${t('Lentilles, carotte, pomme…','Lentils, carrots, apple…')}"><button class="square" type="submit" aria-label="${t('Rechercher','Search')}">${icon('ArrowRight')}</button></div></form>
 <div class="menu-stack">${[t('Lentilles','Lentils'),t('Courge','Squash'),t('Champignons','Mushrooms')].map(q=>`<button onclick="startSearch('${q}')">${q}${icon('ArrowUpRight',17)}</button>`).join('')}</div>`)
}
function home(){
 const features=[
   ['soup',t('Recette de saison','Seasonal recipe'),t('Velouté de courge aux graines torréfiées','Squash soup with toasted seeds'),"openRecipe('soup')",t('Entrée · 35 min','Starter · 35 min')],
   ['chef',t('Formation','Training'),t('Cuisiner végétal pour 100 convives','Plant-based cooking for 100'),"trn.course=0;trn.enquiry=false;go('programme')",t('Atelier sur site et cours en ligne','On-site workshop and online lessons')],
   ['veg',t('Ressource','Resource'),t('De la saison au menu','From harvest to menu'),"go('resources')",t('Saisonnalité et approvisionnement','Seasonal sourcing')]];
 return `<div class="wrap">
 <section class="hero"><div class="hero-copy">
 <div class="kicker">${t('Cuisine et nutrition','Cooking and nutrition')}</div>
 <h1>${t('Le <em>végétal</em> en <br>restauration <br>collective<span>.</span>','<em>Plant-based</em> <br>cooking for <br>institutions<span>.</span>')}</h1>
 <p>${t('Des recettes pour 100 convives, des repères nutritionnels et des formations pour les équipes de cuisine et de soin.','Recipes for 100 diners, nutrition resources and practical training for kitchen and care teams.')}</p>
 <div class="actions"><a class="btn" href="#recipes">${t('Explorer les recettes','Explore recipes')} ${icon('ArrowRight',18)}</a><a href="#training" class="btn secondary">${t('Nos formations','Our courses')}</a></div>
 </div>
 <button class="hero-art" onclick="openRecipe('lentils')">
 ${photo('lentils',t('Lentilles vertes et carottes rôties','Green lentils and roasted carrots'))}
 <span class="caption"><span><small>${t('Recette du moment','Featured recipe')}</small><strong>${t('Lentilles vertes et carottes rôties','Green lentils and roasted carrots')}</strong></span><i>${icon('ArrowUpRight',23)}</i></span></button></section>
 <section class="features"><div class="section-line"><h2>${t('À la une','In focus')}</h2><span></span></div><div class="trio">${features.map(([id,tag,title,action,description])=>`<button class="story" onclick="${action}"><span class="story-img">${photo(id,'')}<span class="tag">${tag}</span></span><span class="story-title">${title}${icon('ArrowUpRight',22)}</span><small>${description}</small></button>`).join('')}</div></section>
 <section class="greenband"><div><div class="eyebrow">${t('Démonstration · Cas pratique','Demonstration · Scenario')}</div><h2>${t('Un déjeuner pour 115 convives','Lunch for 115 diners')}</h2><p>${t('Répartissez les portions, imprimez le menu et estimez les achats du plat principal.','Split portions, print the menu and estimate purchases for the main course.')}</p></div><button class="btn" onclick="setPlan('kitchen')">${t('Préparer le service','Plan the service')}${icon('ArrowRight')}</button></section>
 <section class="book-promo"><div class="mini-book">${artichoke()}<strong>Plus de végétal<br>au menu</strong></div><div><div class="eyebrow">${t('Guide gratuit','Free guide')}</div><h2>Plus de végétal au menu</h2><p>${t('Trois gestes à essayer en cuisine avec votre équipe.','Three practical tips to try with your kitchen team.')}</p><button class="textlink" onclick="go('guide')">${t('Découvrir le guide','Explore the guide')}${icon('ArrowRight',18)}</button></div></section>
 </div>`
}
function resources(){
 const entries=[
 [t('Saisonnalité','Seasonality'),t('De la saison au menu','From harvest to menu'),t('Pour préparer le menu du jour, distinguez la période de récolte, la disponibilité chez le fournisseur et l’origine du lot. Exemple du projet : la pomme peut être proposée toute l’année, même hors récolte.','When planning a menu, distinguish harvest season, supplier availability and batch origin. The project treats apples as available all year, even outside harvest season.'),'',''],
 [t('Données nutritionnelles','Nutrient data'),t('Lire une fiche Ciqual','Reading a Ciqual record'),t('Les teneurs sont exprimées pour 100 g de partie comestible. Une valeur manquante reste inconnue. Elle ne vaut pas zéro. Les données de ce prototype sont fictives.','Values refer to 100 g of edible food. A missing value is unknown and cannot be read as zero. Prototype data are illustrative.'),'ANSES · Ciqual 2025','https://ciqual.anses.fr/'],
 [t('Information alimentaire','Food information'),t('Allergènes et variantes','Allergens and variations'),t('Examinez les ingrédients de la version servie, y compris la sauce et les ajouts. Les risques de contact croisé se vérifient séparément avec l’équipe sur place.','Review the ingredients in the version being served, including sauces and additions. Check cross-contact risks separately with the local team.'),t('Commission européenne','European Commission'),'https://food.ec.europa.eu/food-safety/campaign-2026/allergies_en'],
 [t('Repères professionnels','Professional guidance'),t('Textures et niveaux IDDSI','Textures and IDDSI levels'),t('Les niveaux des boissons et des aliments sont distincts. Le choix d’une texture dans la maquette ne constitue ni une prescription ni une validation.','Drink and food levels are separate. Selecting a texture in the prototype does not prescribe or validate it.'),'IDDSI','https://www.iddsi.org/standards/framework'],
 [t('Restauration collective','Institutional catering'),t('EGAlim et achats durables','EGAlim and sustainable purchasing'),t('Retrouvez les ressources sur les achats et les démarches de télédéclaration sur la plateforme publique ma cantine.','Explore purchasing and reporting resources on the French public platform ma cantine.'),'ma cantine','https://ma-cantine.agriculture.gouv.fr/']];
 return `<div class="wrap innerpage"><div class="kicker">${t('Bibliothèque','Library')}</div><h1>${t('Ressources et repères','Resources and guidance')}</h1><div class="resource-grid">${photo('veg',t('Légumes de saison','Seasonal vegetables'))}<div>${entries.map(([tag,name,body,source,url],idx)=>`<details ${idx===0?'open':''}><summary><span><small class="eyebrow">${tag}</small>${name}</span>${icon('ChevronDown')}</summary><p>${body}</p>${url?`<a href="${url}" target="_blank" rel="noreferrer" class="textlink">${source} ${icon('ArrowUpRight',16)}</a>`:`<a href="#recipes" class="textlink">${t('Voir les recettes','Browse recipes')} ${icon('ArrowRight',17)}</a>`}</details>`).join('')}</div></div><p class="note">${t('Sélection de démonstration à relire avant publication. Les liens externes nécessitent Internet.','Sample selection for editorial review. External links require internet access.')}</p></div>`
}
function direction(){
 return `<section class="wrap innerpage mood"><div class="kicker">${t('Proposition à valider','For review')}</div><h1>${t('Direction artistique','Visual direction')}</h1><p class="lede">${t('Des légumes de saison, des gestes précis et la lumière naturelle d’une cuisine en activité.','Seasonal vegetables, precise gestures and natural light in a working kitchen.')}</p>
 <div class="moodpics">${photo('lentils',t('Plat illustratif','Dish study'))}${photo('chef',t('Geste de cuisine','Kitchen technique'))}${photo('veg',t('Légumes','Produce'))}</div>
 <div class="duo"><div><h2>${t('Palette','Palette')}</h2><div class="swatches">${[['#203F32',t('Laurier','Laurel')],['#FCFBF5',t('Ivoire','Ivory')],['#E8EEE2',t('Sauge','Sage')],['#A44B30','Terracotta']].map(([color,name])=>`<div><span style="background:${color}"></span>${name}<br><small>${color}</small></div>`).join('')}</div></div>
 <div><h2>${t('Typographie','Typography')}</h2><h3>Fraunces <em>Italic</em></h3><p>DM Sans · Aa Bb Cc Éé Œœ 012345</p></div></div>
 <p class="note">${t('Étude uniquement. Symbole d’artichaut provisoire. Visuels de plats générés pour la maquette, à remplacer par des prises de vue validées. Photographies de référence sous licence Unsplash','Study only. Temporary artichoke symbol. Generated dish concepts to be replaced with approved photography. Reference photos under the Unsplash licence')} · <a target="_blank" rel="noreferrer" href="https://unsplash.com/photos/DbLXK1n27Hc">Jonathan Borba</a> · <a target="_blank" rel="noreferrer" href="https://unsplash.com/photos/BM3-VAPeoFg">engin akyurt</a>.</p><a href="#home" class="textlink">${t('Retour à l’accueil','Back home')} ${icon('ArrowRight')}</a></section>`
}
const routes=['home','recipes','recipe','service','menu','order','training','programme','lesson','guide','booklet','resources','direction'];
function go(route){
 if(!routes.includes(route))return;
 dismiss(); if(location.hash!=='#'+route)location.hash=route;else loadRoute();
}
window.addEventListener('hashchange',loadRoute);
function loadRoute(){
 const key=location.hash.slice(1);
 if(key==='content'){el('content')?.focus();return}
 dismiss();appState.route=routes.includes(key)?key:'home';paint();
 window.scrollTo(0,0);el('content').focus({preventScroll:true});
}
function paint(){
 const key=appState.route;
 document.documentElement.lang=appState.lang;
 const svcRoute=['service','menu','order'].includes(key);
 if(svcRoute&&appState.plan!=='kitchen'){
    el('site').innerHTML=topBar()+'<main class="wrap innerpage" id="content" tabindex="-1"><h1>'+t('Cuisine collective','Kitchen area')+'</h1><button class="btn" onclick="proPanel()">'+t('Choisir un profil','Choose a profile')+'</button></main>'+footer();
    proPanel();return
 }
 const body=key==='home'?home():key==='recipes'?recipes():key==='recipe'?recipePage():key==='resources'?resources():key==='direction'?direction():svcRoute?servicePage(key):trainingPage(key);
 el('site').innerHTML=`${topBar()}<main id="content" tabindex="-1">${body}</main>${footer()}`;
 if(key==='recipes')updateSearch();
 if(svcRoute)bindService(key);
 if(['training','programme','lesson','guide','booklet'].includes(key)&&typeof bindTraining==='function')bindTraining(key);
 document.title=(el('content').querySelector('h1')?.innerText.replaceAll('\n',' ')||t('Accueil','Home'))+' · Le Référentiel Végétal';
}

