{
  const TO = 'jm-optiprocess@outlook.com';
  const $ = id => document.getElementById(id);
  const SUJETS = {
    flux: 'Gestion des flux',
    qualiweb: 'QualiWeb',
    devis: 'Devis semi-automatique',
    specifique: 'Développement spécifique artisan',
    processus: 'Optimisation de processus',
    automatisation: 'Automatisation et IA',
    echange: 'Échange de 30 minutes'
  };

  const choisirSujet = () => {
    const v = SUJETS[location.hash.slice(1)];
    if (!v) return;
    const s = $('f-sujet');
    for (let i = 0; i < s.options.length; i++) if (s.options[i].text === v) s.selectedIndex = i;
  };
  choisirSujet();
  addEventListener('hashchange', choisirSujet);

  $('contact-form').addEventListener('submit', e => {
    e.preventDefault();
    const nom = $('f-nom').value.trim(), mail = $('f-email').value.trim(), msg = $('f-msg').value.trim();
    const err = $('err');
    if (!nom || !/^\S+@\S+\.\S+$/.test(mail) || !msg) {
      err.textContent = 'Renseignez votre nom, une adresse e-mail valide et votre message.';
      return;
    }
    err.textContent = '';
    const ent = $('f-ent').value.trim(), sujet = $('f-sujet').value;
    const subject = 'Demande de contact Optiprocess : ' + sujet;
    const body = 'Nom : ' + nom + '\nE-mail : ' + mail + (ent ? '\nEntreprise : ' + ent : '') + '\nSujet : ' + sujet + '\n\n' + msg;
    $('out-text').textContent = 'Objet : ' + subject + '\n\n' + body;
    $('out').classList.add('on');
    try { location.href = 'mailto:' + TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body); } catch (x) {}
  });

  $('copy').addEventListener('click', () => {
    const t = $('out-text').textContent, c = $('copied');
    const ko = () => { c.textContent = ' Copie impossible, sélectionnez le texte à la main.'; };
    try { navigator.clipboard.writeText(t).then(() => { c.textContent = ' Copié.'; }, ko); } catch (x) { ko(); }
  });
}
