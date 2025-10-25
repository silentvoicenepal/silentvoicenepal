# How to Publish Silent Voice Nepal Website

## 🌐 Publishing Your Website Online

Your website is ready to go live! Here are the **best FREE options** to publish it:

---

## ⭐ RECOMMENDED OPTION 1: GitHub Pages (100% Free Forever)

**Best for:** Free hosting, custom domain support, professional setup

### Steps:

1. **Create a GitHub Account**
   - Go to https://github.com
   - Sign up for free (if you don't have an account)

2. **Create a New Repository**
   - Click the "+" icon → "New repository"
   - Name it: `silent-voice-nepal`
   - Make it **Public**
   - Click "Create repository"

3. **Upload Your Website Files**
   - Click "uploading an existing file"
   - Drag and drop ALL your website files:
     - index.html
     - post.html
     - category.html
     - 404.html
     - css/ folder
     - js/ folder
     - admin/ folder
   - Click "Commit changes"

4. **Enable GitHub Pages**
   - Go to repository "Settings"
   - Scroll to "Pages" section (left sidebar)
   - Under "Source": select "main" branch
   - Click "Save"
   - Wait 2-3 minutes

5. **Your Website is Live!**
   - URL will be: `https://yourusername.github.io/silent-voice-nepal`
   - Share this link anywhere!

### 🎯 Add Custom Domain (Optional):
- Buy a domain from Namecheap/GoDaddy (e.g., silentvoicenepal.com)
- In GitHub Pages settings, add your custom domain
- Update DNS settings as instructed

**Pros:**
- ✅ 100% Free forever
- ✅ Fast and reliable
- ✅ Custom domain support
- ✅ Easy updates (just upload new files)

**Cons:**
- ⚠️ Requires GitHub account
- ⚠️ No backend database (static only)

---

## OPTION 2: Netlify (Free + Easy Drag & Drop)

**Best for:** Quickest setup, no GitHub needed

### Steps:

1. **Go to Netlify**
   - Visit https://netlify.com
   - Click "Sign up" (free)

2. **Deploy Your Site**
   - Click "Add new site" → "Deploy manually"
   - Create a ZIP file of your website folder
   - Drag the ZIP file to Netlify
   - Wait 1 minute

3. **Your Site is Live!**
   - Netlify gives you a URL like: `https://random-name.netlify.app`
   - You can change the name in settings

4. **Custom Domain (Optional)**
   - Buy a domain
   - Add it in Netlify → "Domain settings"

**Pros:**
- ✅ Super easy (drag & drop)
- ✅ Free SSL certificate
- ✅ Custom domain support
- ✅ Automatic deployments

---

## OPTION 3: Vercel (Free + Fast)

**Best for:** Performance and speed

### Steps:

1. **Visit Vercel**
   - Go to https://vercel.com
   - Sign up for free

2. **Import Project**
   - Click "Add New" → "Project"
   - Upload your files or connect GitHub
   - Click "Deploy"

3. **Live in 30 Seconds!**
   - Get URL: `https://silent-voice-nepal.vercel.app`

**Pros:**
- ✅ Lightning fast
- ✅ Free SSL
- ✅ Great performance

---

## OPTION 4: Firebase Hosting (Google)

**Best for:** Future database integration

### Steps:

1. **Install Firebase CLI**
   - Open terminal/command prompt
   - Run: `npm install -g firebase-tools`

2. **Login to Firebase**
   - Run: `firebase login`
   - Sign in with Google account

3. **Initialize Project**
   - Navigate to your website folder
   - Run: `firebase init hosting`
   - Select "Use an existing project" or create new
   - Set public directory to `.` (current folder)
   - Say "No" to single-page app
   - Say "No" to automatic builds

4. **Deploy**
   - Run: `firebase deploy`
   - Your site is live at: `https://your-project.web.app`

**Pros:**
- ✅ Google infrastructure
- ✅ Easy to add database later
- ✅ Free tier generous

**Cons:**
- ⚠️ Requires some technical setup

---

## OPTION 5: InfinityFree (Traditional Hosting)

**Best for:** Traditional hosting with cPanel

### Steps:

1. **Sign Up**
   - Go to https://infinityfree.net
   - Create free account

2. **Create Website**
   - Add your domain or use free subdomain
   - Get FTP credentials

3. **Upload Files**
   - Download FileZilla (free FTP client)
   - Connect using your FTP credentials
   - Upload all website files to `htdocs` folder

4. **Website Live!**
   - Visit your domain

**Pros:**
- ✅ Traditional hosting
- ✅ cPanel access
- ✅ PHP/MySQL support

**Cons:**
- ⚠️ May have ads on free tier
- ⚠️ Slower than modern platforms

---

## 🎯 MY RECOMMENDATION FOR YOU:

### **Start with GitHub Pages** because:
1. ✅ Completely free forever
2. ✅ Professional and reliable
3. ✅ Easy to update (just upload new files)
4. ✅ Can add custom domain later
5. ✅ No ads or limitations
6. ✅ Perfect for your static news website

---

## 📱 After Publishing:

### 1. **Update Your Links**
Update the Facebook and Instagram links to point to your live site

### 2. **Add Google Analytics** (Optional)
- Get tracking code from analytics.google.com
- Add to your HTML files to track visitors

### 3. **Share Your Website**
- Post on Facebook: https://www.facebook.com/silentvoicenepal
- Post on Instagram: https://www.instagram.com/silentvoicenepal
- Share with friends and community!

### 4. **SEO Optimization**
- Submit to Google Search Console
- Create sitemap.xml
- Add meta descriptions

---

## 🚀 Quick Start (GitHub Pages - Detailed):

### Method 1: Using GitHub Web Interface (Easiest)

1. Go to https://github.com and sign in
2. Click "+" → "New repository"
3. Name: `silent-voice-nepal`
4. Check "Public"
5. Click "Create repository"
6. Click "uploading an existing file"
7. Select ALL files from your website folder
8. Click "Commit changes"
9. Go to Settings → Pages
10. Select "main" branch → Save
11. Wait 2 minutes - Your site is live!

### Method 2: Using Git (For Advanced Users)

```bash
cd "c:\Users\admin\Desktop\silent voice nepal"
git init
git add .
git commit -m "Initial commit - Silent Voice Nepal"
git branch -M main
git remote add origin https://github.com/yourusername/silent-voice-nepal.git
git push -u origin main
```

Then enable GitHub Pages in repository settings.

---

## 💡 Custom Domain Setup (After Publishing)

If you buy a domain (e.g., silentvoicenepal.com):

### For GitHub Pages:
1. Add a file named `CNAME` with your domain
2. Update DNS settings at your domain registrar:
   - Type: CNAME
   - Name: www
   - Value: yourusername.github.io

### For Netlify/Vercel:
- Add domain in platform settings
- Follow DNS instructions provided

---

## 📊 Recommended Domain Registrars:

1. **Namecheap** - https://namecheap.com (~$10/year)
2. **GoDaddy** - https://godaddy.com
3. **Google Domains** - https://domains.google

**.com.np domains:** Contact Mercantile Communications (Nepal)

---

## 🔄 How to Update Your Website After Publishing:

### GitHub Pages:
1. Make changes to your local files
2. Go to your GitHub repository
3. Upload the updated files
4. Changes appear in 1-2 minutes

### Netlify:
1. Make changes locally
2. Create new ZIP file
3. Drag to Netlify → "Deploys" section
4. Instant update!

---

## ⚡ Next Steps After Publishing:

1. ✅ Publish to GitHub Pages (or chosen platform)
2. ✅ Share on Facebook & Instagram
3. ✅ Add Google Analytics
4. ✅ Submit to Google Search Console
5. ✅ Start posting news regularly
6. ✅ Engage with your audience
7. ✅ Consider custom domain (optional)

---

## 🆘 Need Help?

**Contact:** silentvoice.np@gmail.com

**GitHub Help:** https://docs.github.com/en/pages
**Netlify Help:** https://docs.netlify.com
**Vercel Help:** https://vercel.com/docs

---

## 📌 Important Notes:

- ⚠️ Your website is currently **static** (no backend)
- ⚠️ Admin panel works locally but won't save data online
- ⚠️ To add real post management, you'll need a backend (Firebase, etc.)
- ⚠️ For now, add posts by editing the JavaScript files and re-uploading

---

**Good luck with your launch! 🚀**

**Silent Voice Nepal - Amplifying Youth Voices Across Nepal**

Created by: Dhanraj Sah
