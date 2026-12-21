{
  // Envoi direct par FormSubmit (formsubmit.co) : le message arrive dans la boîte de TO,
  // sans ouvrir la messagerie du visiteur. Si l'envoi échoue, le texte est proposé à copier.
  const TO = 'jm-optiprocess@outlook.com';
  const ENDPOINT = 'https://formsubmit.co/ajax/' + TO;
  const $ = id => document.getElementById(id);
  const SUJETS = {
    flux: 'Gestion des flux',
    pilotys: 'Pilotys',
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

  const form = $('contact-form'), send = $('send'), err = $('err'), ok = $('ok'), out = $('out');

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const nom = $('f-nom').value.trim(), mail = $('f-email').value.trim(), msg = $('f-msg').value.trim();
    ok.classList.remove('on'); out.classList.remove('on');
    if (!nom || !/^\S+@\S+\.\S+$/.test(mail) || !msg) {
      err.textContent = 'Renseignez votre nom, une adresse e-mail valide et votre message.';
      return;
    }
    err.textContent = '';
    const ent = $('f-ent').value.trim(), sujet = $('f-sujet').value;
    const subject = 'Demande de contact Optiprocess : ' + sujet;
    const body = 'Nom : ' + nom + '\nE-mail : ' + mail + (ent ? '\nEntreprise : ' + ent : '') + '\nSujet : ' + sujet + '\n\n' + msg;

    send.disabled = true; send.textContent = 'Envoi en cours…';
    try {
      const r = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          Nom: nom, email: mail, Entreprise: ent || '—', Sujet: sujet, Message: msg,
          _subject: subject, _replyto: mail, _template: 'table', _captcha: 'false',
          _honey: $('f-site').value
        })
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || String(d.success) !== 'true') throw new Error(d.message || 'HTTP ' + r.status);
      form.reset();
      choisirSujet();
      ok.classList.add('on');
    } catch (x) {
      $('out-text').textContent = 'Objet : ' + subject + '\n\n' + body;
      out.classList.add('on');
    } finally {
      send.disabled = false; send.textContent = 'Envoyer mon message';
    }
  });

  $('copy').addEventListener('click', () => {
    const t = $('out-text').textContent, c = $('copied');
    const ko = () => { c.textContent = ' Copie impossible, sélectionnez le texte à la main.'; };
    try { navigator.clipboard.writeText(t).then(() => { c.textContent = ' Copié.'; }, ko); } catch (x) { ko(); }
  });
}
