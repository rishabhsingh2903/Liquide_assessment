# 🔧 Fix Environment Variable Issue

## 🚨 Problem

The URL `${import.meta.env.VITE_BASE_URL}/send-otp` is not getting updated because the environment variable is not set.

## ✅ Solution Steps

### 1. Create `.env` File

Create a file named `.env` in your project root (`Liquide_assessment/.env`):

```env
VITE_BASE_URL=https://your-api-domain.com
```

**OR for local development:**

```env
VITE_BASE_URL=http://localhost:8000
```

### 2. Restart Development Server

**IMPORTANT**: After creating the `.env` file, you MUST restart your dev server:

```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

### 3. Verify Environment Variable

The component now shows the current base URL at the bottom. You should see:

- If set: `Base URL: https://your-api-domain.com`
- If not set: `Base URL: Not set (using fallback)`

## 🔍 Debugging

### Check Console

Open browser console to see:

```
Using base URL: https://your-api-domain.com
```

### Check Network Tab

In browser DevTools → Network tab, you should see the request going to:

```
POST https://your-api-domain.com/send-otp
```

## ⚠️ Common Issues

1. **Variable not accessible**: Make sure it starts with `VITE_`
2. **Changes not reflected**: Restart dev server after changing `.env`
3. **Wrong file location**: `.env` must be in project root (same level as `package.json`)
4. **File name**: Must be exactly `.env` (not `.env.txt`)

## 📁 File Structure

```
Liquide_assessment/
├── .env                    ← Create this file
├── package.json
├── src/
│   └── components/
│       └── Login.jsx
└── ...
```

## 🚀 Test It

1. Create `.env` file with your API URL
2. Restart dev server: `npm run dev`
3. Enter a phone number and click "Send OTP"
4. Check console for the base URL being used
5. Check network tab for the actual request URL

## 💡 Fallback URL

If no environment variable is set, the app will use:

```
http://localhost:3000
```

This ensures the app doesn't crash when the environment variable is missing.
