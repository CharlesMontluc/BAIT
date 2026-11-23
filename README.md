# InternMatch

An internship marketplace where students apply to offers and recruiters see applicants ranked by how well they fit the role.
School project (AIDAMS, CentraleSupélec × ESSEC, 2025).

Built with **Next.js** (App Router), **React**, **TypeScript**, **Tailwind CSS** and **Firebase** (Authentication + Firestore).

## Features

**Students**
- Sign up with a profile: skills, location, preferred roles, availability
- Browse open internships and apply in one click
- Follow each application's status (pending, interview, offered, rejected)
- Message recruiters from an inbox

**Recruiters**
- Post and manage internship offers
- See applicants **sorted by fit score**, with the breakdown for each
- Open a student's full profile and move them through the pipeline
- Generate demo students, companies and offers in one click to try the app

## How the fit score works

Each application gets a transparent score out of 100 ([`src/lib/fitScore.ts`](src/lib/fitScore.ts)):

| Part | Points | Rule |
| --- | --- | --- |
| Skills | 0–40 | share of the offer's requirements found in the student's skills |
| Location | 0 or 30 | student and offer in the same city |
| Role | 0 or 30 | offer title matches one of the student's preferred roles |

It is deliberately simple and explainable: a recruiter can see exactly why a candidate ranks where they do.

## Project structure

```
src/
  app/            pages: home, login, signup, dashboard
  components/     student and recruiter dashboards, job cards, applicants, inbox
  contexts/       authentication state
  lib/            Firebase setup, Firestore operations, fit score, demo data
  types/          shared TypeScript types
firestore.rules   security rules for production
```

## Run it locally

Requirements: Node.js 18+ and a Firebase project (the free tier is enough) with **Email/Password** authentication and a **Firestore** database enabled.

```bash
npm install
cp .env.example .env.local   # then paste your Firebase web config
npm run dev                  # http://localhost:3000
```

Sign up as a recruiter and click **Generate demo data** to fill the app with sample students, companies and offers.

## What I'd improve next

- Match skills with embeddings instead of keyword overlap, so "ML" and "machine learning" count as the same skill
- Tighten the Firestore rules so applications and messages are only readable by the student and recruiter involved
- Real-time updates on the inbox and application status
