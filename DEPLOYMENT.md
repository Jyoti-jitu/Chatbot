# 🚀 Deployment Instructions

## Quick Steps to Connect Your Frontend and Backend

### 1️⃣ Backend Deployment (https://chatbot-hd3f.vercel.app/)

**Push your updated backend code** with the new CORS configuration:

```bash
cd backend
git add .
git commit -m "Configure CORS for frontend deployment"
git push
```

**Verify environment variable in Vercel:**
- Dashboard → Project Settings → Environment Variables
- Ensure `GEMINI_API_KEY` is set

### 2️⃣ Frontend Deployment (chatbot-flame-ten-11.vercel.app)

**IMPORTANT**: Add environment variable in Vercel dashboard BEFORE deploying:

1. Go to: **Vercel Dashboard → Your Frontend Project → Settings → Environment Variables**
2. Add new variable:
   - **Name**: `VITE_API_URL`
   - **Value**: `https://chatbot-hd3f.vercel.app`
   - **Environment**: Production (or All)
3. Click **Save**

**Then push your updated frontend code:**

```bash
cd client
git add .
git commit -m "Connect to backend API via environment variable"
git push
```

### 3️⃣ Testing

After both deployments complete:

1. Visit: `https://chatbot-flame-ten-11.vercel.app`
2. Type a question in the chat
3. You should see a response from Gemini AI! ✅

## 🔍 Troubleshooting

### CORS Error?
- Verify backend CORS includes: `https://chatbot-flame-ten-11.vercel.app`
- Check Vercel deployment logs for errors

### "Failed to fetch" Error?
- Ensure `VITE_API_URL` is set in Vercel frontend environment variables
- Verify backend is deployed and running
- Check: `https://chatbot-hd3f.vercel.app/health` returns `{"status":"ok"}`

### No Response from AI?
- Verify `GEMINI_API_KEY` is set in backend Vercel environment variables
- Check backend logs in Vercel dashboard

## 📝 Local Development

To test locally (both work together):

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

Visit: `http://localhost:5173`
