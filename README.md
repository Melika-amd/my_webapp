# LearnFlow

LearnFlow is a mobile-first PWA for learning Python, software engineering, AWS deployment, and Agentic AI through short quizzes.

## Features

- Four learning paths: Python Foundations, Software Engineering, AWS & Deployment, and Agentic AI
- Topic-based quizzes with answer feedback and local XP progress
- 750-question Agentic AI question bank with 50 questions for each of 15 topics
- Installable PWA with offline support
- Daily lesson screen and opt-in web push notifications

## Run locally

```bash
npm install
npm run dev
```

Open the local address shown by Vite in your browser.

## Build

```bash
npm run build
```

## Deployment

The app is deployed through Vercel. Push notifications use Vercel serverless functions, Vercel Cron, Upstash Redis, and VAPID keys configured in Vercel production environment variables.
