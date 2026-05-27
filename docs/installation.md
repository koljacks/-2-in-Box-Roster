# 2-in-Box Roster System - Installation Guide

## Quick Start

### Minimum Requirements
- Modern web browser with JavaScript enabled
- No server installation required
- No database setup needed
- Works offline once loaded

### 5-Minute Setup
1. Download or clone the roster system files
2. Open `index.html` in your web browser
3. The system loads with sample BPO data
4. Start managing your teams and QA assignments immediately

## Detailed Installation

### Step 1: Obtain the Files
Choose one of the following methods:

#### Option A: Direct Download
- Download the complete folder containing all files
- Ensure all subdirectories (css/, js/, data/, docs/) are preserved
- Verify file permissions allow reading

#### Option B: Git Clone (if available)
```bash
git clone [repository-url] roster-system
cd roster-system
```

### Step 2: Verify File Structure
Ensure your directory contains:
```
roster-system/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   ├── data.js
│   ├── roster.js
│   ├── app.js
│   └── config-loader.js
├── config/
│   └── settings.json
├── data/
│   ├── sample-data.json
│   └── templates.json
└── docs/
    ├── usage.md
    ├── technical-guide.md
    └── installation.md
```

### Step 3: Browser Setup
1. **Open your preferred browser**
   - Chrome 90+ (recommended)
   - Firefox 88+
   - Safari 14+
   - Edge 90+

2. **Navigate to the application**
   - Method 1: Double-click `index.html`
   - Method 2: Right-click `index.html` → "Open with" → Browser
   - Method 3: Use File → Open in your browser

3. **Verify the application loads**
   - You should see the 2-in-Box Roster System interface
   - Sample data should be visible in the dashboard
   - All navigation tabs should be functional

## Browser-Specific Instructions

### Google Chrome
1. Open Chrome
2. Press `Ctrl+O` (Windows/Linux) or `Cmd+O` (Mac)
3. Navigate to the `index.html` file
4. Click "Open"

**Note**: Chrome may show security warnings for local files. This is normal and safe for this application.

### Mozilla Firefox
1. Open Firefox
2. Press `Ctrl+O` (Windows/Linux) or `Cmd+O` (Mac)
3. Select the `index.html` file
4. The application will load normally

### Safari (Mac)
1. Open Safari
2. Go to File → Open File
3. Navigate to and select `index.html`
4. The application will load

### Microsoft Edge
1. Open Edge
2. Press `Ctrl+O` or go to File → Open File
3. Select the `index.html` file
4. Click "Open"

## Web Server Setup (Optional)

While the application works directly from the filesystem, running it through a web server provides the best experience:

### Option 1: Simple HTTP Server (Python)
If you have Python installed:
```bash
# Navigate to the roster system directory
cd path/to/roster-system

# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Access at: http://localhost:8000
```

### Option 2: Node.js HTTP Server
If you have Node.js installed:
```bash
# Install http-server globally
npm install -g http-server

# Navigate to the roster system directory
cd path/to/roster-system

# Start the server
http-server -p 8000

# Access at: http://localhost:8000
```

### Option 3: Live Server (VS Code Extension)
If using Visual Studio Code:
1. Install the "Live Server" extension
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Application opens in browser automatically

## Network Installation

### Shared Network Drive
1. Copy the roster system folder to a shared network location
2. Ensure all users have read access to the folder
3. Users can access by opening `index.html` from the network location
4. Each user maintains their own local data storage

### Intranet Web Server
1. Copy files to your web server directory
2. Configure the web server to serve static files
3. Set proper MIME types:
   - `.html` → `text/html`
   - `.css` → `text/css`
   - `.js` → `application/javascript`
   - `.json` → `application/json`
4. Users access via web browser using server URL

## Configuration

### Initial Configuration
The system comes with default settings in `config/settings.json`:

```json
{
  "system": {
    "maxTeamsPerQA": 3,
    "autoSave": true,
    "theme": "light"
  },
  "shifts": {
    "morning": { "startTime": "06:00", "endTime": "14:00" },
    "afternoon": { "startTime": "14:00", "endTime": "22:00" },
    "night": { "startTime": "22:00", "endTime": "06:00" }
  }
}
```

