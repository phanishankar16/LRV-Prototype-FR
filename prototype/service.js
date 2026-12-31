// This demonstration runs entirely in memory. Ingredient quantities and inventory use grams.
// Pack prices are integer cents. Only orders for the main dish are estimated.
const svcIngredients = [
  // French, English, edible g, usable %, stock g, confirmed g, pack g, pack cents
  ['Carottes', 'Carrots', 80, 80, 3600, 1000, 2500, 425],
  ['Lentilles vertes sèches', 'Dry green lentils', 30, 100, 950, 500, 1000, 380],
  ['Huile d’olive', 'Olive oil', 5, 100, 300, 0, 500, 695],
  ['Persil frais', 'Fresh parsley', 2, 100, 80, 0, 100, 125],
  ['Jus de citron', 'Lemon juice', 3, 100, 100, 0, 250, 195],
  ['Lait en poudre', 'Milk powder', 16, 100, 120, 0, 500, 485]
];
const svcGroups = () => [t('Normale','Regular'), t('Hachée','Minced'), t('Mixée','Puréed')];
const svcDish = () => t('Lentilles vertes et carottes rôties','Green lentils and roasted carrots');
const svcGrams = n => num(n, 3) + ' g';
const svcMilkProtein = 34; // Illustrative grams per 100 g of milk powder.
const svcMilkWeight = svcIngredients[5][2];
const svcPrice = cents => new Intl.NumberFormat(appState.lang === 'fr' ? 'fr-FR' : 'en-IE',
  {style:'currency', currency:'EUR'}).format(cents / 100);
let svc;
function resetService() {
  svc = {total:'115', minced:'10', puree:'15', enriched:['10','5','5'],
    supply:svcIngredients.map(row => ({stock:String(row[4]), delivery:String(row[5]), packs:null}))};
}
resetService();

function svcCount(input, max=99999) {
  if(!/^\d+$/.test(String(input)) || Number(input)>max) return null;
  return Number(input);
}
function svcCalculation() {
  const total = svcCount(svc.total), minced = svcCount(svc.minced), puree = svcCount(svc.puree);
  const add = svc.enriched.map(v=>svcCount(v));
  const regular = [total,minced,puree].includes(null) ? null : total - minced - puree;
  const counts = [regular,minced,puree];
  if(!total || counts.includes(null) || add.includes(null)) return {regular,error:t(
    'Saisissez des nombres entiers de 0 à 99 999, avec au moins un convive.',
    'Enter whole numbers from 0 to 99,999, with at least one diner.')};
  if(regular<0) return {regular,error:t('Le nombre de portions hachées et mixées dépasse l’effectif.',
    'Minced and puréed portions exceed the total number of diners.')};
  const excess = counts.findIndex((count,i)=>add[i]>count);
  if(excess!==-1) return {regular,error:t(
    'Le nombre de portions enrichies dépasse le total de la ligne « '+svcGroups()[excess]+' ».',
    'Enriched portions exceed the total in the “'+svcGroups()[excess]+'” row.')};
  const enriched = add.reduce((a,b)=>a+b,0);
  const lines = svcIngredients.map(([fr,en,weight,yieldPct],i)=>{
    const milk = i===5, portions = milk ? enriched : total;
    const net = weight * portions;
    return {i,name:t(fr,en),milk,weight,portions,yieldPct,net,gross:net*100/yieldPct};
  }).filter(row=>row.portions>0);
  return {total,counts,add,regular,enriched,lines};
}
function svcPurchase(line) {
  const {i,gross} = line, entry = svc.supply[i];
  const stock = svcCount(entry.stock,99999999), delivery = svcCount(entry.delivery,99999999);
  const pack = svcIngredients[i][6], price = svcIngredients[i][7];
  if(stock===null || delivery===null) return {pack,price,error:true};
  const shortage = Math.max(gross-stock-delivery,0);
  const suggested = Math.ceil(shortage/pack);
  const packs = entry.packs===null ? suggested : svcCount(entry.packs);
  return {pack,price,shortage,suggested,packs,error:packs===null,
    missing:Math.max(shortage-packs*pack,0), cost:packs*price};
}
function svcInput(key,value,label,max=99999) {
  const safe = svcCount(value,max);
  return `<input type="number" min="${key==='total'?1:0}" max="${max}" step="1" inputmode="numeric"
    data-svc="${key}" value="${safe===null?'':safe}" aria-label="${label}" autocomplete="off">`;
}
function svcHeading(back,backTitle,eyebrow,title,body,print) {
  return `<div class="svc-top svc-hide-print"><button class="textlink" data-goto="${back}">${icon('ArrowLeft',17)} ${backTitle}</button>
    <button class="textlink" data-svc-print>${icon('Printer',18)} ${print}</button></div>
    <div class="svc-masthead">Le Référentiel Végétal</div>
    <div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p class="svc-desc">${body}</p>`;
}
function svcReset(label) {
  return `<button type="button" class="textlink svc-hide-print" data-svc-reset>${icon('RotateCcw',15)} ${label}</button>`;
}
function svcNext(to,label) {
  return `<button class="btn svc-hide-print" data-goto="${to}">${label} ${icon('ArrowRight',18)}</button>`;
}
const svcWarning = message => `<div class="svc-warn">${icon('TriangleAlert',18)}<span>${message}</span></div>`;
const svcMilk = () => t('Plat principal · Lait dans les portions enrichies uniquement.','Main course · Milk in the enriched portions only.');
const svcDisclaimer = () => t('Données fictives. Recette et textures à valider avant toute utilisation en cuisine.',
  'Sample data. Recipe and textures require validation before kitchen use.');

