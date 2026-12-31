// All interactions are local. No addresses, bookings or progress leave this view.
const trn = { audience: 0, course: 0, stage: 0, answer: null, guide: '', enquiry: false, drafts: {} };

function trnCourses() {
  return [
    {
      title: t('Cuisiner végétal pour 100 convives', 'Plant-based cooking for 100'),
      description: t('Des premières pesées au dressage, préparez des lentilles et des carottes rôties avec votre brigade.', 'From the first weigh-in to plating, prepare lentils and roast carrots with your kitchen team.'),
      audience: [1, 3], image: 'chef', format: t('Atelier sur site et cours en ligne', 'On-site workshop and online course'),
      topics: [
        t('Adapter les quantités à l’effectif et distinguer les poids bruts et nets.', 'Scale quantities for the group and distinguish gross from net weight.'),
        t('Répartir le travail entre le commis et le chef pendant la préparation.', 'Divide preparation tasks between the junior chef and the head chef.'),
        t('Dresser une assiette témoin et vérifier les portions avant le service.', 'Plate a sample dish and check portion sizes before service.')
      ]
    },
    {
      title: t('Textures, dressage et plaisir de manger', 'Texture, plating and enjoyment of food'),
      description: t('Réunissez soignants et cuisiniers autour de la présentation d’un même plat en plusieurs textures.', 'Bring care and kitchen teams together to explore how to present a dish in different textures.'),
      audience: [2, 1], image: 'soup', format: t('Atelier pluridisciplinaire sur site', 'Joint on-site workshop'),
      topics: [
        t('Partager les consignes de texture validées par l’établissement.', 'Share the texture instructions validated by the institution.'),
        t('Distinguer les composants du plat au dressage.', 'Keep each component of the dish distinct on the plate.'),
        t('Organiser les retours de l’équipe de soins après le repas.', 'Organise feedback from the care team after the meal.')
      ]
    },
    {
      title: t('Enrichissement et suivi des repas', 'Enrichment and meal monitoring'),
      description: t('Comparez deux versions d’une recette et organisez les échanges entre la cuisine et le service de soins.', 'Compare two versions of a recipe and organise communication between the kitchen and the care team.'),
      audience: [2, 1, 3], image: 'lentils', format: t('Atelier pluridisciplinaire sur site', 'Joint on-site workshop'),
      topics: [
        t('Comparer un plat et sa version enrichie à texture identique.', 'Compare a dish with an enriched version of the same texture.'),
        t('Repérer les allergènes introduits par les ingrédients ajoutés.', 'Identify allergens introduced by added ingredients.'),
        t('Définir ensemble les informations utiles au suivi des repas.', 'Agree what information to share when reviewing meals.')
      ]
    },
    {
      title: t('Menus de saison et achats sur 20 jours', 'Seasonal menus and purchasing over 20 days'),
      description: t('Rapprochez le cycle des menus, les commandes et les retours d’assiettes de votre établissement.', 'Review your site’s menu cycle alongside purchasing and plate waste.'),
      audience: [3, 1], image: 'veg', format: t('Accompagnement sur site', 'On-site consulting'),
      topics: [
        t('Composer une trame de menus en tenant compte des jours de service.', 'Build a menu cycle around the days you serve meals.'),
        t('Comparer les conditionnements et les quantités à préparer.', 'Compare pack sizes with the quantities needed for production.'),
        t('Utiliser les pesées des restes pour ajuster la production suivante.', 'Use measured waste to adjust the next production run.')
      ]
    }
  ];
}

function trnAudiences() {
  return [t('Toutes les équipes', 'All teams'), t('Cuisine', 'Kitchen'), t('Soins', 'Care'), t('Direction', 'Management')];
}

function trnBack(route, label) {
  return `<button type="button" class="textlink train-back" data-trn-go="${route}">${icon('ArrowLeft', 16)} ${label}</button>`;
}

