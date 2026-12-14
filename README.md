# GoalGetters Digital Solutions website
Static site, no dependencies. Needs Node 18+.

## Run locally
`npm run dev` then open the address shown.

## Deploy
1. Create an empty GitHub repository and upload everything in this folder.
2. In Vercel choose Add New > Project, import the repository and press Deploy (settings come from vercel.json).
3. Every push to the main branch redeploys.
4. Custom domain: Project > Settings > Domains, then add environment variable SITE_URL=https://yourdomain and redeploy.

## Update content
Edit `content.js`: services, projects, testimonials, credentials, articles, FAQs, WhatsApp number, Formspree ID.
Images go in `assets/img`. New brands: edit the `brand()` function in `build.js`.

## Before launch
- Add the Formspree ID (until then the form opens the visitor's email app), then send a test.
- Have the privacy policy and terms reviewed; they are starter drafts.
- Confirm you have the right to use every image.
- Check the live site on a phone and a computer.