function svcService() {
  const groups = svcGroups();
  return svcHeading('recipe', t('Retour à la recette','Back to recipe'),
    t('Fiche technique · Exemple','Technical sheet · Sample'), t('Préparer le service','Plan the service'),svcDish(),
    t('Imprimer la fiche','Print sheet')) + `
    <div class="svc-plan">
      <div>
        <div class="svc-head"><h2>${t('Répartition des portions','Portion breakdown')}</h2>
        ${svcReset(t('Réinitialiser','Reset'))}</div>
        <label class="svc-total">${t('Nombre de convives','Number of diners')}
          ${svcInput('total',svc.total,t('Nombre de convives','Number of diners'))}</label>
        <div class="svc-grid svc-grid-label"><span>${t('Texture','Texture')}</span><span>${t('Portions','Portions')}</span><span>${t('Dont enrichies','Of which enriched')}</span></div>
        ${groups.map((name,i)=>`<div class="svc-grid"><span>${name}</span>
          ${i?svcInput(i===1?'minced':'puree',i===1?svc.minced:svc.puree,t('Portions','Portions')+' · '+name):'<output id="svc-regular"></output>'}
          ${svcInput('enriched-'+i,svc.enriched[i],t('Dont enrichies','Of which enriched')+' · '+name)}</div>`).join('')}
        <p class="svc-note">${t('Le nombre de portions normales se calcule automatiquement. Les portions enrichies sont comprises dans chaque ligne. La répartition proposée est fictive.',
        'Regular portions are calculated automatically. Enriched portions are included in each row. The initial split is illustrative.')}</p>
      </div>
      <aside><div class="eyebrow">${t('Déjeuner · Plat principal','Lunch · Main course')}</div>
        <div id="svc-breakdown" aria-live="polite"></div>
        <div class="svc-hide-print">${svcNext('menu',t('Voir le menu','View menu'))}</div>
      </aside>
    </div>
    <div id="svc-sheet"></div><p class="svc-disclaimer">${svcDisclaimer()}</p>`;
}
function svcRefreshSheet() {
  const c = svcCalculation();
  document.getElementById('svc-regular').textContent = c.regular===null || c.regular<0 ? '—' : num(c.regular);
  const summary = document.getElementById('svc-breakdown'), sheet = document.getElementById('svc-sheet');
  document.querySelectorAll('.svc [data-goto="menu"],.svc [data-svc-print]').forEach(el=>el.disabled=!!c.error);
  if(c.error) {summary.innerHTML=svcWarning(c.error);sheet.innerHTML='';return;}
  summary.innerHTML = `<h2>${num(c.total)} ${t('portions','portions')}</h2>
    <p>${num(c.total-c.enriched)} ${t('sans enrichissement','standard')} · ${num(c.enriched)} ${t('avec enrichissement','enriched')}</p>
    ${c.enriched?`<div class="svc-callout"><b>${t('Enrichissement protéique','Protein enrichment')}</b>
    <p>${num(c.enriched)} × ${svcGrams(svcMilkWeight)} = ${svcGrams(svcMilkWeight*c.enriched)} ${t('de lait en poudre','of milk powder')}</p>
    <p>${t('Apport supplémentaire estimé','Illustrative increase')} +${num(svcMilkWeight*svcMilkProtein/100)} g ${t('de protéines par portion enrichie, sur la base de '+svcMilkProtein+' g pour 100 g de poudre.','protein per enriched serving, assuming '+svcMilkProtein+' g per 100 g of powder.')}</p>
    <b>${t('Allergène · Lait','Allergen · Milk')}</b></div>`:''}`;
  sheet.innerHTML = `<div class="svc-head"><h2>${t('Quantités à préparer','Preparation quantities')}</h2>
    <span>${num(c.total)} ${t('convives','diners')}</span></div>
    <table><thead><tr><th>${t('Ingrédient','Ingredient')}</th><th>${t('Net / part','Net / portion')}</th><th>${t('Net total','Net total')}</th><th>${t('Brut total','Gross total')}</th></tr></thead>
    <tbody>${c.lines.map(l=>`<tr><th scope="row">${l.name}${l.milk?`<small>${t('Uniquement pour','Only for')} ${num(l.portions)} ${t('portions enrichies','enriched servings')}</small>`:''}</th>
    <td>${svcGrams(l.weight)}</td><td>${svcGrams(l.net)}</td><td>${svcGrams(l.gross)}</td></tr>`).join('')}</tbody></table>
    <p class="svc-note">${t('Poids avant cuisson. Hypothèse de 20 % de perte à l’épluchage des carottes. Les autres ingrédients sont prêts à l’emploi.',
    'Weights before cooking. Assumes 20% carrot trimming loss and no trimming loss for other ingredients.')}</p>
    ${svcKitchen(c)}`;
}
function svcKitchen(c) {
  // Assumptions for this sample dish only. Never pool spare capacity across batches.
  const capacity = 3200, standardWeight = 160, enrichedWeight = standardWeight + svcMilkWeight;
  const standardLimit = Math.floor(capacity / standardWeight);
  const enrichedLimit = Math.floor(capacity / enrichedWeight);
  const batches = svcGroups().map((name,i) => ({
    name, standard: Math.ceil((c.counts[i] - c.add[i]) / standardLimit),
    enriched: Math.ceil(c.add[i] / enrichedLimit)
  }));
  const total = batches.reduce((sum,r)=>sum+r.standard+r.enriched,0);
  return `<section class="svc-kitchen">
    <div class="svc-head"><h2>${t('En cuisine','In the kitchen')}</h2>
      <b>${num(total)} ${t(total===1?'bac GN':'bacs GN',total===1?'GN tray':'GN trays')}</b></div>
    <div class="svc-kitchen-split">
      <div><p><b>${t('Commis','Junior chef')}</b> · ${t('Éplucher et tailler les carottes, puis ciseler le persil.',
        'Peel and cut the carrots, then chop the parsley.')}</p>
        <p><b>Chef</b> · ${t('Cuire les lentilles, rôtir les carottes et séparer les lots par texture et enrichissement.',
        'Cook the lentils, roast the carrots and separate batches by texture and enrichment.')}</p></div>
      <table aria-label="${t('Nombre de bacs GN par lot','GN trays per batch')}">
        <thead><tr><th>${t('Texture','Texture')}</th><th>${t('Sans enrichissement','Standard')}</th><th>${t('Avec enrichissement','Enriched')}</th></tr></thead>
        <tbody>${batches.map(r=>`<tr><th scope="row">${r.name}</th><td>${num(r.standard)}</td><td>${num(r.enriched)}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <p class="svc-note">${t('Hypothèse à valider · ','Sample assumptions to verify · ')}${svcGrams(capacity)}
      ${t('utiles par bac, soit','usable per tray, holding')} ${standardLimit} ${t('portions cuites de','cooked portions of')} ${svcGrams(standardWeight)}
      ${t('ou','or')} ${enrichedLimit} ${t('portions enrichies de','enriched portions of')} ${svcGrams(enrichedWeight)}.
      ${t('Chaque lot occupe ses propres bacs.','Each batch uses separate trays.')}</p>
  </section>`;
}
function svcCaption(c) {
  return `<div class="svc-counts">${svcGroups().map((name,i)=>`<span>${name} <b>${num(c.counts[i])}</b></span>`).join('')}
    <span>${t('Dont enrichies','Of which enriched')} <b>${num(c.enriched)}</b> (${c.add.map(n=>num(n)).join(' + ')})</span></div>`;
}
function svcMenu(c) {
  const menu = [['soup',t('Entrée','Starter'),t('Velouté de courge','Squash soup')],
    ['lentils',t('Plat','Main course'),svcDish()],['apple',t('Dessert','Dessert'),t('Pommes au four','Baked apples')]];
  return svcHeading('service',t('Modifier les portions','Edit portions'),t('Déjeuner · Exemple','Lunch · Sample'),
    t('Menu du jour','Today’s menu'),num(c.total)+' '+t('convives','diners'),t('Imprimer le menu','Print menu')) +
    `<div class="svc-menu-list">${menu.map(([pic,course,dish])=>`<div>${photo(pic,dish,'svc-menu-img')}<div><div class="eyebrow">${course}</div>
      <h2>${dish}</h2></div></div>`).join('')}</div>
      <div class="svc-head"><h3>${t('Répartition du plat principal','Main course breakdown')}</h3>${svcCaption(c)}</div>
      <p class="svc-note">${c.enriched?svcMilk()+' ':''}${t('Liste des allergènes du menu à vérifier.','Menu allergen information requires verification.')}</p>
      <div class="svc-actions"><p class="svc-disclaimer">${svcDisclaimer()}</p>${svcNext('order',t('Vérifier le stock','Check stock'))}</div>`;
}

function svcOrder(c) {
  return svcHeading('menu',t('Retour au menu','Back to menu'),t('Approvisionnement · Exemple','Purchasing · Sample'),
    t('Stock et commande','Stock and orders'),svcDish()+' · '+num(c.total)+' '+t('portions','portions'),t('Imprimer le brouillon','Print draft')) +
    svcCaption(c) + `<div class="svc-head"><h2>${t('Besoins du plat principal','Main course requirements')}</h2>
      ${svcReset(t('Rétablir l’exemple','Restore sample'))}</div>
    <p class="svc-note">${t('Saisissez le stock utilisable et les livraisons confirmées en grammes. La perte à l’épluchage est déjà incluse dans le besoin brut.',
      'Enter usable stock and confirmed deliveries in grams. Gross requirements already include trimming loss.')}</p>
    <div class="svc-stock">
      <div class="svc-stock-row svc-stock-heading">${svcLabels().map(label=>`<span>${label}</span>`).join('')}</div>
      ${c.lines.map(l=>{
        const i=l.i, entry=svc.supply[i], calc=svcPurchase(l), labels=svcLabels();
        return `<div class="svc-stock-row" data-line="${i}">
          <b>${l.name}<small>${svcGrams(calc.pack)} · ${svcPrice(calc.price)} ${t('HT / colis','ex VAT / pack')}</small></b>
          <span data-label="${labels[1]}">${svcGrams(l.gross)}</span>
          <label data-label="${labels[2]}">${svcInput('stock-'+i,entry.stock,labels[2]+' · '+l.name,99999999)}</label>
          <label data-label="${labels[3]}">${svcInput('delivery-'+i,entry.delivery,labels[3]+' · '+l.name,99999999)}</label>
          <span data-label="${labels[4]}"><span data-shortage></span></span>
          <label data-label="${labels[5]}">${svcInput('packs-'+i,entry.packs??calc.suggested,labels[5]+' · '+l.name)}</label>
          <span data-label="${labels[6]}"><b data-cost></b></span>
          <div class="svc-row-warning" id="svc-warning-${i}" role="status" aria-live="polite" aria-atomic="true"></div></div>`;
      }).join('')}
    </div><p class="svc-note">${t('Le nombre de colis est arrondi au supérieur. Modifiez-le pour ajuster le brouillon. Toute modification du stock relance le calcul de la ligne.',
    'Pack counts round up. Edit them to adjust the draft. Changing stock or deliveries resets the pack count for that row.')}</p>
    <aside class="svc-draft"><div><div class="eyebrow">${icon('LockKeyhole',16)} ${t('Brouillon · Envoi désactivé','Draft · Sending disabled')}</div>
      <p>${t('Un seul fournisseur fictif. Tarifs indicatifs hors taxes.','One sample supplier. Illustrative prices exclude VAT.')}</p></div>
      <div aria-live="polite" id="svc-order-total"></div></aside>
    <div class="svc-actions"><p class="svc-disclaimer">${svcDisclaimer()}</p>${svcNext('training',t('Découvrir les formations','Explore training'))}</div>`;
}
function svcLabels() {
  return [t('Ingrédient','Ingredient'),t('Besoin brut','Gross need'),t('Stock (g)','Stock (g)'),t('Livraison (g)','Delivery (g)'),t('Manque','Shortfall'),t('Colis','Packs'),t('Total HT','Ex VAT')];
}
function svcRefreshOrder() {
  let cost=0,packs=0,invalid=false;
  svcCalculation().lines.forEach(l=>{
    const row=document.querySelector('.svc [data-line="'+l.i+'"]'), calc=svcPurchase(l);
    const packInput=row.querySelector('[data-svc="packs-'+l.i+'"]');
    if(svc.supply[l.i].packs===null) packInput.value=calc.suggested??'';
    packInput.disabled=calc.shortage===undefined;
    row.querySelector('[data-shortage]').textContent=calc.shortage===undefined?'—':svcGrams(calc.shortage);
    row.querySelector('[data-cost]').textContent=calc.error?'—':svcPrice(calc.cost);
    const warning=row.querySelector('.svc-row-warning');
    const message=calc.error?
      t('Vérifiez les quantités. Saisissez des nombres entiers positifs ou nuls.',
        'Check quantities. Enter non-negative whole numbers.'):
      calc.missing?t('Quantité manquante après commande','Still needed after ordering')+' · '+svcGrams(calc.missing):'';
    row.querySelectorAll('input').forEach(input=>{
      const invalid=!input.disabled && svcCount(input.value,Number(input.max))===null;
      if(invalid) input.setAttribute('aria-invalid','true');
      else input.removeAttribute('aria-invalid');
      if(invalid || (!calc.error && calc.missing && input===packInput)) input.setAttribute('aria-describedby',warning.id);
      else input.removeAttribute('aria-describedby');
    });
    if(warning.dataset.message!==message) {
      warning.dataset.message=message;
      warning.innerHTML=message?svcWarning(l.name+' · '+message):'';
    }
    if(calc.error) invalid=true;
    else {cost+=calc.cost;packs+=calc.packs;}
  });
  document.getElementById('svc-order-total').innerHTML=invalid?svcWarning(t('Corrigez les quantités.','Please correct the quantities.')):
    `<h2>${svcPrice(cost)} <small>${t('HT','ex VAT')}</small></h2><span>${num(packs)} ${t('colis',packs===1?'pack':'packs')}</span>`;
  document.querySelector('.svc [data-svc-print]').disabled=invalid;
}
function servicePage(step) {
  const c=svcCalculation();
  if(c.error) step='service';
  const html=step==='order'?svcOrder(c):step==='menu'?svcMenu(c):svcService();
  return `<section class="wrap svc svc-${step}" data-svc-step="${step}">${html}</section>`;
}
function bindService() {
  const root=document.querySelector('[data-svc-step]');
  if(!root) return;
  const step=root.dataset.svcStep;
  root.querySelectorAll('[data-goto]').forEach(btn=>btn.onclick=()=>btn.dataset.goto==='recipe'?openRecipe('lentils'):go(btn.dataset.goto));
  root.querySelector('[data-svc-print]').onclick=()=>window.print();
  const reset=root.querySelector('[data-svc-reset]');
  if(reset) reset.onclick=()=>{
    if(step==='order') svc.supply=svcIngredients.map(r=>({stock:String(r[4]),delivery:String(r[5]),packs:null}));
    else resetService();
    paint();
  };
  const refresh=step==='order'?svcRefreshOrder:step==='service'?svcRefreshSheet:null;
  root.querySelectorAll('[data-svc]').forEach(input=>input.oninput=()=>{
    const [key,index]=input.dataset.svc.split('-');
    if(step==='service') {
      if(key==='enriched') svc.enriched[index]=input.value;
      else svc[key]=input.value;
      svc.supply.forEach(row=>row.packs=null);
    } else {
      const row=svc.supply[index];
      row[key]=input.value;
      if(key!=='packs') row.packs=null;
    }
    refresh();
  });
  if(refresh) refresh();
}