function trnCatalogue() {
  const courses = trnCourses(), audiences = trnAudiences();
  const available = courses.map((course, i) => ({ ...course, i }))
    .filter(course => !trn.audience || course.audience.includes(trn.audience));
  const [featured, ...more] = available;
  return `<div class="wrap train-catalogue">
    <div class="train-intro"><p class="eyebrow">${t('Formations et conseil', 'Training and consulting')}</p>
      <h1>${t('Se former en équipe', 'Learn as a team')}</h1>
      <p class="train-lead">${t('Des ateliers en cuisine, des cours en ligne et un accompagnement sur site pour les équipes de cuisine, de soins et de direction.', 'Practical workshops, online courses and on-site support for kitchen, care and management teams.')}</p>
    </div>
    <div class="train-filters" role="group" aria-label="${t('Équipe', 'Team')}">${audiences.map((audience, i) =>
      `<button type="button" data-trn-audience="${i}" aria-pressed="${i === trn.audience}">${audience}</button>`).join('')}
      <span role="status">${available.length} ${t('programmes', 'programmes')}</span>
    </div>
    <article class="train-feature">
      ${photo(featured.image, '', 'train-feature-img')}
      <div><p class="eyebrow">${featured.format}</p>
        <h2>${featured.title}</h2><p>${featured.description}</p>
        <div class="train-actions"><button type="button" class="btn" data-trn-course="${featured.i}">${t('Voir le programme', 'View programme')} ${icon('ArrowRight',18)}</button>
          ${featured.i === 0 ? `<button type="button" class="textlink" data-trn-start>${t('Leçon gratuite', 'Free lesson')} ${icon('BookOpen',17)}</button>` : ''}
        </div>
      </div>
    </article>
    <div class="train-list">${more.map(course => `<button type="button" data-trn-course="${course.i}" class="train-row">
      ${photo(course.image, '', 'train-thumb')}<span><span class="train-row-title">${course.title}</span>
      <span class="train-meta">${course.format} · ${course.audience.map(n => audiences[n]).join(', ')}</span></span>${icon('ArrowRight',23)}
    </button>`).join('')}</div>
    <p class="train-note">${t('Catalogue de démonstration. Les sujets cliniques nécessitent l’intervention de professionnels qualifiés.', 'Sample catalogue. Clinical topics require qualified professionals.')}</p>
  </div>`;
}

