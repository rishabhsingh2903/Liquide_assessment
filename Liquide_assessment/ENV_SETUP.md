# Environment Variables Setup

This React application uses Vite, which has specific rules for environment variables.

## 🚨 Important Rules

1. **Only variables prefixed with `VITE_` are accessible in the browser**
2. **Environment variables are embedded at build time, not runtime**
3. **Never commit sensitive data like API keys to version control**

## 📁 File Structure

```
Liquide_assessment/
├── .env                    # Local environment variables (create this)
├── .env.example           # Example environment variables (this file)
├── .env.local             # Local overrides (optional)
├── .env.development       # Development-specific variables (optional)
├── .env.production        # Production-specific variables (optional)
└── src/
    └── config/
        └── env.js         # Environment configuration file
```

## 🔧 Setup Instructions

### 1. Create Your .env File

Copy `.env.example` to `.env` and fill in your actual values:

```bash
cp .env.example .env
```

### 2. Edit .env File

```env
# API Configuration
VITE_API_BASE_URL=https://your-api-domain.com
VITE_API_KEY=your_actual_api_key_here

# App Configuration
VITE_APP_NAME=Your App Name
VITE_APP_VERSION=1.0.0

# Feature Flags
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_DEBUG_MODE=true

# External Services
VITE_SENTRY_DSN=your_sentry_dsn_here
VITE_GOOGLE_ANALYTICS_ID=GA_MEASUREMENT_ID
```

### 3. Add .env to .gitignore

Make sure your `.env` file is in `.gitignore`:

```gitignore
# Environment variables
.env
.env.local
.env.*.local
```

## 💻 Usage in Code

### Import Configuration

```javascript
import { config, getEnvVar, isFeatureEnabled } from "../config/env";

// Use predefined config
const apiUrl = config.apiBaseUrl;
const appName = config.appName;

// Get specific environment variable
const customVar = getEnvVar("VITE_CUSTOM_VARIABLE", "default_value");

// Check feature flags
if (isFeatureEnabled("analytics")) {
  // Enable analytics
}
```

### Available Properties

```javascript
const config = {
  // API
  apiBaseUrl: "https://api.example.com",
  apiKey: "your_api_key",

  // App
  appName: "App Name",
  appVersion: "1.0.0",

  // Features
  enableAnalytics: true,
  enableDebugMode: false,

  // Environment
  isDevelopment: true,
  isProduction: false,
  mode: "development",
};
```

## 🔒 Security Best Practices

1. **Never expose sensitive data in client-side code**
2. **Use environment variables for configuration, not secrets**
3. **Validate environment variables on app startup**
4. **Use different .env files for different environments**

## 🌍 Environment-Specific Files

### Development

```bash
# .env.development
VITE_API_BASE_URL=http://localhost:3000
VITE_ENABLE_DEBUG_MODE=true
```

### Production

```bash
# .env.production
VITE_API_BASE_URL=https://api.production.com
VITE_ENABLE_DEBUG_MODE=false
```

## 🚀 Build Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## 📝 Example Usage in Components

```javascript
import { config } from "../config/env";

function MyComponent() {
  return (
    <div>
      <h1>{config.appName}</h1>
      <p>API: {config.apiBaseUrl}</p>
      {config.enableDebugMode && <p>Debug mode enabled</p>}
    </div>
  );
}
```

## ⚠️ Common Issues

1. **Variable not accessible**: Make sure it starts with `VITE_`
2. **Changes not reflected**: Restart your dev server after changing .env
3. **Build issues**: Check that all required variables are set
4. **Type errors**: Use proper fallback values in config

## 🔍 Debugging

Check the browser console in development mode to see your environment configuration:

```javascript
// This will log in development mode
console.log("Environment Configuration:", config);
```
