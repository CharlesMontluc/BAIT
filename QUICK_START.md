# InternMatch MVP - Quick Start (5 Minutes)

## The Fastest Way to Get Running

### Step 1: Get Firebase Credentials (2 min)
1. Go to https://console.firebase.google.com
2. Create new project named "internmatch-mvp"
3. Go to **Authentication** → Enable **Email/Password**
4. Go to **Firestore Database** → Create in **Test Mode**
5. Project Settings → Web App → Copy your config

### Step 2: Update .env.local (1 min)
```bash
# Replace these values from Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=YOUR_VALUE
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=YOUR_PROJECT.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=YOUR_PROJECT.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID=YOUR_APP_ID
```

### Step 3: Run Locally (1 min)
```bash
npm run dev
# Open http://localhost:3000
```

### Step 4: Test It (1 min)
- ✅ Sign up as recruiter
- ✅ Click "Generate Demo Data"
- ✅ View populated jobs and applications
- ✅ Sign up as student in different browser
- ✅ Browse jobs and apply

## Deploy to Vercel (3 minutes)

### Option 1: GitHub + Vercel (Recommended)
```bash
git add .
git commit -m "InternMatch MVP"
git remote add origin https://github.com/YOUR_USERNAME/internmatch.git
git push -u origin main
```

Then on https://vercel.com:
1. Connect GitHub
2. Import repo
3. Add 6 Firebase env variables
4. Deploy!

### Option 2: Direct Vercel Upload
1. Go to https://vercel.com
2. Import this GitHub repo
3. Add environment variables
4. Deploy

## Done! 🎉

Your live URL will be: `yourproject.vercel.app`

### Default Demo Accounts:
- **Recruiter:** recruiter1@techcorp.com / password
- **Student:** alice@student.com / password

### What to Try:
✅ Post jobs as recruiter
✅ Browse & apply as student  
✅ See fit scores on applicants
✅ Chat with students
✅ Change application status

## Troubleshooting

| Issue | Fix |
|-------|-----|
| "No Firebase config" | Check `.env.local` has all 6 vars |
| "Auth error" | Enable Email/Password in Firebase |
| "No data showing" | Click "Generate Demo Data" button |
| "Blank page after deploy" | Check Vercel env variables |

## Learn More
- Full docs: `README.md`
- Setup guide: `SETUP_GUIDE.md`
- Project details: `PROJECT_SUMMARY.md`

## Questions?
Check the docs in README.md or PROJECT_SUMMARY.md for detailed info.

Happy matching! 🚀
