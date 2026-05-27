# 2-in-Box Roster System for BPO Operations

A comprehensive, web-based roster management system specifically designed for Business Process Outsourcing (BPO) operations. The system implements the **2-in-Box model** where 1 Quality Assurance (QA) professional supports up to 3 teams maximum, with intelligent shift-based assignments and real-time workload management.

## 🌟 Key Features

### Core Functionality
- **Smart Team Management**: Create and organize BPO teams by type, shift, and location
- **QA Personnel Management**: Manage QA staff with skills, levels, and capacity tracking
- **Intelligent Assignment Engine**: Automated QA-to-team matching based on multiple criteria
- **Real-time Dashboard**: Live monitoring of coverage, workload, and system health
- **Advanced Analytics**: Performance insights, utilization reports, and optimization recommendations

### Business Rules
- **1:3 Ratio Enforcement**: Maximum 3 teams per QA (configurable)
- **Shift-Based Operations**: Morning, afternoon, night, and flexible shifts
- **Workload Management**: Automatic calculation based on team size and complexity
- **Skill Matching**: QA expertise alignment with team requirements
- **Coverage Optimization**: Ensures maximum team coverage with available resources

### Team Types Supported
- **Customer Service**: High-touch customer interactions
- **Technical Support**: Complex technical problem resolution
- **Sales**: Revenue-focused outbound and inbound operations
- **Back Office**: Administrative and data processing tasks
- **Quality Assurance**: Internal quality monitoring teams
- **Training**: Staff development and onboarding teams

## 🚀 Quick Start

### 5-Minute Setup
1. **Download** the system files to your computer
2. **Open** `index.html` in any modern web browser
3. **Explore** the pre-loaded sample data (realistic BPO scenario)
4. **Start managing** your teams and QA assignments immediately

### First Steps
1. **Dashboard Overview**: Review current coverage and alerts
2. **Add Your Teams**: Replace sample teams with your actual BPO teams
3. **Add QA Personnel**: Input your quality assurance staff
4. **Create Assignments**: Let the system suggest optimal QA-team pairings
5. **Monitor Performance**: Use reports to optimize your operations

## 📋 System Requirements

### Minimum Requirements
- **Browser**: Chrome 90+, Firefox 88+, Safari 14+, or Edge 90+
- **JavaScript**: Must be enabled
- **Storage**: Uses browser localStorage (no database required)
- **Network**: Works completely offline once loaded

### Recommended Setup
- **Resolution**: 1024×768 or higher for optimal experience
- **Memory**: 2GB+ RAM for large datasets (50+ teams)
- **Server**: Optional HTTP server for team collaboration

## 📁 **Complete Project Structure**

```
2-in-Box-Roster/
├── index.html              # 🌐 Web Version - Main interface
├── README.md               # This documentation
│
├── 🌐 WEB VERSION FILES
├── css/
│   └── styles.css          # Web app styling
├── js/
│   ├── data.js            # Core data models & algorithms
│   ├── roster.js          # Roster management logic
│   ├── app.js             # UI interactions & rendering
│   └── config-loader.js   # Configuration management
│
├── ☁️ GOOGLE APPS SCRIPT VERSION
├── server/
│   ├── Code.gs            # 📜 Main GAS server code
│   └── SheetsSetup.gs     # 📊 Google Sheets configuration
├── client/
│   ├── Index.html         # 🎨 GAS web interface
│   ├── Styles.html        # 💅 Material Design styling  
│   └── ClientScript.html  # ⚡ Client-side JavaScript
│
├── 🔧 SHARED CONFIGURATION
├── config/
│   └── settings.json      # System configuration
├── data/
│   ├── sample-data.json   # Realistic BPO sample data
│   └── templates.json     # Team & QA templates
└── docs/
    ├── installation.md    # 🌐 Web version setup guide
    ├── deployment.md      # ☁️ Google Apps Script guide
    ├── usage.md           # Complete user manual
    └── technical-guide.md # Developer documentation
```

## 🔧 Configuration & Customization

