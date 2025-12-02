# InternMatch MVP

A modern, real-time internship marketplace connecting students with recruiters. Built with Next.js 14, Firebase, and TypeScript.

## Features

✨ **For Students:**
- Create detailed profiles with skills and preferences
- Browse internship opportunities
- Submit applications with AI-powered fit scoring
- Track application status in real-time
- Messaging system for recruiter communication
- Responsive dashboard

✨ **For Recruiters:**
- Post and manage internship listings
- Review ranked applicants with fit scores
- View detailed student profiles
- Update application statuses (pending, interview, offered, rejected)
- Real-time applicant messaging
- Demo data generation for quick testing

## Tech Stack

- **Frontend:** Next.js 14 with App Router, React, TypeScript
- **Styling:** Tailwind CSS
- **Backend/Database:** Firebase (Firestore + Authentication)
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Firebase project (free tier works)

### 1. Clone and Install

```bash
cd internmatch
npm install
```

### 2. Firebase Setup

1. Create a Firebase project at [firebase.google.com](https://firebase.google.com)
2. Enable Authentication (Email/Password)
3. Create a Firestore database (Start in test mode for development)
4. Get your Firebase config from Project Settings

### 3. Environment Configuration

Update `.env.local` with your Firebase credentials:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Demo Accounts

Once you generate demo data:

**Student:**
- Email: alice@student.com
- Password: password

**Recruiter:**
- Email: recruiter1@techcorp.com
- Password: password

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page
│   ├── login/             # Login page
│   ├── signup/            # Sign up page
│   └── dashboard/         # Main dashboard
├── components/            # React components
│   ├── StudentDashboard.tsx
│   ├── RecruiterDashboard.tsx
│   ├── JobCard.tsx
│   ├── ApplicantsView.tsx
│   └── ...
├── contexts/              # React contexts
│   └── AuthContext.tsx    # Authentication context
├── lib/
│   ├── firebase.ts        # Firebase config
│   ├── firebaseOperations.ts  # Database operations
│   ├── fitScore.ts        # Fit score calculation
│   └── demoData.ts        # Demo data generation
└── types/                 # TypeScript types
    └── index.ts           # Shared types
```

## Key Features Breakdown

### Fit Score Algorithm

The fit score (0-100) is calculated based on:
- **Skills Match (40%):** Percentage of job requirements matching student skills
- **Location Match (30%):** Exact location match
- **Role Preference (30%):** Job title match with student's preferred roles

### Real-time Features

- Live profile updates using Firestore
- Real-time messaging with ordered message display
- Automatic application status updates
- Live applicant ranking by fit score

### Demo Data

Click "Generate Demo Data" on recruiter dashboard to instantly populate:
- 4 sample students
- 3 sample recruiters
- 6 sample internship listings
- 7 sample applications

## Deployment to Vercel

### 1. Push to GitHub

```bash
git remote add origin https://github.com/yourusername/internmatch.git
git push -u origin main
```

### 2. Deploy to Vercel

1. Visit [vercel.com](https://vercel.com)
2. Connect your GitHub account
3. Import the internmatch repository
4. Add environment variables from `.env.local`
5. Click Deploy

Your app will be live at `internmatch.vercel.app`

## Firestore Security Rules

For production, update your Firestore rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{document=**} {
      allow read, write: if request.auth.uid != null;
    }
    match /jobs/{document=**} {
      allow read: if request.auth.uid != null;
      allow write: if request.auth.uid != null && 
                      resource.data.recruiterId == request.auth.token.email;
    }
    match /applications/{document=**} {
      allow read, write: if request.auth.uid != null;
    }
    match /messages/{document=**} {
      allow read, write: if request.auth.uid != null;
    }
  }
}
```

## Development Tips

### Adding New Features

1. Update types in `src/types/index.ts`
2. Add Firestore operations in `src/lib/firebaseOperations.ts`
3. Create components in `src/components/`
4. Update dashboard views as needed

### Testing

- Use demo data to quickly test workflows
- Test with different user roles (student vs recruiter)
- Check real-time updates across multiple browser windows

## Future Enhancements

- Advanced ML-based fit scoring
- Video interview integration
- Application analytics dashboard
- Email notifications
- Social authentication (Google, LinkedIn)
- Internship reviews and ratings
- Calendar integration for interviews

## Troubleshooting

**Auth errors:** Check `.env.local` Firebase config
**Firestore errors:** Ensure test mode enabled or rules configured
**Deployment issues:** Check Vercel environment variables

## License

MIT

## Support

For issues and feature requests, please create a GitHub issue.

---

Built with ❤️ for connecting talent with opportunities
# Deployed
