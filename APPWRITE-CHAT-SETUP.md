# Appwrite setup for the custom premium chat

This project uses:
- **Formspree** for the main contact form
- **Appwrite** for the custom support chat and studio inbox
- **/studio/inbox** as the private page where you answer clients

## 1) Create an Appwrite project

Create a new project in Appwrite Cloud.

You will need:
- **Project ID**
- **API Endpoint** in the form `https://<REGION>.cloud.appwrite.io/v1`

## 2) Create a server API key

In Appwrite Console go to:

**Overview → Integration → API keys**

Create a new API key with these scopes:
- `databases.read`
- `databases.write`

> Keep the API key secret and store it only in Vercel environment variables.

## 3) Create the database and collection

Create a database, for example:
- Database ID: `studioChat`

Create one collection inside it, for example:
- Collection ID: `supportSessions`

### Collection attributes

Create these attributes in the collection:

- `sessionId` → **string**, size **64**, required
- `visitorName` → **string**, size **255**, optional
- `visitorTelegram` → **string**, size **255**, optional
- `visitorPhone` → **string**, size **255**, optional
- `visitorEmail` → **string**, size **255**, optional
- `messagesJson` → **string**, size **50000**, required
- `unreadForStudio` → **integer**, required, default **0**
- `unreadForVisitor` → **integer**, required, default **0**
- `lastMessagePreview` → **string**, size **255**, optional
- `status` → **string**, size **32**, optional, default **new**

### Permissions

You can leave the collection private. The site works through server routes with an API key, so the browser does not access Appwrite directly.

## 4) Add environment variables in Vercel

Add these variables to your Vercel project:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_FORMSPREE_CONTACT_FORM_ID`
- `APPWRITE_ENDPOINT`
- `APPWRITE_PROJECT_ID`
- `APPWRITE_API_KEY`
- `APPWRITE_DATABASE_ID`
- `APPWRITE_CHAT_COLLECTION_ID`
- `STUDIO_INBOX_PASSWORD`

Example values:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_FORMSPREE_CONTACT_FORM_ID=xpqobged
APPWRITE_ENDPOINT=https://eu-west-1.cloud.appwrite.io/v1
APPWRITE_PROJECT_ID=...
APPWRITE_API_KEY=...
APPWRITE_DATABASE_ID=studioChat
APPWRITE_CHAT_COLLECTION_ID=supportSessions
STUDIO_INBOX_PASSWORD=your_private_password
```

## 5) Deploy again

After changing Vercel env variables, run a new production deploy:

```bash
vercel --prod
```

## 6) How the chat works

- Client writes in the floating premium chat on the site
- The message is saved in Appwrite
- You open `/studio/inbox`
- You log in with `STUDIO_INBOX_PASSWORD`
- You answer from your inbox
- The answer appears back in the same chat on the client side

## Notes

- The main contact form still goes directly to Formspree
- The support chat is now fully custom and stored in Appwrite
- Appwrite free projects are paused after 1 week of inactivity on the free plan
