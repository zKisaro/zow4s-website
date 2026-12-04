ZOW4S WEBSITE — INSTALLATION ON ONE.COM

CONTENTS
- index.html
- styles.css
- app.js

UPLOAD
1. Open your one.com Control Panel.
2. Open File Manager for zow4s.be.
3. Open the public_html folder.
4. Upload the three files from this ZIP directly into public_html.
5. Make sure index.html is directly inside public_html (not inside another nested folder).
6. Visit https://zow4s.be

STRAPI CONNECTION
The website is configured to read published content from:
https://site--zow4s-repository--bpkhvdx9gm69.code.run

It reads these endpoints:
- /api/athletes
- /api/galleries
- /api/articles

IMPORTANT — CORS
If the website loads but the browser console shows a CORS error, Strapi must allow the website origin.
In the Strapi project, check config/middlewares.js and configure the cors middleware to allow:
https://zow4s.be
https://www.zow4s.be
Then commit, push and redeploy Strapi.

CONTENT
Create and publish entries in Strapi Content Manager. Uploaded media must be available from the Strapi public URL.
This is a static frontend; the CMS remains hosted separately on Northflank.
