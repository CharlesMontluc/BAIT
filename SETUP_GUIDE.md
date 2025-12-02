# InternMatch MVP - Setup Guide

This is your complete guide to deploying InternMatch to Vercel and getting it fully functional.

## Step 1: Create a Firebase Project

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Click "Create a project"
3. Name it "internmatch-mvp"
4. Skip Google Analytics
5. Wait for creation to complete

## Step 2: Enable Authentication

1. In Firebase Console, go to **Authentication** → **Get Started**
2. Select **Email/Password** provider
3. Enable it (toggle the switch)
4. Click **Save**

## Step 3: Create Firestore Database

1. Go to **Firestore Database** → **Create Database**
2. Choose **Start in test mode** (for development)
3. Select closest location to you
4. Click **Create**

## Step 4: Get Your Firebase Config

1. Go to **Project Settings** (gear icon)
2. Under "General" tab, scroll to "Your apps"
3. Click on the web app (or create one if needed)
4. Copy the config object that looks like:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

## Step 5: Update .env.local

Replace your `.env.local` with your actual Firebase credentials:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=YOUR_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=YOUR_PROJECT.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=YOUR_PROJECT.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID=YOUR_APP_ID
```

## Step 6: Test Locally

```bash
cd internmatch
npm install
npm run dev
```

Visit http://localhost:3000 and you should see the landing page.

### Quick Test Account
- Sign up with any email (e.g., test@example.com)
- Create as either student or recruiter
- Navigate to dashboard

## Step 7: Deploy to Vercel

### Option A: Using GitHub (Recommended)

1. Push to GitHub:
```bash
git add .
git commit -m "Initial InternMatch MVP commit"
git remote add origin https://github.com/YOUR_USERNAME/internmatch.git
git branch -M main
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Click "Add New..." → "Project"
4. Select your GitHub repository
5. Configure project:
   - Framework: "Next.js"
   - Root Directory: "./"
6. Add environment variables:
   - `NEXT_PUBLIC_FIREBASE_API_KEY`: Your value
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`: Your value
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`: Your value
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`: Your value
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`: Your value
   - `NEXT_PUBLIC_FIREBASE_APP_ID`: Your value
7. Click "Deploy"

### Option B: Direct Vercel Deploy

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New..." → "Project"
3. Click "Import Git Repository"
4. Paste this repo URL (or fork it first)
5. Follow authentication flow
6. Add environment variables (same as above)
7. Deploy!

## Step 8: Generate Demo Data

Once deployed or running locally:

1. Sign in as a recruiter:
   - Email: recruiter1@techcorp.com
   - Password: password
2. On the recruiter dashboard, click "Generate Demo Data"
3. Confirm when prompted
4. Wait a few seconds for data to populate

Now try:
- Switch to student view (create new account as student)
- Browse jobs, apply for internships
- View fit scores and applicants as recruiter

## Firestore Security Rules (Production)

When you're ready to go live, update your Firestore rules in Firebase Console:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own profile
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.token.email == resource.id;
    }
    
    // Anyone authenticated can read jobs
    // Only recruiters can create/edit their jobs
    match /jobs/{jobId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && 
        request.auth.token.email == resource.data.recruiterId;
    }
    
    // Applications - manage by recruiter/student
    match /applications/{appId} {
      allow read, write: if request.auth != null;
    }
    
    // Messages - manage by participants
    match /messages/{msgId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Troubleshooting

### "Firebase config is missing"
→ Check `.env.local` has all 6 NEXT_PUBLIC_FIREBASE_* variables

### "Authentication error"
→ Verify Email/Password is enabled in Firebase Authentication

### "No collections found"
→ First, sign up an account to create the users collection
→ Or use "Generate Demo Data" button

### "Applications can't be created"
→ Make sure Firestore is in Test Mode (for development)

### Deploy shows blank page
→ Check Vercel build logs
→ Verify all env variables are set in Vercel
→ Try rebuilding the deployment

## Next Steps

### Try These Features:
1. ✅ Sign up as student and recruiter (different browsers)
2. ✅ Generate demo data
3. ✅ Browse jobs as student, apply to some
4. ✅ View applicants as recruiter with fit scores
5. ✅ Change application status (pending → interview → offered)
6. ✅ Send messages back and forth
7. ✅ Edit/post new jobs as recruiter

### Customization Ideas:
- Change company names in demo data
- Adjust fit score weights in `src/lib/fitScore.ts`
- Customize styling in Tailwind config
- Add more job listings before generating demo
- Modify email signup flow

## Support

- Check README.md for detailed feature documentation
- See DEPLOYMENT_NOTES.md for production guidance
- Firebase docs: https://firebase.google.com/docs
- Next.js docs: https://nextjs.org/docs
- Vercel docs: https://vercel.com/docs

## Success!

Your InternMatch MVP is now live! 🎉

Share the Vercel URL with others and start matching students with opportunities!
