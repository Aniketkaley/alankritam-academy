# Alankritam Academy — Standalone Subdomain Site

Deploy this folder as its own **Cloudflare Pages** project for `academy.alankritaminfotech.in`.

## Cloudflare Pages Setup
1. **Workers & Pages → Create → Pages → Upload assets** (or connect a dedicated GitHub repo).
2. Set Framework preset: `None`, Build command: *(empty)*, Output directory: `.`
3. Under **Custom domains → Set up a custom domain**, enter `academy.alankritaminfotech.in`.
   Cloudflare will auto-create the CNAME and SSL certificate.
4. Submit one test enrollment on `https://academy.alankritaminfotech.in/enroll/` and click the **FormSubmit activation link** sent to `training@alankritaminfotech.in` (first submission only).
5. Submit `https://academy.alankritaminfotech.in/sitemap.xml` in Google Search Console.

## Optional: After `academy.alankritaminfotech.in` Is Live
Add these `301` redirects to the main B2B site's `_redirects`:
```text
/academy https://academy.alankritaminfotech.in/ 301
/academy/* https://academy.alankritaminfotech.in/:splat 301
/courses.html https://academy.alankritaminfotech.in/courses/ 301
/enroll.html https://academy.alankritaminfotech.in/enroll/ 301
/module-1.html https://academy.alankritaminfotech.in/module-1.html 301
/module-2.html https://academy.alankritaminfotech.in/module-2.html 301
/module-3.html https://academy.alankritaminfotech.in/module-3.html 301
/module-4.html https://academy.alankritaminfotech.in/module-4.html 301
```