function trnProgramme() {
  const course = trnCourses()[trn.course];
  const audiences = trnAudiences();
  return `<div class="wrap">
    ${trnBack('training', t('Toutes les formations', 'All programmes'))}
    <div class="train-detail">
      <article>
        <p class="eyebrow">${course.format}</p><h1>${course.title}</h1>
        <p class="train-lead">${course.description}</p>
        <p class="train-meta">${icon('Users',17)} ${course.audience.map(n => audiences[n]).join(' · ')}</p>
        ${photo(course.image, '', 'train-banner')}
        <h2>${t('Au programme', 'What you’ll learn')}</h2>
        <ol class="train-topics">${course.topics.map(topic => `<li>${topic}</li>`).join('')}</ol>
        ${trn.course === 0 ? `<button type="button" class="btn" data-trn-start>${t('Essayer la leçon gratuite', 'Try the free lesson')} ${icon('ArrowRight',18)}</button>` : ''}
        ${[1,2].includes(trn.course) ? `<p class="train-note">${t('Les contenus cliniques nécessitent la validation de professionnels qualifiés selon les protocoles de votre établissement.', 'Clinical content requires qualified review under your institution’s protocols.')}</p>` : ''}
      </article>
      <aside class="train-panel">
        <p class="eyebrow">${t('Dans votre établissement', 'At your institution')}</p>
        <h2>${t('Organiser une session', 'Arrange a session')}</h2>
        ${trn.enquiry ? `<div role="status" tabindex="-1" data-trn-focus><h3>${t('Demande simulée', 'Enquiry simulated')}</h3>
          <p>${t('Aucun message envoyé et aucune date réservée.', 'No message was sent and no date was booked.')}</p>
          <button type="button" class="textlink" data-trn-again>${t('Nouvelle simulation', 'Try again')} ${icon('ArrowRight',16)}</button></div>`
        : `<p>${t('Durée et tarif sur devis, selon les besoins de vos équipes. Les formations sont vendues séparément de l’abonnement aux recettes.', 'Duration and pricing depend on your team’s needs. Training is sold separately from recipe subscriptions.')}</p>
        <form data-trn-enquiry>
          <label>${t('Établissement', 'Institution')}<select>${[t('École', 'School'),t('Hôpital', 'Hospital'),t('EHPAD', 'Care home'),t('Cuisine centrale', 'Central kitchen'),t('Autre', 'Other')].map(v => `<option>${v}</option>`).join('')}</select></label>
          <label>${t('Public', 'Audience')}<select>${[t('Plusieurs équipes', 'Several teams'), ...course.audience.map(n => audiences[n])].map(v => `<option>${v}</option>`).join('')}</select></label>
          <label>${t('Nombre de participants', 'Participants')}<input type="number" min="1" step="1" required value="12"></label>
          <label>${t('Date souhaitée', 'Preferred date')}<span class="trn-date"><span aria-hidden="true" class="trn-date-label"></span><input type="date" min="${new Intl.DateTimeFormat('sv-SE', {timeZone:'Europe/Paris'}).format(new Date())}"></span></label>
          <button class="btn" type="submit">${t('Simuler la demande', 'Simulate enquiry')} ${icon('ArrowRight',17)}</button>
          <small>${t('Démonstration locale. Aucun envoi ni réservation.', 'Local demo. Nothing will be sent or booked.')}</small>
        </form>`}
      </aside>
    </div>
  </div>`;
}

function trnFeedback() {
  if (trn.answer === null) return t('Choisissez une réponse.', 'Select an answer.');
  return trn.answer === 1
    ? t('Exact ! 115 × 80 g = 9 200 g, soit 9,2 kg de carottes nettes.', 'Correct! 115 × 80 g = 9,200 g, or 9.2 kg of trimmed carrots.')
    : t('Essayez à nouveau. Multipliez 115 par 80, puis divisez par 1 000 pour obtenir des kilos.', 'Try again. Multiply 115 by 80 and divide by 1,000 to get kilograms.');
}

