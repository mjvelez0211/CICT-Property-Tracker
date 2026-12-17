CICT Property Tracker — Fix 404 on Vercel
========================================

COMMON CAUSE OF 404
-------------------
index.html is NOT in the project ROOT on Vercel.

WRONG structure on GitHub/Vercel:
  cict-tracker-web/
    index.html
    app.js
    ...

CORRECT structure (files at root of repo):
  index.html
  app.js
  styles.css
  cict-logo.png
  vercel.json

DEPLOY STEPS
------------
1. Unzip cict-tracker-vercel.zip
2. Upload files so index.html is at the TOP of the repo (not inside a subfolder)
3. Vercel → New Project → Import repo
4. Framework Preset: Other
5. Root Directory: leave EMPTY / "."
6. Build Command: leave EMPTY
7. Output Directory: leave EMPTY
8. Deploy

If you already deployed with a nested folder:
  Project Settings → General → Root Directory → set to the folder that CONTAINS index.html
  Redeploy

Local test before deploy:
  Open index.html in browser, or:
  npx serve .
