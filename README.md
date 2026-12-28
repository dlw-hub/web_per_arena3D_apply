# Altivo

A responsive personal and team Next.js website focused on AI model training, data annotation and evaluation, AI-powered applications, digital marketplace development, and personal interests.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. Next.js will select a different port if that port is already in use.

## Production build

```bash
npm run build
npm run start
```

## Contact inquiries

The contact form sends messages directly through the Next.js `/api/contact` endpoint using SMTP. The public contact address is configured through `NEXT_PUBLIC_CONTACT_EMAIL`, and the server sends to `CONTACT_TO_EMAIL` with the visitor's address as the reply-to address.

### Resend (works on Render's free plan)

Render's free plan blocks SMTP, so set `RESEND_API_KEY` there. Create the key at [resend.com](https://resend.com/). Until you verify a domain in Resend, `CONTACT_TO_EMAIL` must be the email address of your Resend account.

### SMTP (when no Resend key is set)

For Gmail, enable 2-Step Verification and create an app password at [Google App Passwords](https://myaccount.google.com/apppasswords). Set `CONTACT_SMTP_USER` to the sending Gmail address and paste the app password privately into `CONTACT_SMTP_PASSWORD` in `.env.local`. Keep these SMTP settings server-side. The default SMTP host, port, and secure settings are `smtp.gmail.com`, `465`, and `true`. Restart the dev server or configure the same variables on the production host and redeploy.

The form validates submitted fields, rejects obvious spam submissions, shows a sending status, and confirms success only after the SMTP server accepts the message.

## Website address

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` to the full public website URL when the site is deployed. This enables the canonical URL and the social sharing image in the page metadata.