function trnLesson() {
  const stages = [
    [t('Préparer les pesées', 'Weigh the ingredients'), 'veg',
      t('Dans cet exemple, prévoyez 80 g de carottes nettes par convive. Pour 100 personnes, le commis pèse 8 kg après épluchage et parage.', 'In this example, allow 80 g of trimmed carrots per person. For 100 people, the junior chef weighs out 8 kg after peeling and trimming.'),
      t('Posez le bac vide sur la balance et faites la tare avant de peser les légumes.', 'Set the empty tray on the scale and tare it before weighing the vegetables.')],
    [t('Rôtir les carottes', 'Roast the carrots'), 'chef',
      t('Le commis coupe les carottes en morceaux de taille régulière. Le chef les répartit en une seule couche sur les plaques et surveille la coloration.', 'The junior chef cuts the carrots into even pieces. The chef spreads them in a single layer on trays and checks the colour as they roast.'),
      t('Si les carottes rendent trop d’eau, répartissez-les sur une plaque supplémentaire.', 'If the carrots release too much moisture, divide them across an extra tray.')],
    [t('Dresser une assiette témoin', 'Plate a sample serving'), 'lentils',
      t('Le chef dispose les lentilles, puis ajoute les carottes rôties. L’équipe vérifie la portion servie à partir du poids réellement obtenu après cuisson.', 'The chef plates the lentils and adds the roasted carrots. The team checks the portion size against the actual cooked weight.'),
      t('Le poids net avant cuisson et le poids servi sont deux repères différents. Notez les deux sur la fiche.', 'The trimmed raw weight and the served weight are different measurements. Record both on the sheet.')]
  ];
  const step = stages[trn.stage], quiz = !step;
  const answers = ['8 kg', t('9,2 kg', '9.2 kg'), t('11,5 kg', '11.5 kg')];
  return `<div class="wrap">
    ${trnBack('programme', t('Retour au programme', 'Back to programme'))}
    <p class="eyebrow">${t('Leçon gratuite · Cuisiner végétal pour 100', 'Free lesson · Plant-based cooking for 100')}</p>
    <h1>${t('Lentilles et carottes rôties', 'Lentils and roast carrots')}</h1>
    <div class="train-lesson">
      <nav aria-label="${t('Étapes de la leçon', 'Lesson steps')}">
        ${[...stages.map(stage => stage[0]), t('Quiz', 'Quiz')].map((label,i) => `<button type="button" data-trn-step="${i}" ${trn.stage === i ? 'aria-current="step"' : ''}><span>0${i+1}</span>${label}</button>`).join('')}
      </nav>
      <article>
        ${step ? photo(step[1], '', 'train-lesson-img') : ''}
        <h2 tabindex="-1" data-trn-focus>${quiz ? t('À vous de calculer', 'Your turn') : step[0]}</h2>
        ${quiz ? `<p class="train-lead">${t('À raison de 80 g par personne, quel poids net de carottes faut-il pour 115 convives ?', 'At 80 g per person, how much trimmed carrot do you need for 115 diners?')}</p>
          <div class="train-answers">${answers.map((label,i) => `<button type="button" class="btn secondary" data-trn-answer="${i}" aria-pressed="${trn.answer === i}">${label}</button>`).join('')}</div>
          <p class="train-tip" role="status">${trnFeedback()}</p>`
        : `<p class="train-lead">${step[2]}</p><p class="train-tip"><strong>${t('Astuce du chef', 'Chef’s tip')}</strong>${step[3]}</p>`}
        <div class="train-actions">
          ${trn.stage > 0 ? `<button type="button" class="textlink" data-trn-step="${trn.stage-1}">${icon('ArrowLeft',16)} ${t('Précédent', 'Previous')}</button>` : ''}
          ${quiz ? `<button type="button" class="textlink" data-trn-recipe>${t('Voir la recette', 'View recipe')}</button>
            <button type="button" class="btn" data-trn-go="guide">${t('Accéder au guide gratuit', 'Get the free guide')} ${icon('ArrowRight',17)}</button>`
            : `<button type="button" class="btn" data-trn-step="${trn.stage+1}">${trn.stage === 2 ? t('Passer au quiz', 'Take the quiz') : t('Étape suivante', 'Next step')} ${icon('ArrowRight',17)}</button>`}
        </div>
        <p class="train-note">${t('Extrait illustré de démonstration. Les quantités sont données à titre d’exemple.', 'Illustrated demo lesson. Quantities are examples only.')}</p>
      </article>
    </div>
  </div>`;
}