### Basic Configuration
Edit `config/settings.json` to customize:
```json
{
  "system": {
    "maxTeamsPerQA": 3,        # Adjust the 1:3 ratio
    "autoSave": true,          # Enable automatic data saving
    "theme": "light"           # UI theme preference
  },
  "shifts": {
    "morning": { "startTime": "06:00", "endTime": "14:00" },
    "afternoon": { "startTime": "14:00", "endTime": "22:00" },
    "night": { "startTime": "22:00", "endTime": "06:00" }
  }
}
```

### Sample Data Customization
- Modify `data/sample-data.json` to match your BPO structure
- Update team names, sizes, and locations
- Adjust QA personnel profiles and skills
- Set realistic shift patterns for your operation

### Google Apps Script Customization
- **Business Rules**: Modify settings in the auto-generated Settings sheet
- **Advanced Formulas**: Customize Google Sheets calculations
- **Reporting**: Create pivot tables and charts for deeper insights
- **Integration**: Connect with other Google Workspace tools

## 📖 **Documentation & Guides**

### 🌐 **Web Version Documentation**
- **[📥 Installation Guide](docs/installation.md)** - Complete setup for web version
- **[👤 User Manual](docs/usage.md)** - Comprehensive feature guide  
- **[🔧 Technical Guide](docs/technical-guide.md)** - Developer documentation

