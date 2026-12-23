/* One code for /keyfly/install and /keyfly/sync (QR code of a sync, fragment only).
   The fragment holds the one-time secret of a sync: it stays in this closure, is never stored, logged or sent,
   and only goes to the app com.keyfly.vault through an intent that names its package. */
(function () {
  'use strict';

  // One switch per store not published yet: until it is set, the device reads "coming soon".
  // Google Play: Keyfly is in closed testing (track alpha) and the listing is not public. While false, Android gets the web app
  // first and the Play link only as "testers" (same pattern as PLAY_PUBLIC of /ac/pair); true once the listing is public.
  var PLAY_PUBLISHED = false;
  var MAC_DOWNLOAD_URL = ''; // the direct .dmg download, once published (not the Mac App Store, like Asimov AC)
  var FLATHUB_URL = ''; // the Flathub page, once published

  var STORE_ID = '9NGZC1LK5XFN';
  var PACKAGE = 'com.keyfly.vault';
  var SYNC_URL = 'https://pmeig.github.io/keyfly/sync';
  var OPEN_DELAY = 1000;
  var BLOCKED_DELAY = 3000;

  var store = { id: 'store', url: 'ms-windows-store://pdp/?productid=' + STORE_ID, web: 'https://apps.microsoft.com/detail/' + STORE_ID };
  var play = { id: 'play', url: 'https://play.google.com/store/apps/details?id=' + PACKAGE };
  var webApp = { id: 'web', url: 'https://pmeig-keyfly.duckdns.org:18443/' };
  var macDownload = { id: 'mac', url: MAC_DOWNLOAD_URL };
  var flathub = { id: 'linux', url: FLATHUB_URL };
  // What each device can install. One offer: automatic redirect, no tap. Several: the choice sheet. None: "coming soon".
  var OFFERS = { windows: [store], android: PLAY_PUBLISHED ? [play] : [], mac: MAC_DOWNLOAD_URL ? [macDownload] : [], linux: FLATHUB_URL ? [flathub] : [], ios: [webApp], other: [webApp] };

  var isSync = document.currentScript.getAttribute('data-page') === 'sync';
  var link = null;
  var expired = false;

  // Before anything else: keep the fragment in memory and take it out of the address and history entry.
  if (location.hash) {
    var raw = location.hash.slice(1);
    history.replaceState(history.state, '', location.pathname + location.search);
    if (isSync) {
      var params = new URLSearchParams(raw);
      expired = Number(params.get('x')) > 0 && Number(params.get('x')) * 1000 < Date.now();
      if (params.get('v') === '1' && params.get('s') && params.get('k')) link = SYNC_URL + '#' + raw;
    }
  }
  // A new QR code opened in the same tab.
  window.addEventListener('hashchange', function () { if (location.hash) location.reload(); });

  var TEXTS = {
    fr: {
      storeTitle: 'Ouverture du Microsoft Store', storeText: 'Windows détecté. Keyfly s’installe et se met à jour par le Store.',
      playTitle: 'Ouverture de Google Play', playText: 'Android détecté.',
      webTitle: 'Ouverture de Keyfly', iosText: 'iPhone détecté. Ensuite : Partager, puis Sur l’écran d’accueil.',
      otherText: 'Keyfly s’ouvre en version web.',
      storeBack: 'Le Store ne s’est pas ouvert ?', storeBackText: 'Rien ne s’ouvrira tout seul. Utilisez un des boutons ci-dessous.',
      playBack: 'Installer Keyfly', webBack: 'Installer Keyfly',
      backText: 'La page ne s’est pas ouverte, ou vous êtes revenu ici.',
      otherBack: 'Keyfly, version web',
      soon: { mac: ['Bientôt en téléchargement pour Mac', 'Keyfly pour Mac n’est pas encore publié.'], linux: ['Bientôt sur Flathub', 'Keyfly pour Linux n’est pas encore publié.'] },
      macTitle: 'Téléchargement pour Mac', macText: 'Mac détecté.', linuxTitle: 'Ouverture de Flathub', linuxText: 'Linux détecté.',
      openMac: 'Télécharger pour Mac', openLinux: 'Ouvrir Flathub',
      openStore: 'Ouvrir le Microsoft Store', storeWeb: 'Page web du Store', openPlay: 'Ouvrir Google Play', openWeb: 'Ouvrir Keyfly (version web)',
      cancel: 'Annuler', wrong: 'Pas le bon appareil ?', choose: 'Choisir', chooseTitle: 'Choisir l’appareil à équiper', close: 'Fermer',
      pc: 'PC Windows', pcSub: 'Keyfly · Microsoft Store', android: 'Android', androidSub: 'Keyfly · Google Play', androidSoon: 'Keyfly · Google Play (test fermé, testeurs)',
      iphone: 'iPhone', iphoneSub: 'Keyfly · web, écran d’accueil', otherDevice: 'Autre appareil', otherSub: 'Keyfly · version web',
      mac: 'Mac', macSub: 'Keyfly · téléchargement', macSoon: 'Keyfly · bientôt en téléchargement', linux: 'Linux', linuxSub: 'Keyfly · Flathub', linuxSoon: 'Keyfly · bientôt sur Flathub',
      steps: ['Partager', 'Sur l’écran d’accueil', 'Ajouter'],
      scanTitle: 'Keyfly ne s’est pas ouvert ?', scanText: 'Touchez « Ouvrir dans Keyfly ». Si l’application n’est pas installée, installez-la depuis Google Play. Sinon, ouvrez Keyfly et scannez le QR code depuis l’application.',
      scanSteps: ['Ouvrez Keyfly', 'Touchez Synchroniser et scannez le PC'],
      closedTitle: 'Keyfly sur Android', closedText: 'Keyfly est en test fermé sur Google Play : seuls les testeurs invités peuvent l’installer. Les autres peuvent ouvrir la version web.', playTesters: 'Google Play (testeurs)',
      openApp: 'Ouvrir dans Keyfly', opening: 'Ouverture de Keyfly', openingText: 'Android détecté. La synchronisation continue dans l’application.',
      secret: 'Cette page n’envoie le code du QR à aucun serveur.',
      expired: 'Ce QR code a expiré : affichez-en un nouveau sur le PC. ',
      iosSync: 'La synchronisation n’est pas encore possible depuis un iPhone. '
    },
    en: {
      storeTitle: 'Opening Microsoft Store', storeText: 'Windows detected. Keyfly installs and updates through the Store.',
      playTitle: 'Opening Google Play', playText: 'Android detected.',
      webTitle: 'Opening Keyfly', iosText: 'iPhone detected. Next: Share, then Add to Home Screen.',
      otherText: 'Keyfly opens as a web app.',
      storeBack: 'Did the Store not open?', storeBackText: 'Nothing will open by itself. Use one of the buttons below.',
      playBack: 'Install Keyfly', webBack: 'Install Keyfly',
      backText: 'The page did not open, or you came back here.',
      otherBack: 'Keyfly, web app',
      soon: { mac: ['Download for Mac coming soon', 'Keyfly for Mac is not published yet.'], linux: ['Coming soon on Flathub', 'Keyfly for Linux is not published yet.'] },
      macTitle: 'Downloading for Mac', macText: 'Mac detected.', linuxTitle: 'Opening Flathub', linuxText: 'Linux detected.',
      openMac: 'Download for Mac', openLinux: 'Open Flathub',
      openStore: 'Open Microsoft Store', storeWeb: 'Store web page', openPlay: 'Open Google Play', openWeb: 'Open Keyfly (web app)',
      cancel: 'Cancel', wrong: 'Wrong device?', choose: 'Choose', chooseTitle: 'Choose the device to set up', close: 'Close',
      pc: 'Windows PC', pcSub: 'Keyfly · Microsoft Store', android: 'Android', androidSub: 'Keyfly · Google Play', androidSoon: 'Keyfly · Google Play (closed test, testers)',
      iphone: 'iPhone', iphoneSub: 'Keyfly · web, Home Screen', otherDevice: 'Other device', otherSub: 'Keyfly · web app',
      mac: 'Mac', macSub: 'Keyfly · download', macSoon: 'Keyfly · download coming soon', linux: 'Linux', linuxSub: 'Keyfly · Flathub', linuxSoon: 'Keyfly · coming soon on Flathub',
      steps: ['Share', 'Add to Home Screen', 'Add'],
      scanTitle: 'Did Keyfly not open?', scanText: 'Tap “Open in Keyfly”. If the app is not installed, install it from Google Play. Otherwise open Keyfly and scan the QR code from inside the app.',
      scanSteps: ['Open Keyfly', 'Tap Sync and scan the PC'],
      closedTitle: 'Keyfly on Android', closedText: 'Keyfly is in closed testing on Google Play: only invited testers can install it. Everyone else can open the web app.', playTesters: 'Google Play (testers)',
      openApp: 'Open in Keyfly', opening: 'Opening Keyfly', openingText: 'Android detected. The sync goes on in the app.',
      secret: 'This page sends the QR code to no server.',
      expired: 'This QR code has expired: show a new one on the PC. ',
      iosSync: 'Sync is not possible from an iPhone yet. '
    }
  };

  // Order matters: Android and iOS also say "Linux" or "Mac OS X"; an iPad may say "Macintosh".
  function osOf(ua, touchPoints) {
    if (/iPhone|iPad|iPod/i.test(ua)) return 'ios';
    if (/Android/i.test(ua)) return 'android';
    if (/Macintosh/i.test(ua)) return touchPoints > 1 ? 'ios' : 'mac';
    if (/Windows/i.test(ua)) return /Windows Phone/i.test(ua) ? 'other' : 'windows';
    if (/Linux|X11/i.test(ua) && !/CrOS/.test(ua)) return 'linux';
    return 'other';
  }

  function start() {
    var lang = /^fr/i.test(navigator.language || '') ? 'fr' : 'en';
    var t = TEXTS[lang];
    var os = osOf(navigator.userAgent, navigator.maxTouchPoints || 0);
    var offers = OFFERS[os];
    var timer = 0;

    function byId(id) { return document.getElementById(id); }
    function element(tag, text, className) {
      var node = document.createElement(tag);
      if (text) node.textContent = text;
      if (className) node.className = className;
      return node;
    }
    function anchor(href, text, className) {
      var a = element('a', text, className);
      a.href = href;
      a.rel = 'noreferrer';
      return a;
    }

    // Every screen is one call: what is not given is hidden.
    function show(screen) {
      document.body.classList.toggle('busy', !!screen.busy);
      byId('screen').setAttribute('aria-busy', screen.busy ? 'true' : 'false');
      byId('title').textContent = screen.title;
      byId('text').textContent = (expired ? t.expired : '') + (isSync && os === 'ios' ? t.iosSync : '') + screen.text;
      byId('badge').hidden = !screen.badge;
      byId('badge').textContent = screen.badge || '';
      var steps = byId('steps');
      steps.textContent = '';
      (screen.steps || []).forEach(function (step) { steps.appendChild(element('li', step)); });
      steps.hidden = !screen.steps;
      var actions = byId('actions');
      var hadFocus = actions.contains(document.activeElement);
      actions.textContent = '';
      (screen.actions || []).forEach(function (action) { actions.appendChild(action); });
      if (hadFocus) byId('title').focus();
      byId('note').hidden = !(isSync && link);
      byId('note').textContent = t.secret;
    }

    function offerButtons(offer) {
      if (offer.id === 'store') return [anchor(offer.url, t.openStore, 'btn pri'), anchor(offer.web, t.storeWeb, 'btn sec')];
      return [anchor(offer.url, { play: t.openPlay, mac: t.openMac, linux: t.openLinux, web: t.openWeb }[offer.id], 'btn pri')];
    }

    // After a blocked redirect, a Cancel or a return with Back: nothing opens by itself any more.
    function fallback(offer) {
      clearTimeout(timer);
      var store = offer.id === 'store';
      show({
        title: store ? t.storeBack : os === 'other' ? t.otherBack : t.webBack,
        text: store ? t.storeBackText : t.backText,
        steps: os === 'ios' ? t.steps : undefined,
        actions: offerButtons(offer)
      });
    }

    function redirect(offer) {
      var cancel = element('button', t.cancel, 'btn sec');
      cancel.type = 'button';
      cancel.addEventListener('click', function () { mark(); fallback(offer); byId('title').focus(); });
      show({
        busy: true,
        title: t[offer.id + 'Title'],
        text: offer.id !== 'web' ? t[offer.id + 'Text'] : os === 'ios' ? t.iosText : t.otherText,
        actions: [cancel]
      });
      // An iPhone owner who scanned a sync code needs the time to read that the sync will not happen.
      timer = setTimeout(function () {
        mark();
        location.assign(offer.url);
        timer = setTimeout(function () { fallback(offer); }, BLOCKED_DELAY);
      }, isSync && os === 'ios' ? 3 * OPEN_DELAY : OPEN_DELAY);
    }

    // Marks this history entry (no storage: the origin is shared), so that Back never redirects again.
    function mark() { history.replaceState({ keyflyLeft: true }, ''); }
    function left() { return !!(history.state && history.state.keyflyLeft); }

    // Android while Google Play is a closed test: the web app first (no dead end for a visitor who is not a tester), Play for testers.
    function closedTest() {
      show({ title: t.closedTitle, text: t.closedText,
        actions: [anchor(webApp.url, t.openWeb, 'btn pri'), anchor(play.url, t.playTesters, 'btn sec')] });
    }

    function soon() {
      if (os === 'android') closedTest();
      else show({ title: t.soon[os][0], text: t.soon[os][1] });
    }

    function row(name, sub, href) {
      var item = element('li');
      var content = href ? anchor(href, name) : element('span', name);
      content.appendChild(element('small', sub));
      item.appendChild(content);
      return item;
    }
    var names = { store: [t.pc, t.pcSub], play: [t.android, t.androidSub], mac: [t.mac, t.macSub], linux: [t.linux, t.linuxSub], web: [t.otherDevice, t.otherSub] };

    function openSheet(own) {
      var rows = byId('rows');
      rows.textContent = '';
      if (own) {
        offers.forEach(function (offer) { rows.appendChild(row(names[offer.id][0], names[offer.id][1], offer.url)); });
      } else {
        rows.appendChild(row(t.pc, t.pcSub, store.url));
        rows.appendChild(row(t.android, PLAY_PUBLISHED ? t.androidSub : t.androidSoon, play.url));
        rows.appendChild(row(t.iphone, t.iphoneSub, webApp.url));
        rows.appendChild(MAC_DOWNLOAD_URL ? row(t.mac, t.macSub, MAC_DOWNLOAD_URL) : row(t.mac, t.macSoon));
        rows.appendChild(FLATHUB_URL ? row(t.linux, t.linuxSub, FLATHUB_URL) : row(t.linux, t.linuxSoon));
        rows.appendChild(row(t.otherDevice, t.otherSub, webApp.url));
      }
      byId('sheet').showModal();
    }

    // The screen of this device when nothing is to be opened by itself.
    function rest() {
      if (canOpenApp()) blocked();
      else if (offers.length === 0) soon();
      else if (offers.length === 1) fallback(offers[0]);
      else {
        var button = element('button', t.choose, 'btn pri');
        button.type = 'button';
        button.addEventListener('click', function () { openSheet(true); });
        show({ title: t.chooseTitle, text: '', actions: [button] });
      }
    }

    // Sync on Android: hand the link to the app, only to our package. The fallback address carries no secret.
    function canOpenApp() { return isSync && os === 'android' && !!link && !expired; }
    function appIntent() {
      return 'intent://sync#Intent;scheme=keyfly;package=' + PACKAGE
        + ';S.link=' + encodeURIComponent(link)
        + ';S.browser_fallback_url=' + encodeURIComponent(location.origin + location.pathname + '?app=0') + ';end';
    }
    // The app did not open (or the visitor came back): offer the tap, Google Play, or the scan from inside the app.
    function blocked() {
      show({ title: t.scanTitle, text: t.scanText, steps: t.scanSteps,
        actions: [anchor(appIntent(), t.openApp, 'btn pri'), anchor(play.url, PLAY_PUBLISHED ? t.openPlay : t.playTesters, 'btn sec')] });
    }
    function openApp() {
      var intent = appIntent();
      show({ busy: true, title: t.opening, text: t.openingText });
      timer = setTimeout(function () {
        mark();
        location.assign(intent);
        // Blocked without a tap: offer the tap.
        timer = setTimeout(blocked, BLOCKED_DELAY);
      }, OPEN_DELAY);
    }

    document.documentElement.lang = lang;
    if (os === 'windows' || os === 'mac' || os === 'linux') byId('mark').src = 'keyfly-mark.svg';
    byId('wrong').textContent = t.wrong;
    byId('choose').textContent = t.choose;
    byId('sheet-title').textContent = t.chooseTitle;
    byId('close').textContent = t.close;
    byId('foot').hidden = false;
    byId('choose').addEventListener('click', function () {
      clearTimeout(timer);
      mark();
      rest();
      openSheet(false);
    });
    byId('close').addEventListener('click', function () { byId('sheet').close(); });

    // Back from the other page through the back-forward cache.
    window.addEventListener('pageshow', function (event) {
      if (event.persisted) { clearTimeout(timer); rest(); }
    });

    if (canOpenApp() && !left()) openApp();
    else if (left() || offers.length === 0) rest();
    else if (offers.length === 1) redirect(offers[0]);
    else { rest(); openSheet(true); }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
