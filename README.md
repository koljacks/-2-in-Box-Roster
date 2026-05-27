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

## 📁 File Structure

```
2-in-Box-Roster/
├── index.html              # Main application interface
├── README.md               # This file
├── css/
│   └── styles.css          # Complete UI styling
├── js/
│   ├── data.js            # Core data models & algorithms
│   ├── roster.js          # Roster management logic
│   ├── app.js             # UI interactions & rendering
│   └── config-loader.js   # Configuration management
├── config/
│   └── settings.json      # System configuration
├── data/
│   ├── sample-data.json   # Realistic BPO sample data
│   └── templates.json     # Team & QA templates
└── docs/
    ├── installation.md    # Detailed setup guide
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

## 📁 **Project Versions & File Structure**

### 🌐 **Web Version** (main branch)
Complete standalone web application:
```
├── index.html              # Main web interface
├── css/styles.css          # Professional styling  
├── js/                     # Complete application logic
├── config/settings.json    # System configuration
├── data/                   # Sample data & templates
└── docs/                   # Comprehensive documentation
```

### ☁️ **Google Apps Script Version** (gas-version branch)
Google Workspace integrated version:
```
├── server/
│   ├── Code.gs             # Main server-side logic
│   └── SheetsSetup.gs      # Google Sheets configuration
├── client/
│   ├── Index.html          # Web app interface
│   ├── Styles.html         # Material Design styling
│   └── ClientScript.html   # Client-side JavaScript
└── docs/
    └── deployment.md       # GAS deployment guide
```

### 🔄 **Switch Between Versions**
- **Web Version**: `git checkout main`
- **Google Apps Script**: `git checkout gas-version`

## 📖 Documentation

### User Documentation
- **[Installation Guide](docs/installation.md)** - Complete setup instructions for all environments
- **[User Manual](docs/usage.md)** - Comprehensive guide to all features and workflows
- **[Best Practices](docs/usage.md#best-practices)** - Optimization strategies and recommendations

### Technical Documentation
- **[Technical Guide](docs/technical-guide.md)** - Architecture, APIs, and development information
- **[Data Models](docs/technical-guide.md#data-models)** - Entity structures and relationships
- **[Algorithms](docs/technical-guide.md#algorithms)** - Assignment logic and calculations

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

## 🛠️ Installation Options

### Option 1: Local Installation (Recommended for individuals)
```bash
# Download and extract files
# Open index.html in browser
# No additional setup required
```

### Option 2: Web Server Installation (Recommended for teams)
```bash
# Upload files to web server
# Configure HTTPS (optional but recommended)
# Share URL with team members
```

### Option 3: Intranet Deployment (Enterprise)
```bash
# Deploy to company intranet server
# Configure access controls
# Integrate with existing systems
```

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
✅ **Zero Infrastructure**: No servers, databases, or complex setup required  
✅ **Immediate Value**: Start optimizing your QA assignments in minutes  
✅ **Comprehensive Solution**: Handles the complete roster management lifecycle  
✅ **Cost-Effective**: Free to use with no licensing fees or subscriptions  
✅ **Scalable**: Grows with your business from small teams to large operations  

**Transform your BPO quality management today** - Download and start using the 2-in-Box Roster System immediately!