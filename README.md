# 2-in-Box Roster System - Google Apps Script Version

A Google Sheets-based roster management system for BPO operations implementing the 2-in-Box model where 1 QA supports up to 3 teams maximum.

## 🌟 Key Features

- **Google Sheets Integration**: All data stored in Google Sheets with automatic sync
- **Web App Interface**: Professional HTML interface accessible via Google Apps Script
- **Real-time Collaboration**: Multiple users can work simultaneously
- **Automatic Backups**: Leverages Google Drive's built-in version history
- **Cloud Access**: Access from anywhere with Google account permissions
- **Advanced Formulas**: Google Sheets calculations for reporting and analytics

## 📋 Setup Instructions

### Step 1: Create Google Sheets Structure
1. Create a new Google Sheets document
2. Rename it to "2-in-Box Roster System"
3. Create these sheets (tabs):
   - `Teams` - Team information and assignments
   - `QA_Personnel` - QA staff details and capacity
   - `Assignments` - Active QA-team assignments
   - `Settings` - System configuration
   - `Dashboard` - Real-time analytics
   - `Logs` - Activity tracking

### Step 2: Deploy Google Apps Script
1. Open Google Apps Script (script.google.com)
2. Create a new project
3. Replace `Code.gs` with the provided server-side code
4. Add the HTML files for the web interface
5. Deploy as web app with appropriate permissions

### Step 3: Configure Permissions
1. Set execution permissions to "Anyone with access"
2. Configure sharing settings for the spreadsheet
3. Test the web app deployment

## 📁 File Structure

```
GAS-2-in-Box-Roster/
├── README.md                    # This setup guide
├── server/
│   ├── Code.gs                 # Main server-side logic
│   ├── SheetsAPI.gs            # Google Sheets data operations
│   ├── RosterLogic.gs          # Assignment algorithms
│   └── Utilities.gs            # Helper functions
├── client/
│   ├── Index.html              # Main web interface
│   ├── Styles.html             # CSS styling
│   ├── ClientScript.html       # JavaScript client code
│   └── Dashboard.html          # Dashboard components
├── sheets/
│   ├── TeamsSheet.gs           # Teams sheet setup
│   ├── QASheet.gs              # QA personnel sheet setup
│   ├── AssignmentsSheet.gs     # Assignments sheet setup
│   └── SettingsSheet.gs        # Settings sheet setup
└── docs/
    ├── deployment.md           # Detailed deployment guide  
    ├── sheets-setup.md         # Google Sheets configuration
    └── user-guide.md           # User manual for GAS version
```

## 🚀 Quick Deployment

### Automated Setup Process
The system automatically handles:
- Google Spreadsheet creation with all required sheets
- Data validation and conditional formatting
- Sample data initialization for immediate testing
- Professional web interface deployment

### Simple 3-Step Deployment
1. **Create Apps Script Project**: Copy the provided server code
2. **Add HTML Interface**: Import the client-side files
3. **Deploy Web App**: Configure permissions and get shareable URL

**Total setup time: 10-15 minutes**

## 📊 Google Sheets Integration

### Data Structure
- **Teams Sheet**: Team details, assignments, coverage status
- **QA Personnel Sheet**: QA staff, skills, workload tracking  
- **Assignments Sheet**: Active assignments with timestamps
- **Dashboard Sheet**: Real-time analytics and charts
- **Settings Sheet**: Configuration and business rules

### Advanced Features
- **Conditional Formatting**: Visual indicators for coverage and workload
- **Data Validation**: Dropdown lists and input validation
- **Pivot Tables**: Dynamic reporting and analysis
- **Charts**: Visual dashboards and trend analysis
- **Formulas**: Automatic calculations and updates

## 🔐 Security & Permissions

### Access Control
- **Owner**: Full administrative access
- **Editor**: Can modify teams and assignments
- **Viewer**: Read-only access to reports and dashboards

### Data Security
- **Google Drive Security**: Enterprise-grade data protection
- **Audit Trails**: Complete activity logging
- **Version History**: Automatic backup and recovery
- **Sharing Controls**: Granular permission management

## 📈 Advantages of GAS Version

✅ **Real-time Collaboration**: Multiple users simultaneously  
✅ **Automatic Sync**: No manual save required  
✅ **Cloud Storage**: Accessible from anywhere  
✅ **Built-in Security**: Google enterprise security  
✅ **Version Control**: Automatic backup and history  
✅ **Integration Ready**: Works with other Google Workspace tools  
✅ **Scalable**: Handles large datasets efficiently  
✅ **Cost Effective**: Leverages existing Google Workspace licenses  

## 🔧 Customization

### Business Rules
Easily modify in the Settings sheet:
- Maximum teams per QA
- Shift definitions and timings
- Team types and categories
- QA levels and capacities
- Workload calculation factors

### Reporting
Create custom reports using:
- Google Sheets pivot tables
- Built-in chart functions
- Custom formulas and functions
- Data Studio integration

---

**Ready to get started?** Follow the deployment guide to set up your Google Apps Script version of the 2-in-Box Roster System!