### ☁️ **Google Apps Script Documentation** 
- **[🚀 Deployment Guide](docs/deployment.md)** - Step-by-step GAS setup
- **[👤 User Manual](docs/usage.md)** - Same features, cloud-powered
- **[📊 Sheets Integration](docs/deployment.md#google-sheets-integration)** - Advanced reporting setup

### 💡 **Getting Started Guides**
- **[⚡ Quick Start](docs/usage.md#getting-started)** - 5-minute setup walkthrough
- **[🎯 Best Practices](docs/usage.md#best-practices)** - Optimization strategies  
- **[🆘 Troubleshooting](docs/installation.md#troubleshooting)** - Common issues and solutions

## 🎯 Use Cases & Scenarios

### Ideal For
- **BPO Operations Centers**: 50-500 employee facilities
- **Multi-shift Operations**: 24/7 or extended hour coverage
- **Quality Management**: Teams requiring dedicated QA oversight
- **Resource Optimization**: Maximizing QA efficiency across teams
- **Compliance Tracking**: Industries with strict quality requirements

### Supported Scenarios
- **Peak Hour Management**: Optimize coverage during high-demand periods
- **Cross-training Programs**: QAs supporting multiple team types
- **Capacity Planning**: Forecast QA needs for business growth
- **Performance Analysis**: Track and improve QA effectiveness

## 🔍 Advanced Features

### Smart Assignment Engine
- **Multi-factor Scoring**: Considers shift, skills, workload, and experience
- **Conflict Detection**: Prevents over-assignment and scheduling conflicts
- **Optimization Suggestions**: Recommends improvements to current assignments

### Analytics & Reporting
- **Coverage Analysis**: Real-time team coverage monitoring
- **Utilization Reports**: QA workload and efficiency metrics  
- **Skill Gap Analysis**: Identifies training and hiring needs
- **Performance Insights**: Trends and optimization opportunities

### Data Management
- **Import/Export**: JSON-based data portability
- **Backup/Restore**: Complete system state preservation
- **Template System**: Reusable team and QA configurations
- **Audit Trail**: Track changes and assignment history

## 🚀 **Deployment Options**

### 🌐 **Option 1: Web Version** (Immediate Use)
**Perfect for individual use or small teams**

```bash
# 1. Download files
git clone https://github.com/koljacks/-2-in-Box-Roster.git
cd -2-in-Box-Roster

# 2. Open in browser
open index.html
# OR double-click index.html

# 3. Start using immediately!
```

**Features:**
- ✅ No setup required - works immediately
- ✅ Offline capable - no internet needed after loading
- ✅ Privacy-focused - all data stays local
- ✅ Zero cost - no subscriptions or server costs

### ☁️ **Option 2: Google Apps Script** (Enterprise Ready)
**Perfect for team collaboration and Google Workspace integration**

```bash
# 1. Get the GAS files
git clone https://github.com/koljacks/-2-in-Box-Roster.git
cd -2-in-Box-Roster

# 2. Deploy to Google Apps Script
# Copy server/Code.gs → New Apps Script project
# Copy server/SheetsSetup.gs → Add as script file
# Copy client/*.html → Add as HTML files

# 3. Deploy as web app
# Follow docs/deployment.md for detailed instructions
```

**Features:**
- ✅ Real-time collaboration - multiple users simultaneously
- ✅ Cloud storage - Google Sheets integration  
- ✅ Enterprise security - Google Workspace authentication
- ✅ Automatic backups - version history included
- ✅ Advanced reporting - Google Sheets formulas and charts

## 🔒 Security & Privacy

### Data Security
- **Local Storage**: All data stored in browser localStorage by default
- **No External Dependencies**: Works completely offline
- **Export Control**: Users control data export and sharing
- **Clean Sessions**: Easy data cleanup when using shared computers

### Enterprise Considerations
- **HTTPS Deployment**: Recommended for web server installations
- **Access Controls**: Implement at server level if needed
- **Data Backup**: Regular export recommended for business continuity
- **Compliance**: Suitable for industries with data protection requirements

## 🤝 Support & Community

### Getting Help
1. **Check Documentation**: Most questions answered in user manual
2. **Review Troubleshooting**: Common issues covered in installation guide
3. **Browser Console**: Check for error messages and warnings
4. **Sample Scenarios**: Use included demo data to verify functionality

### Contributing
- **Feature Requests**: Suggest improvements based on BPO experience
- **Bug Reports**: Report issues with detailed reproduction steps
- **Documentation**: Help improve guides and examples
- **Translations**: Assist with internationalization needs

## 📊 Performance & Scalability

### Tested Limits
- **Teams**: Successfully tested with 100+ teams
- **QA Personnel**: Handles 50+ QA staff efficiently  
- **Assignments**: Manages 200+ active assignments
- **Data Storage**: Limited by browser localStorage (~10MB typical limit)

### Optimization Tips
- **Regular Cleanup**: Archive inactive teams and assignments
- **Data Export**: Periodic backup for large datasets
- **Browser Choice**: Chrome recommended for best performance
- **Hardware**: Modern computer recommended for large operations

## 📈 Roadmap & Future Enhancements

### Planned Features
- **Multi-language Support**: Internationalization for global BPOs
- **Advanced Reporting**: Enhanced analytics and custom reports
- **Integration APIs**: Connect with HR and workforce management systems
- **Mobile Optimization**: Improved mobile device support
- **Automated Scheduling**: AI-powered assignment optimization

### Long-term Vision
- **Cloud Integration**: Optional cloud storage and synchronization
- **Real-time Collaboration**: Multi-user simultaneous editing
- **Predictive Analytics**: Machine learning for capacity planning
- **Compliance Modules**: Industry-specific regulatory support

---

## 🏆 Why Choose 2-in-Box Roster System?

✅ **Purpose-Built for BPO**: Designed specifically for business process outsourcing operations  
✅ **Dual Deployment Options**: Choose web version OR Google Apps Script based on your needs  
✅ **Zero Infrastructure**: No servers, databases, or complex setup required  
✅ **Immediate Value**: Start optimizing your QA assignments in minutes  
✅ **Comprehensive Solution**: Handles the complete roster management lifecycle  
✅ **Cost-Effective**: Free to use with no licensing fees or subscriptions  
✅ **Scalable**: Grows with your business from small teams to large operations  
✅ **Enterprise Ready**: Google Workspace integration for team collaboration  

### 🎯 **Choose Your Version**

| Feature | 🌐 Web Version | ☁️ Google Apps Script |
|---------|---------------|----------------------|
| **Setup Time** | 2 minutes | 10 minutes |
| **Best For** | Individual use | Team collaboration |
| **Storage** | Local browser | Google Sheets |
| **Collaboration** | Single user | Multi-user real-time |
| **Backup** | Manual export | Automatic cloud |
| **Reporting** | Basic charts | Advanced Sheets analytics |
| **Cost** | Free | Free (with Google account) |
| **Internet Required** | No (after loading) | Yes |
| **Security** | Local data | Google enterprise security |

**Transform your BPO quality management today** - Choose your preferred deployment option and start using the 2-in-Box Roster System immediately!