### Customizing Settings
1. Open `config/settings.json` in a text editor
2. Modify values as needed:
   - `maxTeamsPerQA`: Change the 1:3 ratio if needed
   - Shift times: Adjust to match your operation hours
   - `teamTypes`: Add or modify team categories
   - `qaLevels`: Customize QA hierarchy levels
3. Save the file
4. Refresh the application in your browser

### Sample Data Customization
1. Open `data/sample-data.json`
2. Modify the sample teams and QA personnel
3. Update team sizes, shifts, and locations to match your BPO
4. Save and refresh to see changes

## Verification Steps

### 1. Interface Check
- [ ] Dashboard loads with statistics
- [ ] All navigation tabs are clickable
- [ ] Team cards display correctly
- [ ] QA personnel cards show information
- [ ] Modal dialogs open and close

### 2. Functionality Check
- [ ] Can add new teams
- [ ] Can add new QA personnel
- [ ] Can create assignments
- [ ] Can edit existing data
- [ ] Can delete items (with confirmation)
- [ ] Coverage calculations update automatically

### 3. Data Persistence Check
- [ ] Add a test team or QA
- [ ] Refresh the browser
- [ ] Verify data persists (stored in browser localStorage)

### 4. Responsive Design Check
- [ ] Resize browser window
- [ ] Check mobile view (if applicable)
- [ ] Verify all elements remain accessible

## Troubleshooting

### Common Installation Issues

#### Problem: Blank page or loading errors
**Solutions**:
- Check browser console for JavaScript errors
- Verify all files are present and readable
- Try a different browser
- Clear browser cache and reload

#### Problem: Styles not loading correctly
**Solutions**:
- Check if `css/styles.css` exists
- Verify file permissions
- Check browser developer tools for 404 errors
- Ensure no ad blockers are interfering

#### Problem: JavaScript features not working
**Solutions**:
- Enable JavaScript in browser settings
- Check browser console for errors
- Verify all `.js` files are present
- Try private/incognito browsing mode

#### Problem: Data not saving between sessions
**Solutions**:
- Check if localStorage is enabled
- Verify not in private/incognito mode
- Clear existing localStorage: `localStorage.clear()`
- Check browser storage settings

### Browser-Specific Issues

#### Chrome Security Warnings
- Normal for local files
- Can ignore or run via web server
- Alternatively, start Chrome with `--allow-file-access-from-files` flag

#### Firefox Local File Restrictions
- May require adjusting `privacy.file_unique_origin` setting
- Recommended to use web server instead

#### Safari Local Storage Issues
- Check Safari → Preferences → Privacy → Manage Website Data
- Ensure local files can store data

## Performance Optimization

### For Large Datasets
If managing many teams (50+) or QA personnel (20+):
1. Consider using web server deployment
2. Monitor browser memory usage
3. Regularly export and clean old data
4. Use browser developer tools to identify bottlenecks

### Network Deployment Optimization
1. Enable gzip compression on web server
2. Set appropriate cache headers
3. Consider CDN for static assets
4. Monitor network latency for remote users

## Security Considerations

### Local Installation
- Data stored in browser localStorage only
- No network transmission of sensitive data
- Clear browser data when using shared computers

### Network Installation
- Use HTTPS for web server deployment
- Implement proper access controls
- Consider data backup strategies
- Monitor for unauthorized access

## Backup and Migration

### Backing Up Data
1. Open the application
2. Go to Dashboard
3. Click "Export" button
4. Save the JSON file as backup

### Migrating to New Installation
1. Install roster system on new location
2. Open application
3. Click "Import" button
4. Select previously exported JSON file
5. Verify data imported correctly

## Support Resources

### Documentation
- `docs/usage.md` - Complete user guide
- `docs/technical-guide.md` - Technical implementation details
- `README.md` - Quick overview and features

### Getting Help
1. Check the troubleshooting section above
2. Review browser console for error messages
3. Verify file integrity and permissions
4. Test with different browser or clean profile

The 2-in-Box Roster System is designed for easy installation and immediate use. Most issues can be resolved by ensuring proper file setup and browser configuration.