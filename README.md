<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1T6F0We_w4qOIhNYokUK4TiEZpTXkQxLB

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. In [.env.local](.env.local): set `GEMINI_API_KEY` and `VITE_GEMINI_API_KEY` for “Ask Abuela”; set `VITE_FORMSPREE_FORM_ID` for the catering form to send emails (see below).
3. Run the app:
   `npm run dev`

### Catering form email (Formspree)

To have the catering form send submissions to **info@synkromarketing.com** (or any email):

1. Go to [formspree.io](https://formspree.io) and create a free account.
2. Create a new form and set the **notification email** to `info@synkromarketing.com` (or your test address).
3. Copy the form ID from the form’s endpoint (e.g. `https://formspree.io/f/xyzabc` → ID is `xyzabc`).
4. In `.env.local`, add: `VITE_FORMSPREE_FORM_ID=xyzabc` (use your actual ID).
5. Restart the dev server. Submissions will be sent to Formspree and forwarded to that email.

## Deploy (Vercel / Netlify)

- Build: `npm run build` — output: `dist/`
- **Vercel:** SPA rewrites are in `vercel.json`. Set **GEMINI_API_KEY** in Project Settings → Environment Variables if you use the “Ask Abuela” catering feature.
- **Netlify:** Use `netlify.toml` (build command and publish dir are set). Set **GEMINI_API_KEY** in Site settings → Environment variables if needed.
