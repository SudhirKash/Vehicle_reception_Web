# Vehicle Reception – web app (Android, tablet, PC)

The same checklist as the PC program, in the browser. It works offline after the first
visit and can be installed on the home screen like an app.

## Files

| File | Purpose |
|---|---|
| `index.html` | the whole app (it can also be opened on its own) |
| `manifest.webmanifest`, `sw.js`, `icon-*.png` | make it installable and let it work offline |
| `TEAMS-SETUP.md` | one-time setup so **Send to Teams** uploads Word + PDF automatically |

## Put it online (choose one)

The camera, sharing and installing need **HTTPS**, so it has to be hosted. Some options:

* **Your company web server / intranet:** copy the 5 files into a folder.
* **GitHub Pages** (free): create a repository, upload the 5 files, then
  *Settings → Pages → Deploy from branch*. You get `https://<name>.github.io/<repo>/`.
* **Azure Static Web Apps** or any static hosting.

*SharePoint document libraries won't work: they download `.html` files instead of opening them.*

## Install on Android

Open the link in **Chrome** → menu **⋮** → **Add to Home screen / Install app**.

## Daily use

1. **Vehicle**: model, VIN, etc. (the operator name and date are filled in automatically).
2. **Damage**: choose the damage type, then tap the car picture. Tap a mark to remove it.
3. **Checklist**: OK / Partial / NOK / N/A on each line, with values and remarks.
   *Rest OK* fills the remaining lines of a section.
4. **Photos**: *Take photo* opens the camera. Add captions.
5. **Finish**: **Create Word + PDF** → **Send to Teams**.

The work is saved on the phone automatically, so closing the app loses nothing. Nothing leaves
the phone until you send it.
