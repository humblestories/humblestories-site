# humblestories.com

The public site for Humble Stories and the novels of Radley Lowell. Plain HTML and CSS with no build step, made for GitHub Pages.

## Files

| File | What it is |
|---|---|
| `index.html` | Humble Stories home page |
| `radley-lowell.html` | Author page |
| `we-were-good-at-waiting.html` | Book page, with the sweeping-light header, the blurb, the first letter, and the sign-up form |
| `404.html` | Page for addresses that don't exist |
| `css/site.css` | All the styling |
| `js/beam.js` | The lighthouse animation on the book page (one white flash every ten seconds) |
| `images/` | The Humble Stories logo (`humble-stories-logo-*.svg`, `humble-stories-mark-*.svg`), web-sized front cover (large and small), the skiff from the back cover, and `og-we-were-good-at-waiting.jpg`, the picture shown when someone shares a link |
| `favicon.svg` | The Humble Stories book-and-flame icon in the browser tab (`images/apple-touch-icon.png` is the phone home-screen version) |
| `CNAME` | Tells GitHub Pages to serve the site at humblestories.com |

## Before launch

1. **Author bio.** `radley-lowell.html` has a `TODO` comment where one or two personal lines can go.
2. **Release date.** The pages say "Coming 2027". On `we-were-good-at-waiting.html` (header badge and **Release**), on the author page and on the home page, change it to the date, and add buy links when you have them.
3. **Newsletter.** Done. The sign-up form on `we-were-good-at-waiting.html` sends addresses to Kit (form ID 10270072). Kit emails each reader a link to confirm. To test it after launch, sign up with your own address and check that the confirmation email arrives.
4. **Excerpt.** The first letter on the book page matches Chapter 2 as drafted (with a few paragraphs left out). If you change that letter in Reedsy, update it here too.
5. **House style.** No em dashes or en dashes on the site either; use hyphens.

## Launch day: putting it on GitHub Pages

1. **Create the repository.** On GitHub, create a new **public** repository (for example `humblestories-site`). Free accounts can only publish Pages from public repositories.
2. **Upload the files.** Click **Add file → Upload files**, drag in everything in this folder (keep the `css` and `js` folders), and commit.
3. **Turn on Pages.** Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then branch `main` and folder `/ (root)`. Save. The site appears at `https://<your-username>.github.io/humblestories-site/` within a minute or two.
4. **Add the domain on GitHub first.** Still in **Settings → Pages**, enter `humblestories.com` under **Custom domain** and save. (The `CNAME` file does this too.) Do this *before* the DNS step.
5. **Point the domain at GitHub.** At the registrar where you bought humblestories.com, open the DNS settings and add:
   - Four **A** records for `@` (the bare domain): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - One **CNAME** record for `www` pointing to `<your-username>.github.io`
6. **Wait, then turn on HTTPS.** DNS can take up to 24 hours. Once GitHub shows the domain check as passing, tick **Enforce HTTPS**.

Check GitHub's current instructions on launch day in case the IP addresses have changed: docs.github.com → Pages → Configuring a custom domain.

## Adding a book or a pen name later

- **New book:** copy `we-were-good-at-waiting.html` to a new file named after the book, replace the text, and add a card for it on the author page and the home page.
- **New pen name:** copy `radley-lowell.html`, rename it, and add a card under "Our authors" on the home page and a link in the menu at the top of each page.
