# EcoBITE Deployment Guide

Complete guide for deploying the EcoBITE backend service to Render and setting up the full stack for production.

---

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Render Deployment](#render-deployment)
3. [MongoDB Atlas Setup](#mongodb-atlas-setup)
4. [Frontend Configuration](#frontend-configuration)
5. [Verification](#verification)
6. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before deploying, ensure you have:
- ✅ GitHub account with repository
- ✅ Render account (free at https://render.com)
- ✅ MongoDB Atlas account (free at https://www.mongodb.com/cloud/atlas)
- ✅ Backend code ready (Node.js + Express)
- ✅ `.env` file configured locally
- ✅ All code committed to GitHub

---

## Render Deployment

### Step 1: Connect GitHub to Render

1. Go to https://render.com
2. Click "Sign up" or "Log in"
3. Choose "Deploy from GitHub"
4. Authorize Render to access your GitHub account
5. Select the repository to deploy

### Step 2: Create New Web Service

1. Click "New +" → "Web Service"
2. Select your GitHub repository
3. Fill in the configuration:

```
Name: ecobite-backend
Region: Singapore (or closest to you)
Branch: main
Root Directory: backend
Environment: Node
Build Command: npm install
Start Command: npm start
```

### Step 3: Configure Environment Variables

1. In Render dashboard, go to "Environment"
2. Add the following variables:

```
PORT=5000
MONGODB_URL=mongodb+srv://ecobite:password@cluster.mongodb.net/ecobite?retryWrites=true&w=majority
JWT_SECRET=your_very_secure_random_secret_key_here_min_32_chars
NODE_ENV=production
```

**Important**: Generate a strong JWT_SECRET
```bash
# Generate secure random string
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Step 4: Deploy

1. Click "Create Web Service"
2. Render will automatically:
   - Build the project (install dependencies)
   - Start the server
   - Assign a URL (e.g., `https://ecobite-backend.onrender.com`)

3. Wait for deployment to complete (~2 minutes)
4. Check deployment logs for any errors
5. Visit the URL to verify it's running

### Step 5: Verify Deployment

Test the API health endpoint:
```bash
curl https://ecobite-backend.onrender.com/api/health
```

Expected response:
```json
{
  "status": "API is running",
  "timestamp": "2026-05-11T10:30:00.000Z"
}
```

---

## MongoDB Atlas Setup

### Step 1: Create MongoDB Cluster

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign in or create account
3. Click "Create a Deployment"
4. Select "Free" tier (M0)
5. Choose region (preferably close to Render region)
6. Create cluster (takes ~2 minutes)

### Step 2: Create Database User

1. Go to "Database Access"
2. Click "Add New Database User"
3. Set credentials:
   - Username: `ecobite`
   - Password: Use strong password (save it!)
   - Authentication Method: "Password (SCRAM)"
4. Click "Add User"

### Step 3: Whitelist IP Addresses

1. Go to "Network Access"
2. Click "Add IP Address"
3. Options:
   - **For Render**: Click "Allow from anywhere" (0.0.0.0/0)
   - **For local development**: Add your IP address
4. Confirm

**Note**: "Allow from anywhere" is acceptable for this project but less secure for production

### Step 4: Get Connection String

1. Go to "Clusters"
2. Click "Connect"
3. Select "Connect your application"
4. Copy the connection string:
```
mongodb+srv://ecobite:<password>@cluster.mongodb.net/ecobite?retryWrites=true&w=majority
```

5. Replace `<password>` with actual password
6. Use this as `MONGODB_URL` in Render environment variables

### Step 5: Verify Connection

From backend, test connection:
```bash
node -e "
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGODB_URL)
  .then(() => console.log('Connected!'))
  .catch(e => console.log('Error:', e.message));
"
```

---

## Frontend Configuration

### Step 1: Update API URL

Edit `script.js` in frontend directory:

**Before:**
```javascript
const API_URL = 'http://localhost:5000/api';
```

**After:**
```javascript
const API_URL = 'https://ecobite-backend.onrender.com/api';
```

### Step 2: Push to GitHub

```bash
git add script.js
git commit -m "[CONFIG] Update API URL for production"
git push origin main
```

### Step 3: Deploy Frontend

**Option A: Using GitHub Pages**
1. Go to GitHub repository settings
2. Go to "Pages"
3. Set source to "main branch" or "main branch /root"
4. Save and wait for deployment

**Option B: Using Netlify**
1. Go to https://netlify.com
2. Connect GitHub
3. Select repository
4. Deploy

**Option C: Using Render Static Site**
1. In Render dashboard, click "New +" → "Static Site"
2. Connect GitHub repository
3. Build command: (leave empty for static files)
4. Publish directory: `.` (root)
5. Deploy

---

## Post-Deployment Verification

### Test API Endpoints

Use Postman or curl to test:

```bash
# Health check
curl https://ecobite-backend.onrender.com/api/health

# Register user
curl -X POST https://ecobite-backend.onrender.com/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'

# Get all products
curl https://ecobite-backend.onrender.com/api/products
```

### Test Full User Flow

1. Open frontend URL in browser
2. Register new account
3. Login
4. Browse products
5. Add to cart
6. Checkout and place order
7. Verify order appears in database

### Monitor Logs

In Render dashboard:
1. Select "Web Service"
2. Go to "Logs" tab
3. Monitor for errors
4. Check for API requests

---

## Troubleshooting

### Issue: Deployment Failed

**Solution:**
1. Check build logs in Render
2. Verify dependencies in package.json
3. Ensure `.env` variables are set
4. Check for build errors

```bash
# Test locally first
cd backend
npm install
npm run dev
```

### Issue: MongoDB Connection Error

**Error**: `MongooseError: Cannot connect to MongoDB`

**Solution:**
1. Verify MONGODB_URL in Render environment
2. Check username and password in connection string
3. Verify IP whitelist in MongoDB Atlas
4. Test connection string locally:
```bash
node -e "const m = require('mongoose');
m.connect(process.env.MONGODB_URL)
  .then(() => console.log('OK'))
  .catch(e => console.log('ERROR:', e.message))"
```

### Issue: CORS Error

**Error**: `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
Verify CORS is enabled in `server.js`:
```javascript
const cors = require('cors');
app.use(cors());
```

### Issue: 502 Bad Gateway

**Error**: Service returning 502 error

**Solution:**
1. Check if application crashed
2. Review logs for exceptions
3. Verify PORT=5000 is set
4. Restart service in Render dashboard

### Issue: Slow Response Times

**Causes**: 
- MongoDB Atlas on free tier can be slow
- Network latency
- Unoptimized queries

**Solution:**
1. Upgrade to paid MongoDB tier
2. Add database indexes
3. Optimize queries
4. Use caching if needed

---

## Monitoring & Maintenance

### Set Up Monitoring

1. In Render dashboard, enable email alerts
2. Set alerts for:
   - Service failures
   - Memory usage > 80%
   - CPU usage > 80%

### Regular Checks

**Weekly:**
- [ ] Check service status
- [ ] Review error logs
- [ ] Verify database size

**Monthly:**
- [ ] Review performance metrics
- [ ] Check for unused resources
- [ ] Update dependencies

### Backup Database

1. In MongoDB Atlas, enable automated backups
2. Set retention policy
3. Test restore procedures

---

## Production Best Practices

### Security

- [ ] Change JWT_SECRET to unique value
- [ ] Update MongoDB password
- [ ] Use strong passwords
- [ ] Enable database backups
- [ ] Whitelist only necessary IPs
- [ ] Keep dependencies updated

### Performance

- [ ] Monitor database indexes
- [ ] Optimize queries
- [ ] Enable gzip compression
- [ ] Use CDN for static files
- [ ] Monitor response times

### Reliability

- [ ] Set up automated backups
- [ ] Test disaster recovery
- [ ] Monitor uptime
- [ ] Set up alerts
- [ ] Document procedures

---

## Useful Links

- **Render Documentation**: https://render.com/docs
- **MongoDB Atlas**: https://cloud.mongodb.com
- **GitHub**: https://github.com
- **Express.js**: https://expressjs.com
- **Mongoose**: https://mongoosejs.com

---

## Deployment Checklist

Before going live:
- [ ] Code committed to GitHub
- [ ] Environment variables configured
- [ ] MongoDB cluster created
- [ ] Database user created
- [ ] IP whitelist configured
- [ ] Render service created
- [ ] Build successful
- [ ] Health check endpoint working
- [ ] API endpoints tested
- [ ] Frontend API URL updated
- [ ] Frontend deployed
- [ ] Full user flow tested
- [ ] Monitoring set up
- [ ] Documentation updated
- [ ] Team notified

---

## Support & Help

For issues:
1. Check Render logs
2. Check MongoDB logs
3. Test endpoints locally
4. Verify environment variables
5. Check network connectivity

---

**Last Updated**: May 2026
**Status**: ✅ Ready for Production Deployment
