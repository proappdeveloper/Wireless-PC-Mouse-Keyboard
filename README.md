# Wireless: PC Mouse & Keyboard - Official Landing Page

A modern, high-converting, responsive landing page by **RubelTech Studio** for distributing the **Wireless: PC Mouse & Keyboard** Windows Receiver and Android companion APK.

---

## 🚀 How to Deploy to Vercel (2 Quick Methods)

### Method 1: Deploy with Vercel CLI (Instant - 30 Seconds)

1. Open a terminal in this folder:
   ```bash
   cd "landing-page"
   ```

2. If you don't have the Vercel CLI installed yet, install it globally:
   ```bash
   npm install -g vercel
   ```

3. Deploy with one command:
   ```bash
   vercel
   ```
   - Follow the prompt (accept defaults with Enter).
   - Once tested, deploy to production:
   ```bash
   vercel --prod
   ```

---

### Method 2: Deploy with GitHub & Vercel Dashboard

1. Push this `landing-page` folder to your GitHub repository (or as its own repository).
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository.
4. If this is a subfolder, set the **Root Directory** to `landing-page`.
5. Click **"Deploy"**!
6. Vercel will give you a live production URL like `https://wireless-pc-control.vercel.app`!

---

## 🔗 Official Distribution Links

* **Google Play Store**: [Wireless: PC Mouse & Keyboard on Google Play](https://play.google.com/store/apps/details?id=com.rubeltech.wirelesspcmousekeyboard)
* **Windows Installer (Setup.exe)**: [Google Drive Mirror](https://drive.google.com/file/d/1VU9W9E11liFmNQdyeM5VrA0m0M3aU9BL/view?usp=sharing)
* **Windows Portable Edition (.zip)**: [Google Drive Mirror](https://drive.google.com/file/d/1RN5D_gBI1bRoCXSguCyeZiD-nM9us2ck/view?usp=sharing)

---

## 📁 Project Structure

```
landing-page/
├── index.html                 # Main landing page with hero, showcase, FAQ, downloads
├── privacy.html               # Official Privacy Policy (Google Play & GDPR/CCPA compliant)
├── terms.html                 # Terms & Conditions and software license agreement
├── vercel.json                # Vercel routing, clean URLs, MIME types & download headers
├── css/
│   └── style.css              # Dark neon glassmorphic responsive stylesheet
├── js/
│   └── main.js                # Interactive showcase tabs, mobile nav drawer, FAQ accordion
├── assets/
│   └── img/                   # High-res screenshots, mockups, and master app icon
└── downloads/
    ├── WirelessReceiverSetup.exe      # Windows Installer (54 MB)
    ├── WirelessReceiver-Portable.zip  # Windows Portable Edition (144 MB)
    ├── app-release.apk                # Production Signed Release APK (5.8 MB)
    └── app-debug.apk                  # Debug APK
```

---

## 🌟 Key Features

* **100/100 Performance & SEO**: Pure HTML5/CSS3/Vanilla JS with zero heavy dependencies or framework overhead.
* **Instant Direct Downloads**: Automatic attachment download headers configured in `vercel.json` for `.exe`, `.zip`, and `.apk`.
* **Fully Responsive**: Flawless display across mobile phones, tablets, and high-DPI desktop screens.
* **Interactive Showcase**: Live tab switcher allowing visitors to preview Trackpad, 3D Air Mouse, Presentation Clicker, Keyboard, and Windows Receiver.