function trnGuide() {
  return `<div class="wrap">
    ${trnBack('home', t('Accueil', 'Home'))}
    <div class="train-guide">
      ${photo('veg', '', 'train-cover')}
      <article>
        <p class="eyebrow">${t('Mini-guide gratuit', 'Free mini-guide')}</p>
        <h1>${t('Plus de végétal au menu', 'More plants on the menu')}</h1>
        <p class="train-lead">${t('Un menu de saison, des repères de pesée et trois gestes à essayer en équipe dès le prochain service.', 'A seasonal menu, a weighing guide and three ideas to try as a team at your next service.')}</p>
        ${trn.guide ? `<div data-trn-focus tabindex="-1" role="status"><h2>${t('Votre guide est prêt', 'Your guide is ready')}</h2>
          <div class="train-actions"><button type="button" class="btn" data-trn-go="booklet">${t('Lire et imprimer le guide', 'Read and print the guide')} ${icon('ArrowRight',18)}</button></div>
          <p>${trn.guide === 'pending' ? t('Newsletter en attente de confirmation. Dans cette simulation, vous pouvez confirmer ici.', 'Newsletter confirmation is pending. In this demo, you can confirm here.') : trn.guide === 'confirmed' ? t('Confirmation simulée. Aucune inscription réelle.', 'Confirmation simulated. No real subscription was created.') : t('Vous avez choisi le guide seul.', 'You chose the guide only.')}</p>
          ${trn.guide === 'pending' ? `<button type="button" class="textlink" data-trn-confirm>${icon('Mail',17)} ${t('Simuler la confirmation par e-mail', 'Simulate email confirmation')}</button>` : ''}
          <p class="train-note">${t('Aucun e-mail envoyé. Aucune donnée enregistrée.', 'No email sent. No personal data saved.')}</p>
          <button type="button" class="textlink" data-trn-reset>${t('Recommencer', 'Start again')}</button></div>`
        : `<form data-trn-guide>
          <label>${t('Adresse e-mail fictive', 'Sample email address')}<input type="email" value="equipe@example.org" autocomplete="off" readonly></label>
          <label class="train-optin"><input type="checkbox" data-trn-consent> ${t('Je souhaite aussi recevoir la newsletter deux fois par mois. Je confirmerai mon inscription par e-mail.', 'I’d also like the newsletter twice a month. I’ll confirm my subscription by email.')}</label>
          <button class="btn" type="submit">${t('Accéder au guide', 'Get the guide')} ${icon('ArrowRight',18)}</button>
          <small>${t('Démonstration locale. Aucun e-mail ne sera envoyé. La newsletter est facultative.', 'Local demo. No email will be sent. The newsletter is optional.')}</small>
        </form>`}
      </article>
    </div>
  </div>`;
}

function trnBooklet() {
  return `<div class="wrap train-booklet">
    <div class="train-book-controls">${trnBack('guide', t('Retour', 'Back'))}<button type="button" class="btn secondary" data-trn-print>${icon('Printer',17)} ${t('Imprimer ou enregistrer en PDF', 'Print or save as PDF')}</button></div>
    <article>
      <p class="eyebrow">Le Référentiel Végétal · ${t('Mini-guide de démonstration', 'Sample mini-guide')}</p>
      <h1>${t('Plus de végétal au menu', 'More plants on the menu')}</h1>
      ${photo('lentils', '', 'train-banner')}
      <h2>${t('Un déjeuner d’automne', 'An autumn lunch')}</h2>
      <p>${t('Velouté de courge, lentilles aux carottes rôties et pomme au four. Pour le premier essai, choisissez un plat que votre équipe connaît déjà et changez une seule garniture.', 'Squash soup, lentils with roast carrots and a baked apple. For your first trial, start with a familiar dish and change just one accompaniment.')}</p>
      <h2>${t('Trois gestes en cuisine', 'Three things to try in the kitchen')}</h2>
      <ol class="train-topics"><li>${t('Pesez les carottes après parage. Avec 80 g nets par personne, comptez 8 kg pour 100 convives et 9,2 kg pour 115.', 'Weigh the carrots after trimming. At 80 g per person, allow 8 kg for 100 diners and 9.2 kg for 115.')}</li>
      <li>${t('Étalez les carottes sur les plaques en une seule couche pour une coloration régulière.', 'Spread carrots out in a single layer on each tray for even browning.')}</li>
      <li>${t('Après le repas, comparez les quantités préparées, servies et revenues en cuisine. Notez un ajustement à tester au prochain service.', 'After the meal, compare quantities prepared, served and returned. Write down one change to test at the next service.')}</li></ol>
      <p class="train-note">${t('Exemple pédagogique. Vérifiez les portions, les allergènes et les textures selon les protocoles de votre établissement.', 'Educational example. Check portions, allergens and textures against your institution’s protocols.')}</p>
    </article>
  </div>`;
}

