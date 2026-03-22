# 🚀 UZHAVAN AI — Complete Setup Guide

This guide will walk you through setting up the Uzhavan AI system from scratch.

---

## ⚙️ System Requirements

### Minimum Requirements
- **Operating System**: Windows 10/11, macOS 10.15+, or Linux (Ubuntu 20.04+)
- **Node.js**: Version 16.0.0 or higher
- **RAM**: 2GB minimum (4GB recommended)
- **Storage**: 500MB free space
- **Internet**: Required for API calls

### Recommended Setup
- **Node.js**: Version 18.x LTS
- **RAM**: 8GB
- **Storage**: 1GB free space
- **Internet**: Broadband connection

---

## 📥 Step 1: Install Node.js

### Windows
1. Download from: https://nodejs.org/
2. Run installer
3. Follow installation wizard
4. Verify installation:
```cmd
node --version
npm --version
```

### macOS
```bash
# Using Homebrew
brew install node

# Verify
node --version
npm --version
```

### Linux (Ubuntu/Debian)
```bash
# Install Node.js 18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify
node --version
npm --version
```

---

## 📦 Step 2: Get the Code

### Option A: Clone from GitHub
```bash
git clone https://github.com/yourusername/uzhavan-ai.git
cd uzhavan-ai
```

### Option B: Download ZIP
1. Download ZIP from GitHub
2. Extract to desired location
3. Open terminal in extracted folder

---

## 🔧 Step 3: Install Dependencies

```bash
npm install
```

This will install:
- express
- axios
- cors
- dotenv
- helmet
- express-rate-limit
- morgan

---

## 🔑 Step 4: Get API Keys

### Gemini API Key (REQUIRED)

**Free Tier**: 60 requests per minute

1. Visit: https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key (starts with `AIza...`)

**Keep this key secure! Never commit it to version control.**

### OpenWeatherMap API Key (Optional)

**Free Tier**: 60 calls per minute, 1M calls per month

1. Visit: https://openweathermap.org/api
2. Sign up for free account
3. Verify email
4. Go to: https://home.openweathermap.org/api_keys
5. Copy "Key" value

**Note**: If you skip this, the system will use mock weather data.

---

## ⚙️ Step 5: Configure Environment

### Create .env File

```bash
# Copy example file
cp .env.example .env

# Or on Windows
copy .env.example .env
```

### Edit .env File

Open `.env` in text editor and add your keys:

```env
# Required
GEMINI_API_KEY=AIza...your_actual_key_here

# Optional (uses mock data if not provided)
WEATHER_API_KEY=your_openweather_key_here

# Server settings (can leave as default)
PORT=3000
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
```

**Important**: Replace `your_actual_key_here` with your real API keys!

---

## 🚀 Step 6: Start the Server

### Development Mode (Auto-reload on changes)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

You should see:
```
═══════════════════════════════════════════════════════════════════
🌾 UZHAVAN AI — Regional Agricultural Intelligence Platform
═══════════════════════════════════════════════════════════════════
✓ Server running on port 3000
✓ Environment: development
✓ Gemini API: Configured
✓ Weather API: Configured
✓ API Endpoint: http://localhost:3000/api
✓ Health Check: http://localhost:3000/api/health
═══════════════════════════════════════════════════════════════════
```

---

## 🌐 Step 7: Access the Application

Open your browser and visit:

**Live Chat Interface:**
```
http://localhost:3000
```

**System Health Check:**
```
http://localhost:3000/api/health
```

---

## ✅ Step 8: Verify System

### Quick Test

Run the test script:
```bash
node test.js
```

Expected output:
```
🌾 UZHAVAN AI — System Test

1️⃣ Testing Health Check...
✓ Health check passed

2️⃣ Testing Query Endpoint...
✓ Query processed successfully

3️⃣ Testing Statistics Endpoint...
✓ Statistics retrieved

📊 Test Results:
  Passed: 3/3
  Failed: 0/3

✓ All tests passed! System is working correctly.
```

### Manual Test

1. Open http://localhost:3000
2. Type in Tamil: `என் நெல் கதிர் கருகுது என்ன செய்வது?`
3. Click send
4. Wait 2-3 seconds
5. You should see detailed AI response with:
   - Disease identification
   - Probability analysis
   - Treatment recommendations
   - Financial impact
   - Metadata cards

---

## 🐛 Troubleshooting

### Problem: "Cannot find module"
**Solution:**
```bash
npm install
```

### Problem: "Port 3000 already in use"
**Solution:**
```bash
# Change port in .env
PORT=3001
```

### Problem: "Gemini API error"
**Solution:**
1. Check if API key is correct in `.env`
2. Ensure no extra spaces in key
3. Verify key is active at https://makersuite.google.com/app/apikey

### Problem: "Backend Offline" message
**Solution:**
1. Make sure server is running (`npm start`)
2. Check console for error messages
3. Verify port is not blocked by firewall

### Problem: Weather data not working
**Solution:**
- System will use mock data if Weather API key is not provided
- This is normal and won't affect core functionality

### Problem: Slow responses
**Solution:**
- First query may be slow (model initialization)
- Subsequent queries should be faster
- Check internet connection
- Free tier APIs have rate limits

---

## 🔒 Security Checklist

✅ API keys are in `.env` file  
✅ `.env` is in `.gitignore`  
✅ Never commit `.env` to Git  
✅ Use HTTPS in production  
✅ Enable rate limiting  
✅ Keep dependencies updated  

---

## 📱 Production Deployment

### Environment Variables

Set these on your hosting platform:
```
GEMINI_API_KEY=your_key
WEATHER_API_KEY=your_key
PORT=3000
NODE_ENV=production
ALLOWED_ORIGINS=https://yourdomain.com
```

### Recommended Platforms

**Free Tier:**
- Render.com
- Railway.app
- Fly.io
- Heroku (limited free tier)

**Paid Options:**
- DigitalOcean App Platform
- AWS Elastic Beanstalk
- Google Cloud Run
- Azure App Service

---

## 🔄 Updating the System

```bash
# Pull latest changes
git pull origin main

# Install any new dependencies
npm install

# Restart server
npm start
```

---

## 📊 Performance Optimization

### Production Settings

In `.env`:
```env
NODE_ENV=production
```

### Memory Management

For large-scale deployment:
```bash
# Increase Node.js memory
node --max-old-space-size=4096 server.js
```

### Caching

Consider adding Redis for:
- Weather data caching
- Farmer profile caching
- Response caching

---

## 🆘 Getting Help

### Issues?
- Check error logs in console
- Review README.md
- Check GitHub Issues
- Read API documentation

### Success Indicators

✓ Server starts without errors  
✓ Health check returns "healthy"  
✓ Frontend loads properly  
✓ Queries return Tamil responses  
✓ Test script passes all tests  

---

## 🎉 You're Ready!

Your Uzhavan AI system is now running!

**Next Steps:**
1. Try different queries in Tamil
2. Explore the metadata responses
3. Check the financial calculations
4. Review disease probabilities
5. Customize for your needs

---

## 📞 Support Resources

- **GitHub**: Create an issue
- **Documentation**: README.md
- **API Docs**: In-code comments
- **Community**: (Add your forum/Discord)

---

<div align="center">

### 🌾 Happy Farming with AI Intelligence!

Built with ❤️ for Tamil Nadu's Agricultural Future

</div>