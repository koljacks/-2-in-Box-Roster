# Quick Start Guide - 2-in-Box Roster System

## 🌐 **Web Version** - 2 Minutes Setup

### Step 1: Download & Open
```bash
git clone https://github.com/koljacks/-2-in-Box-Roster.git
cd -2-in-Box-Roster
open index.html  # or double-click the file
```

### Step 2: Explore Sample Data
- 📊 **Dashboard**: See 5 sample teams and 5 QA personnel
- 👥 **Teams Tab**: Customer Service, Technical Support, Sales, etc.
- 👤 **QA Tab**: Junior to Manager level QA staff
- 🔗 **Assignments**: Create QA-to-team assignments

### Step 3: Start Managing
1. Click **"Add Team"** to create your first team
2. Click **"Add QA"** to add your QA personnel  
3. Go to **"Assignments"** → **"Create Assignment"**
4. Monitor coverage in the **Dashboard**

**You're ready to go!** 🎉

---

## ☁️ **Google Apps Script Version** - 10 Minutes Setup

### Step 1: Get the Files
```bash
git clone https://github.com/koljacks/-2-in-Box-Roster.git
cd -2-in-Box-Roster
```

### Step 2: Create Apps Script Project
1. Go to [script.google.com](https://script.google.com)
2. Click **"New Project"**
3. Replace `Code.gs` content with `server/Code.gs`
4. Add new script file `SheetsSetup.gs` with content from `server/SheetsSetup.gs`

### Step 3: Add HTML Files
1. Click **"+"** → **"HTML file"**
2. Create `Index` with content from `client/Index.html`
3. Create `Styles` with content from `client/Styles.html`  
4. Create `ClientScript` with content from `client/ClientScript.html`

### Step 4: Deploy Web App
1. Click **"Deploy"** → **"New deployment"**
2. Type: **"Web app"**
3. Execute as: **"Me"**
4. Access: **"Anyone"** (or restrict as needed)
5. Click **"Deploy"**

### Step 5: Grant Permissions & Test
1. Click web app URL
2. Grant required permissions
3. System auto-creates Google Spreadsheet
4. Start managing your roster!

**Enterprise-grade collaboration ready!** 🚀

---

## 🎯 **Which Version Should I Choose?**

| **Scenario** | **Recommended Version** |
|--------------|------------------------|
| Personal use / Small team | 🌐 Web Version |
| Large BPO operations | ☁️ Google Apps Script |
| Need offline access | 🌐 Web Version |
| Team collaboration required | ☁️ Google Apps Script |
| Advanced reporting needed | ☁️ Google Apps Script |
| Quick demo/testing | 🌐 Web Version |
| Enterprise deployment | ☁️ Google Apps Script |

## 🆘 **Need Help?**

- 📖 **Full Documentation**: Check the `docs/` folder
- 🐛 **Issues**: Browser console → F12 → Console tab
- 💡 **Tips**: Start with sample data, then replace with your own
- 🤝 **Support**: Create GitHub issue for questions

**Happy roster management!** 🎉