# QuizCraft AI Waitlist

Working waitlist landing page for an EdTech product that helps teachers generate quizzes from classroom texts.

## Stack

- Next.js App Router and TypeScript for the landing page and server API route.
- Tailwind CSS and shadcn/ui for the interface.
- Airtable as the no-code database for waitlist emails.
- Zod for email validation.

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Fill `.env.local` with the Airtable Personal Access Token and base ID:

```bash
AIRTABLE_API_KEY=pat...
AIRTABLE_BASE_ID=app...
AIRTABLE_TABLE_NAME=Waitlist
```

The Airtable table should include these fields:

- `email`
- `created_at`
- `source`
- `user_agent`
- `status`

## Deploy

Deploy to Vercel and add the same environment variables in Project Settings -> Environment Variables.