function trainingPage(route) {
  const views = { training: trnCatalogue, programme: trnProgramme, lesson: trnLesson, guide: trnGuide, booklet: trnBooklet };
  return `<section class="train-page train-view-${route}">${views[route]()}</section>`;
}

function bindTraining(route) {
  const container = document.querySelector('.train-page');
  if (!container) return;
  const enquiry = container.querySelector('[data-trn-enquiry]');
  if (enquiry) {
    const [site, team] = enquiry.querySelectorAll('select');
    const participants = enquiry.querySelector('input[type="number"]');
    const date = enquiry.querySelector('input[type="date"]');
    const draft = trn.drafts[trn.course];
    if (draft) {
      site.selectedIndex = draft.site;
      team.selectedIndex = draft.team;
      participants.value = draft.participants;
      date.value = draft.date;
    }
    const reflectDate=()=>{
      const field=enquiry.querySelector('.trn-date-label');
      field.textContent=date.value ? date.value.split('-').reverse().join('/') : t('JJ/MM/AAAA','DD/MM/YYYY');
    };
    reflectDate();
    enquiry.addEventListener('input', () => {
      reflectDate();
      trn.drafts[trn.course] = {
        site: site.selectedIndex, team: team.selectedIndex,
        participants: participants.value, date: date.value
      };
    });
  }
  const refresh = (selector = '[data-trn-focus]') => {
    // Repaint this area alone to preserve scroll position and the site navigation.
    container.outerHTML = trainingPage(route);
    bindTraining(route);
    document.querySelector('.train-page ' + selector)?.focus({ preventScroll: true });
  };
  container.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.type === 'submit') return;
    const data = button.dataset;
    if (data.trnGo) go(data.trnGo);
    else if ('trnRecipe' in data) openRecipe('lentils');
    else if ('trnAudience' in data) {
      trn.audience = Number(data.trnAudience);
      refresh('[data-trn-audience][aria-pressed="true"]');
    } else if ('trnCourse' in data) {
      trn.course = Number(data.trnCourse);
      trn.enquiry = false;
      go('programme');
    } else if ('trnAgain' in data) {
      trn.enquiry = false;
      refresh('select');
    } else if ('trnStart' in data) {
      Object.assign(trn, { course: 0, stage: 0, answer: null, enquiry: false });
      go('lesson');
    } else if ('trnStep' in data) {
      trn.stage = Number(data.trnStep);
      refresh();
      document.querySelector('.train-lesson article')?.scrollIntoView({ block: 'nearest' });
    } else if ('trnAnswer' in data) {
      trn.answer = Number(data.trnAnswer);
      container.querySelectorAll('[data-trn-answer]').forEach(option => option.setAttribute('aria-pressed', String(option === button)));
      container.querySelector('.train-tip').textContent = trnFeedback();
    } else if ('trnConfirm' in data) {
      trn.guide = 'confirmed';
      refresh();
    } else if ('trnReset' in data) {
      trn.guide = '';
      refresh('[data-trn-consent]');
    } else if ('trnPrint' in data) window.print();
  });
  container.addEventListener('submit', event => {
    event.preventDefault();
    if (event.target.matches('[data-trn-guide]')) {
      trn.guide = event.target.querySelector('[data-trn-consent]').checked ? 'pending' : 'guide';
    } else if (event.target.matches('[data-trn-enquiry]')) {
      delete trn.drafts[trn.course];
      trn.enquiry = true;
    }
    else return;
    refresh();
    document.querySelector('.train-page [data-trn-focus]')?.scrollIntoView({ block: 'nearest' });
  });
}
