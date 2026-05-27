# Google Apps Script Deployment Guide

## Step-by-Step Deployment Instructions

### Prerequisites
- Google Account with access to Google Apps Script
- Google Drive access for spreadsheet creation
- Basic understanding of Google Workspace tools

### Step 1: Create Google Apps Script Project

1. **Open Google Apps Script**
   - Go to [script.google.com](https://script.google.com)
   - Click "New Project"
   - Rename project to "2-in-Box Roster System"

2. **Replace Code.gs Content**
   - Delete default content in `Code.gs`
   - Copy and paste content from `server/Code.gs`

3. **Add Additional Server Files**
   - Click "+" next to "Files" 
   - Create new script file: `SheetsSetup.gs`
   - Copy content from `server/SheetsSetup.gs`

### Step 2: Add HTML Files

1. **Create Index.html**
   - Click "+" → "HTML file"
   - Name it `Index`
   - Copy content from `client/Index.html`

2. **Create Styles.html**
   - Create HTML file named `Styles`
   - Copy content from `client/Styles.html`

3. **Create ClientScript.html**
   - Create HTML file named `ClientScript`
   - Copy content from `client/ClientScript.html`

### Step 3: Configure Project Settings

1. **Set Project Name**
   - Click gear icon (Settings)
   - Update project name if needed

2. **Enable Required Services** (if needed)
   - Go to "Services" in left sidebar
   - Add Google Sheets API if not already enabled

### Step 4: Deploy as Web App

1. **Create Deployment**
   - Click "Deploy" → "New deployment"
   - Click gear icon next to "Type"
   - Select "Web app"

2. **Configure Deployment Settings**
   - **Description**: "2-in-Box Roster System v1.0"
   - **Execute as**: "Me (your-email@gmail.com)"
   - **Who has access**: "Anyone" (or restrict as needed)

3. **Deploy**
   - Click "Deploy"
   - Copy the web app URL for later use
   - Click "Done"

### Step 5: Initial Setup and Testing

1. **First Run**
   - Open the web app URL in browser
   - System will automatically create Google Spreadsheet
   - Grant necessary permissions when prompted

2. **Permission Setup**
   - Click "Advanced" if you see security warning
   - Click "Go to 2-in-Box Roster System (unsafe)"
   - Click "Allow" to grant permissions

3. **Verify Setup**
   - Check that spreadsheet was created in Google Drive
   - Verify sample data is loaded
   - Test adding a team or QA personnel

### Step 6: Spreadsheet Configuration

The system automatically creates a spreadsheet with these sheets:
- **Teams**: Team information and assignments
- **QA_Personnel**: QA staff details and workload
- **Assignments**: Active QA-team assignments  
- **Dashboard**: Real-time analytics
- **Settings**: System configuration
- **Logs**: Activity tracking

### Step 7: User Access Management

1. **Spreadsheet Sharing**
   - Open the created spreadsheet
   - Click "Share" button
   - Add team members with appropriate permissions:
     - **Editor**: Can modify data and use web app
     - **Viewer**: Read-only access to reports

2. **Web App Access**
   - Share the web app URL with team members
   - Users need Google account to access
   - Consider organizational restrictions

## Advanced Configuration

### Custom Domain Setup (G Suite/Workspace)

If using Google Workspace:

1. **Publish to Organization**
   - In deployment settings, change access to "Anyone within [organization]"
   - This provides better security for internal use

2. **Custom Branding**
   - Modify HTML files to include company branding
   - Update colors and logos in `Styles.html`

### API Integration

For advanced integrations:

1. **Enable Apps Script API**
   - Go to Google Cloud Console
   - Enable Apps Script API for your project

2. **Create Service Account** (if needed)
   - For automated external integrations
   - Generate credentials for API access

### Backup Strategy

1. **Automatic Backups**
   - Google Sheets has built-in version history
   - Access via File → Version History

2. **Manual Exports**
   - Use web app export functionality
   - Download JSON backups regularly

3. **Code Backup**
   - Download project files from Apps Script editor
   - Store in version control system

## Troubleshooting

### Common Issues

#### "Script function not found" Error
- **Cause**: Code not saved properly
- **Solution**: Save all files in Apps Script editor

#### "Unauthorized" Error  
- **Cause**: Insufficient permissions
- **Solution**: Re-run authorization process

#### Blank Web App Page
- **Cause**: HTML files not properly linked
- **Solution**: Verify HTML file names match includes

#### Spreadsheet Not Created
- **Cause**: Drive permissions issue
- **Solution**: Check Google Drive permissions

### Performance Optimization

1. **Large Datasets**
   - Monitor execution time limits (6 minutes max)
   - Consider data archiving for old records
   - Implement pagination for large result sets

2. **Concurrent Users**
   - Google Apps Script handles multiple users
   - Spreadsheet supports real-time collaboration
   - Monitor quota usage in Apps Script dashboard

### Security Considerations

1. **Access Control**
   - Use "Anyone within organization" for internal tools
   - Regularly review user permissions
   - Monitor access logs

2. **Data Protection**
   - Sensitive data encrypted by Google
   - Consider additional access restrictions
   - Implement audit trails through Logs sheet

## Maintenance

### Regular Tasks

1. **Weekly**
   - Review system logs for errors
   - Check data integrity
   - Monitor user feedback

2. **Monthly** 
   - Review user access permissions
   - Archive old assignment data
   - Check for Apps Script updates

3. **Quarterly**
   - Backup configuration and data
   - Review and update documentation
   - Assess performance metrics

### Updates and Versions

1. **Code Updates**
   - Test changes in development copy first
   - Create new deployment versions
   - Communicate changes to users

2. **Spreadsheet Updates**
   - Use version history for rollbacks
   - Test formula changes carefully
   - Coordinate with users before major changes

## Support Resources

### Google Documentation
- [Apps Script Developer Guide](https://developers.google.com/apps-script)
- [Google Sheets API](https://developers.google.com/sheets/api)
- [HTML Service Guide](https://developers.google.com/apps-script/guides/html)

### Community Resources
- Stack Overflow: google-apps-script tag
- Google Apps Script Community
- YouTube tutorials and guides

### Getting Help

1. **Check Logs**
   - Apps Script execution logs
   - Browser developer console
   - System Logs sheet

2. **Error Reporting**
   - Document error messages
   - Note steps to reproduce
   - Include browser and account information

The Google Apps Script version provides enterprise-grade functionality with the reliability and security of Google Workspace. Follow this deployment guide for a successful implementation of your 2-in-Box Roster System.