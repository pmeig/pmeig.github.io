# pmeig.github.io

Static pages of the **Budget** app, served by GitHub Pages on the standard HTTPS port (443). The Budget server itself is only
reachable on port 18443 (shared IPv4 of the box), and Android only verifies App Links on port 443.

| Path | What |
|---|---|
| `/cooking/join` | Mail link landing page of Cooking (password reset): on Android it redirects to Google Play, other devices see a page with the Google Play button (no token, no personal data in the URL) |
| `/cooking/reset-password#token=…` | Mail link of Cooking (password reset): Android App Links open the app when it is installed; otherwise the page forwards the fragment unchanged to the web app of the Cooking server (`/w/reset`, port 18443; no token in a query string, no secret here) |
| `/budget/join?session=…&token=…` | Invitation relay: Android without the app goes to Google Play (the invitation travels in the `referrer`), iPhone and computers go to the web app (PWA) |
| `/.well-known/assetlinks.json` | Android App Links verification: the link opens the app directly when it is installed (SHA-256 of the app signing certificate) |
| `/budget/privacy.html` | Privacy policy (source of truth; it was removed from `web/public/` of pmeig/budget) |
| `/budget/delete-account.html` | Account deletion page (source of truth; it was removed from `web/public/` of pmeig/budget) |
| `/ac/join.html#code=…` | Invitation relay of AC: opens the web app with the code kept in the URL fragment; Windows devices also get a Microsoft Store button (added 2026-11-23, the link works once the app is published) |
| `/ac/confirmer-adresse#…`, `/ac/nouveau-mot-de-passe#…`, `/ac/repartir-de-zero#…` | Mail links of AC (address confirmation, password reset, restart): Android App Links open the app when it is installed; otherwise the page forwards the fragment unchanged to the same page of the AC server (no token in a query string, no secret here) |
| `/ac/pair#code=…&k=…` | QR code of a computer (Positron AC): opens AC, or offers to install it, per system (Android: `intent://` to the app, web app, Google Play with the install referrer; iPhone/iPad: copy the code, web app; Windows: `asimov-ac:`, Microsoft Store, web app; macOS/Linux: `asimov-ac:`, web app). `PLAY_PUBLIC` in the script: `false` while AC is in closed testing on Google Play. Nothing opens or downloads without a tap. Asimov AC mark |
| `/ac/computer#code=…` | Link shown by AC for Positron AC: open it (`positron-ac:/link#code=…`) or install it (Microsoft Store, .dmg, .deb, .rpm); on a phone or tablet, only says to open the link on the computer, with a copy button. Positron AC mark |
| `/.well-known/windows-app-web-link` | Windows app links of this host: Asimov AC opens `/ac/pair`, Positron AC opens `/ac/computer` (package family names of the Store identities, `desktop/store/identity.json` and `positron/store/identity.json` of pmeig/AC) |
| `/ac/asimov-ac-mark.svg`, `/ac/positron-ac-mark.svg` | Marks (44x44 header image) of Asimov AC (Saturn Band, ringed planet on an opaque dark square, simplified small-size master: every AC page except computer) and of Positron AC (« fused cross »: a planet with two crossed rings, small-size master: computer page) |
| `/ac/privacy.html` | Privacy policy of AC (French then English; source of truth) |
| `/ac/delete-account.html` | Account deletion page of AC (French then English; source of truth) |
| `/keyfly/install` | Install page of Keyfly, redirect per device without a tap: Windows goes to the Microsoft Store, iPhone/iPad and unknown devices to the web app; Android goes to Google Play once `PLAY_PUBLISHED` is true; while Keyfly is a closed test there, Android sees the web app first and the Play link only as "testers". Mac and Linux show "coming soon" (direct .dmg download, Flathub) until their switch is set at the top of `keyfly/landing.js`. A device with several offers gets a choice sheet; Back never redirects again (history state, nothing stored) |
| `/keyfly/sync#…` | QR code of a Keyfly sync: same code (`keyfly/landing.js`). The fragment (one-time secret) is removed from the address first, kept in memory only, never sent or stored. Android: `intent://` to `com.keyfly.vault` after 1 s (a QR scanned with the phone camera lands here); if the app did not open, a button retries, with Google Play and the scan from inside the app; other devices: as the install page. App Links (`assetlinks.json` entry) still to add: needs the SHA-256 fingerprints of the signing keys |
| `/keyfly/privacy.html` | Privacy policy of Keyfly: Windows launcher and vault, Android app, web app (PWA), syncing (French then English; source of truth; version 3, 2026-12-22; contact = e-mail or GitHub Issues of pmeig/keyfly) |

No secret here: the invitation token is only in the link that is shared, like before. The pairing codes of AC stay after the `#`, never sent to this site; the one exception is the Google Play link of `/ac/pair`, whose install referrer carries them to Google (a 5-minute code and the public code of the machine).

The privacy and account deletion pages are edited here only.
