# Soil360 — website and installable app (version 1.1.0)

This folder is the complete app. It is a normal website, so it can be hosted for free, and students can install it on Android, iPhone, Windows and Mac. Once opened, it also works with no internet.

## What is in this folder

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `manifest.webmanifest` | Name, colours and icons used when the app is installed |
| `sw.js` | Makes the app work offline and delivers updates |
| `lib/` | Chart and Word-file libraries, stored locally so they work offline |
| `icons/` | App icons |
| `version.json`, `CHANGELOG.md` | Version number and list of changes |
| `.nojekyll` | Tells GitHub Pages to publish the files exactly as they are |

## Put it online for free: GitHub Pages (recommended)

1. Create a free account at **github.com**.
2. Click **New repository**. Name it, for example, `soil360`. Choose **Public**. Click **Create repository**.
3. Click **uploading an existing file**. Drag in **everything inside this folder** (not the folder itself), including the `lib` and `icons` folders. Click **Commit changes**.
   - The `.nojekyll` file is hidden on some computers. If it does not upload, create it on GitHub: **Add file → Create new file**, name it `.nojekyll`, leave it empty, commit.
4. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
5. After a minute or two the address appears at the top of that page, for example `https://yourname.github.io/soil360/`. Share this link with students.

### Quicker alternative: Netlify Drop
Go to **app.netlify.com/drop**, sign in, and drag this whole folder onto the page. You get a link at once. Rename the site under **Site configuration** if you like.

## How students install it

- **Android (Chrome):** open the link, tap **Install app** in the top bar (or the ⋮ menu → **Install app / Add to Home screen**).
- **iPhone / iPad (Safari):** open the link, tap **Share**, then **Add to Home Screen**.
- **Windows / Mac (Chrome or Edge):** open the link, click **Install app** in the top bar (or the install icon at the right of the address bar).

The installed app opens in its own window with its own icon and works offline. Each student's saved samples, inputs and lab notes stay on their own device. **My saved work → Download backup** moves them to another device.

## Publishing an update

1. Get the new build (a new zip with a higher version number).
2. On GitHub, open the repository, click **Add file → Upload files**, drag in all the new files, and commit. Files with the same name are replaced.
3. Students who already have the app see **"A new version is ready — Update now"** the next time they open it while online. Their saved work is kept.

Rules that keep updates safe:
- Always upload `sw.js` together with `index.html`. The version number inside `sw.js` is what tells phones and computers that an update exists.
- Never rename or delete the repository, or the link and every installed copy will stop updating.
- Student data is stored under keys that start with `geolab_`. New versions read the same keys, and the app has a built-in data upgrade step for future format changes.

## Using your own domain later (optional)
In **Settings → Pages → Custom domain**, enter a domain you own (for example `soil360.yourdomain.com`) and follow GitHub's DNS instructions. Installed apps should be reinstalled from the new address, so decide on the final address before sharing widely.

## Not included in this version
The AI soil report reader is switched off. Turning it on later needs a small paid server with an AI API key.
