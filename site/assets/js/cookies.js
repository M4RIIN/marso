(function () {
  'use strict';

  var CLE_STOCKAGE = 'consentement-statistiques';
  var ID_CONTENEUR = 'GTM-K7Q4WXGG';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });

  function lireChoix() {
    try { return localStorage.getItem(CLE_STOCKAGE); } catch (e) { return null; }
  }

  function memoriserChoix(choix) {
    try { localStorage.setItem(CLE_STOCKAGE, choix); } catch (e) {}
  }

  function chargerBalise() {
    if (document.getElementById('balise-gtm')) return;
    gtag('consent', 'update', { analytics_storage: 'granted' });
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var script = document.createElement('script');
    script.id = 'balise-gtm';
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + ID_CONTENEUR;
    document.head.appendChild(script);
  }

  function retirerBandeau() {
    var bandeau = document.getElementById('bandeau-cookies');
    if (bandeau) bandeau.remove();
  }

  function trancher(choix) {
    memoriserChoix(choix);
    retirerBandeau();
    if (choix === 'accepte') chargerBalise();
  }

  function creerBouton(libelle, choix) {
    var bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.className = 'btn' + (choix === 'accepte' ? ' primaire' : '');
    bouton.textContent = libelle;
    bouton.addEventListener('click', function () { trancher(choix); });
    return bouton;
  }

  function afficherBandeau() {
    if (document.getElementById('bandeau-cookies')) return;
    var bandeau = document.createElement('div');
    bandeau.id = 'bandeau-cookies';
    bandeau.className = 'bandeau-cookies';
    bandeau.setAttribute('role', 'dialog');
    bandeau.setAttribute('aria-labelledby', 'bandeau-cookies-titre');

    var titre = document.createElement('p');
    titre.id = 'bandeau-cookies-titre';
    titre.className = 'bandeau-cookies__titre';
    titre.textContent = 'Mesure d’audience';

    var texte = document.createElement('p');
    texte.className = 'bandeau-cookies__texte';
    texte.appendChild(document.createTextNode('J’utilise Google Analytics pour comprendre quelles pages sont lues. Rien n’est collecté sans votre accord. '));
    var lien = document.createElement('a');
    lien.href = 'confidentialite.html#cookies';
    lien.textContent = 'En savoir plus';
    texte.appendChild(lien);

    var actions = document.createElement('div');
    actions.className = 'bandeau-cookies__actions';
    actions.appendChild(creerBouton('Refuser', 'refuse'));
    actions.appendChild(creerBouton('Accepter', 'accepte'));

    bandeau.appendChild(titre);
    bandeau.appendChild(texte);
    bandeau.appendChild(actions);
    document.body.appendChild(bandeau);
  }

  function brancherGestionCookies() {
    var declencheurs = document.querySelectorAll('[data-gerer-cookies]');
    for (var i = 0; i < declencheurs.length; i++) {
      declencheurs[i].addEventListener('click', afficherBandeau);
    }
  }

  function demarrer() {
    brancherGestionCookies();
    var choix = lireChoix();
    if (choix === 'accepte') chargerBalise();
    else if (choix !== 'refuse') afficherBandeau();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
})();
