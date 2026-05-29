# Deploy + domain quick guide

## 1) Prepare env
Create `.env.local` from `.env.example`.
At minimum set:
- `NEXT_PUBLIC_SITE_URL`
- `STUDIO_INBOX_PASSWORD`

For persistent chat inbox in production, also set Appwrite vars:
- `APPWRITE_ENDPOINT`
- `APPWRITE_PROJECT_ID`
- `APPWRITE_API_KEY`
- `APPWRITE_DATABASE_ID`
- `APPWRITE_CHAT_COLLECTION_ID`

## 2) Deploy to Vercel
```bash
npm install
npm run dev
# then deploy
npx vercel --prod
```

## 3) Connect domain
In Vercel:
- Project Settings -> Domains
- Add your domain
- copy DNS records shown by Vercel

At your domain registrar:
- add the required `A` / `CNAME` records from Vercel
- wait for DNS propagation

## 4) Finalize
- set `NEXT_PUBLIC_SITE_URL=https://your-domain.com`
- redeploy once
- check:
  - `/`
  - `/contact`
  - `/api/support-health`
  - chat widget
  - `/studio/inbox`
