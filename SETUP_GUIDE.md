# Quick Setup Guide for LearnBite

## Step 1: Get Clerk Credentials

1. Go to https://dashboard.clerk.com
2. Sign up or log in
3. Create a new application
4. Copy your "Publishable Key"
5. In Developer settings, find your "Secret Key"

## Step 2: Configure Environment Variables

In the v0 sidebar:
1. Click **Vars**
2. Add the following variables:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` = your_publishable_key
   - `CLERK_SECRET_KEY` = your_secret_key

## Step 3: Test Locally

\`\`\`bash
npm run dev
\`\`\`

Visit http://localhost:3000 and sign up with any email.

## Step 4: Deploy to Vercel

1. Click **Publish** in the top right
2. Connect your GitHub account
3. Create a new Vercel project
4. Add the same environment variables
5. Deploy!

## Step 5: Next Features to Add

After deployment, consider adding:
- **Database**: Supabase for storing user data, reels, and progress
- **Video Storage**: Vercel Blob for video uploads
- **Real Notifications**: Streak reminders, new content alerts
- **Social Features**: Comments, shares, follower system
- **Premium Features**: Advanced analytics, custom themes

## Troubleshooting

**Issue**: "Unauthorized" errors on dashboard
- Solution: Make sure Clerk environment variables are set in Vercel

**Issue**: Video player not showing
- Solution: Check that `/public` folder has the image files

**Issue**: Upload form not working
- Solution: Ensure `/api/reels` route is accessible

For more help, visit the [Clerk documentation](https://clerk.com/docs)
