# Romariotts Studio setup

## Required services
- Vercel for hosting
- Formspree for the main contact form
- Appwrite for the custom premium support chat

## Environment variables
Use the following variables in Vercel:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_FORMSPREE_CONTACT_FORM_ID`
- `APPWRITE_ENDPOINT`
- `APPWRITE_PROJECT_ID`
- `APPWRITE_API_KEY`
- `APPWRITE_DATABASE_ID`
- `APPWRITE_CHAT_COLLECTION_ID`
- `STUDIO_INBOX_PASSWORD`

## Chat setup
Detailed instructions: `APPWRITE-CHAT-SETUP.md`

## Deploy
```bash
vercel --prod
```
