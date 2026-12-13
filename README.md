# Butter Technical Assessment

**Live site:** https://butter-assessment.onrender.com

## Install

Requires Node.js 20.11+.

```bash
git clone https://github.com/KevinOBautista/butter-assessment
cd butter-assessment
npm run install:all
cp server/.env.example server/.env
```

Fill in `server/.env`:

```
BREVO_API_KEY=brevo-api-key
EMAIL_FROM=brevo-verified-email@example.com
```

## Run

Development (two terminals):

```bash
cd server && npm run dev   # http://localhost:3000
cd client && npm run dev   # http://localhost:5173
```

## API

**Search states**

```bash
curl "https://butter-assessment.onrender.com/api/states?q=co"
```

**Send an email**

```bash
curl -X POST https://butter-assessment.onrender.com/emails \
  -H "Content-Type: application/json" \
  -d '{"to":"you@example.com","subject":"hi","body":"Hello World! The US state selected is: Colorado"}'
```
