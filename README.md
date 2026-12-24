# My Apps — the app store

A small static website that lists your apps with a Download button for each.
No build step, no backend, no database. It is plain HTML, CSS and JavaScript.

## Files

```
index.html          page structure (store name and text live here)
styles.css          the look (light and dark)
apps.js             the app list: name, description, version, icon, APK file, tags
site.js             draws the cards from apps.js, sorted by name (A to Z)
serve.js            tiny local server for trying it on your PC (not used on Render)
icons/              one icon per app
downloads/          one APK per app, plus MyApps.apk (the Android wrapper app)
```

`MyApps.apk` is not in `apps.js`, so it has no card of its own. It is still
served, so you can download it from `<site>/downloads/MyApps.apk`.
Copy the new wrapper there after each rebuild of `my-apps-android/`.

## Add a new app

1. Copy the APK into `downloads/`, for example `downloads/MyApp.apk`.
2. Copy its icon into `icons/`, for example `icons/my-app.png`
   (a 192 or 512 pixel square PNG works well; SVG works too).
3. Open `apps.js` and add one entry:

```js
{
  name: "My App",
  description: "One or two short sentences about what it does.",
  version: "1.0",
  android: "Android 10+",
  size: "120 KB",
  icon: "icons/my-app.png",
  file: "downloads/MyApp.apk",
  tags: ["Works offline", "No account"],
},
```

To change the store name, edit `index.html` (the title, the brand name and
the heading).

## See it on your PC

```bash
cd app-store
bun serve.js
```

Then open <http://127.0.0.1:8080/>. Any static file server works too
(for example `npx serve` or `python -m http.server 8080` when Python is installed).
To open the store from a phone on the same Wi-Fi, start it with
`HOST=0.0.0.0 bun serve.js` and use `http://<your-pc-ip>:8080/`.

## Publish it on Render (free)

The easiest layout: the Git repo holds the *contents* of this folder, so
`index.html` is at the top of the repo.

1. Create an empty repo on GitHub (or GitLab or Bitbucket), then push this folder:

   ```bash
   cd app-store
   git init
   git add .
   git commit -m "App store"
   git branch -M main
   git remote add origin https://github.com/<your-name>/<repo-name>.git
   git push -u origin main
   ```
2. In the Render Dashboard: **New → Static Site**.
3. Connect your Git provider and pick the repo.
4. Set **Branch** to `main`, leave **Root Directory** empty, leave **Build Command**
   empty, and set **Publish Directory** to `.`.
5. Click **Deploy Static Site**. Render gives you a public `onrender.com` address.

If the repo has this store in a subfolder instead, set **Root Directory** to that
subfolder and **Publish Directory** to `.`.

## Notes about the APKs

- `ReplyLater.apk`, `Inkbook.apk` and `EmberQuest.apk` are signed release builds.
- `ComingUp.apk`, `Basket.apk` and `OnTrack.apk` are debug builds made by their
  projects. They install and work, but they use the default Android debug key.
  When you have a release build, replace the file in `downloads/` and keep the
  same file name.
- After you rebuild an app, copy the new APK over the old one in `downloads/`
  and update `version` (and `size`) in `apps.js`.
