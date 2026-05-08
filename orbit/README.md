# Jyotismita Khataniar - Consulting Website

Professional multi-page website built with Next.js for consulting and freelancing opportunities.

## Includes

- Dedicated pages: `Home`, `Services`, `About`, `Contact`
- Case-study style project blocks on the homepage
- Lead capture form with email forwarding via Resend API
- Vercel-ready setup for deployment

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` from `.env.example`:

```bash
cp .env.example .env.local
```

3. Run development server:

```bash
npm run dev
```

## Lead Form Email Forwarding

The contact form posts to `POST /api/contact`, which sends emails to:

- `CONTACT_TO_EMAIL` (default: `jyotismita.khataniar@gmail.com`)

Required environment variable:

- `RESEND_API_KEY`

Optional:

- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`

## Deploy on Vercel

1. Push this repo to GitHub.
2. Import the repo in [Vercel](https://vercel.com/new).
3. Set environment variables in Project Settings:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL`
   - `CONTACT_FROM_EMAIL`
4. Deploy.

Vercel will automatically detect this as a Next.js project.
