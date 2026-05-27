# 2-in-Box Roster System - Technical Guide

## Architecture Overview

### System Components
The 2-in-Box Roster System is built as a client-side web application with the following architecture:

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Presentation  │    │   Application   │    │      Data       │
│     Layer       │    │     Layer       │    │     Layer       │
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│ • HTML/CSS      │◄──►│ • RosterManager │◄──►│ • RosterData    │
│ • User Interface│    │ • App Logic     │    │ • LocalStorage  │
│ • Modal Dialogs │    │ • Event Handlers│    │ • Templates     │
│ • Notifications │    │ • Validations   │    │ • Configuration │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### File Structure
```
├── index.html              # Main application interface
├── css/
│   └── styles.css          # Application styling
├── js/
│   ├── data.js            # Core data models and storage
│   ├── roster.js          # Roster management functions
│   ├── app.js             # UI interactions and rendering
│   └── config-loader.js   # Configuration management
├── config/
│   └── settings.json      # System configuration
├── data/
│   ├── sample-data.json   # Sample roster data
│   └── templates.json     # Team and QA templates
└── docs/
    ├── usage.md           # User guide
    └── technical-guide.md # This document
```

## Data Models

### Core Entities

#### Team Entity
```javascript
{
  id: String,              // Unique identifier
  name: String,            // Team display name
  type: String,            // Team category
  size: Number,            // Number of team members
  shift: String,           // Work schedule
  location: String,        // Physical location
  manager: String,         // Team supervisor
  status: String,          // active/inactive
  createdAt: String,       // ISO date string
  assignedQA: String|null, // QA ID or null
  coverage: {
    required: Number,      // Required coverage %
    current: Number        // Current coverage %
  }
}
```

#### QA Personnel Entity
```javascript
{
  id: String,              // Unique identifier
  name: String,            // Full name
  level: String,           // QA experience level
  shift: String,           // Primary work shift
  email: String,           // Contact email
  phone: String,           // Contact phone
  skills: Array<String>,   // Skill set
  maxTeams: Number,        // Maximum assignable teams
  currentTeams: Array<String>, // Currently assigned team IDs
  status: String,          // available/unavailable
  workload: {
    current: Number,       // Current workload %
    maximum: Number        // Maximum capacity %
  },
  performance: {
    rating: Number,        // Performance score
    feedback: Array<String> // Performance notes
  }
}
```

#### Assignment Entity
```javascript
{
  id: String,              // Unique identifier
  qaId: String,            // QA personnel ID
  teamId: String,          // Team ID
  assignedDate: String,    // ISO date string
  shift: String,           // Assignment shift
  status: String,          // active/inactive
  workload: Number,        // Workload contribution
  priority: String         // Assignment priority
}
```

## Core Classes

### RosterData Class
The main data management class handling all CRUD operations:

```javascript
class RosterData {
  constructor()            // Initialize data structures
  createTeam(teamData)     // Create new team
  createQA(qaData)         // Create new QA personnel
  assignQAToTeam(qaId, teamId) // Create assignment
  removeAssignment(qaId, teamId) // Remove assignment
  getAvailableQAs(teamId)  // Get compatible QAs
  getUncoveredTeams()      // Get unassigned teams
  generateCoverageReport() // Generate analytics
  exportData()             // Export system data
  importData(data)         // Import system data
}
```

### RosterManager Class
Application controller managing UI interactions:

```javascript
class RosterManager {
  init()                   // Initialize application
  handleTeamSubmission()   // Process team form
  handleQASubmission()     // Process QA form
  handleAssignmentSubmission() // Process assignment form
  renderTeams()            // Update team display
  renderQAPersonnel()      // Update QA display
  renderAssignments()      // Update assignment display
  updateDashboard()        // Refresh dashboard
}
```

### ConfigurationManager Class
Handles system configuration and templates:

```javascript
class ConfigurationManager {
  loadSettings()           // Load system settings
  loadTemplates()          // Load entity templates
  loadSampleData()         // Load demonstration data
  getDemoScenarios()       // Get demo scenarios
  exportConfiguration()    // Export config
  importConfiguration()    // Import config
}
```

## Algorithms

### Workload Calculation
```javascript
calculateWorkload(teamSize) {
  const baseLoad = teamSize * 2; // Base 2% per team member
  return Math.min(baseLoad, 100);
}
```

### QA-Team Matching Algorithm
The system uses a scoring algorithm to suggest optimal assignments:

```javascript
function scoreQAForTeam(qa, team) {
  let score = 0;
  
  // Shift compatibility (30 points max)
  if (qa.shift === team.shift) score += 30;
  else if (qa.shift === 'flexible') score += 25;
  
  // Workload availability (25 points max)
  const availableCapacity = 100 - qa.workload.current;
  score += (availableCapacity / 100) * 25;
  
  // Skill matching (25 points max)
  const matchingSkills = calculateSkillMatch(qa.skills, team.type);
  score += matchingSkills * 25;
  
  // Experience level match (20 points max)
  if (isLevelAppropriate(qa.level, team.type)) score += 20;
  
  return score;
}
```

### Coverage Calculation
```javascript
function calculateCoverage() {
  const totalTeams = teams.size;
  const coveredTeams = Array.from(teams.values())
    .filter(team => team.assignedQA).length;
  return (coveredTeams / totalTeams) * 100;
}
```

## Data Storage

### LocalStorage Implementation
The system uses browser LocalStorage for data persistence:

```javascript
// Save data
localStorage.setItem('rosterData', JSON.stringify(data));

// Load data
const stored = localStorage.getItem('rosterData');
const data = JSON.parse(stored);
```

### Data Structure
```javascript
{
  teams: Map<String, Team>,
  qaPersonnel: Map<String, QA>,
  assignments: Map<String, Assignment>,
  exportDate: String
}
```

## Event System

### Custom Events
The application uses custom events for component communication:

```javascript
// Trigger data change
document.dispatchEvent(new CustomEvent('dataChanged'));

// Listen for changes
document.addEventListener('dataChanged', () => {
  this.data.saveToStorage();
  this.updateDashboard();
});
```

### Form Validation
```javascript
// Team validation
function validateTeam(teamData) {
  const errors = [];
  if (!teamData.name) errors.push('Team name is required');
  if (!teamData.type) errors.push('Team type is required');
  if (teamData.size < 1) errors.push('Team size must be positive');
  return errors;
}
```

## UI Components

### Modal Management
```javascript
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.style.display = 'flex';
}

function closeModal(modalId) {
  document.getElementById(modalId).style.display = 'none';
}
```

### Dynamic Rendering
```javascript
function renderTeamCard(team, teamId) {
  return `
    <div class="team-card">
      <div class="card-header">
        <h3>${team.name}</h3>
        <div class="card-actions">
          <button onclick="editTeam('${teamId}')">Edit</button>
          <button onclick="deleteTeam('${teamId}')">Delete</button>
        </div>
      </div>
      <!-- Card content -->
    </div>
  `;
}
```

## Performance Considerations

### Optimization Strategies
1. **Efficient DOM Updates**: Batch DOM modifications
2. **Event Delegation**: Use event bubbling for dynamic content
3. **Data Structure Optimization**: Use Maps for O(1) lookups
4. **Lazy Loading**: Load data on demand
5. **Debouncing**: Limit rapid successive operations

### Memory Management
```javascript
// Clean up event listeners
function cleanup() {
  document.removeEventListener('dataChanged', handler);
}

// Efficient data filtering
const availableQAs = Array.from(qaPersonnel.values())
  .filter(qa => qa.status === 'available');
```

## Browser Compatibility

### Supported Browsers
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Required APIs
- localStorage
- Map/Set collections
- ES6 Classes
- Arrow functions
- Template literals
- CSS Grid/Flexbox

## Testing Strategy

### Unit Testing
```javascript
// Test workload calculation
function testWorkloadCalculation() {
  const result = calculateWorkload(15);
  assert(result === 30, 'Workload should be 30% for 15 members');
}
```

### Integration Testing
```javascript
// Test assignment flow
function testAssignmentFlow() {
  const qa = createQA(testQAData);
  const team = createTeam(testTeamData);
  const assignment = assignQAToTeam(qa.id, team.id);
  assert(assignment !== null, 'Assignment should be created');
}
```

### Browser Testing
- Cross-browser compatibility testing
- Responsive design testing
- Performance testing
- Accessibility testing

## Security Considerations

### Client-Side Security
1. **Input Validation**: Sanitize all user inputs
2. **XSS Prevention**: Escape HTML content
3. **Data Validation**: Validate data types and ranges
4. **Storage Security**: Encrypt sensitive data if needed

```javascript
// Input sanitization
function sanitizeInput(input) {
  return input.replace(/[<>]/g, '');
}

// Safe HTML rendering
function safeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
```

## Deployment

### Development Setup
1. Clone repository
2. Open `index.html` in browser
3. No build process required
4. Use browser dev tools for debugging

### Production Deployment
1. Upload files to web server
2. Configure HTTPS (recommended)
3. Set proper MIME types
4. Enable compression
5. Configure caching headers

### CDN Integration
```html
<!-- Font Awesome -->
<link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
```

## Extensibility

### Adding New Features
1. **New Entity Types**: Extend data models
2. **Custom Algorithms**: Implement in data.js
3. **UI Components**: Add to app.js
4. **Styling**: Extend styles.css

### Plugin Architecture
```javascript
// Plugin interface
class RosterPlugin {
  constructor(rosterManager) {
    this.manager = rosterManager;
  }
  
  init() {
    // Plugin initialization
  }
  
  destroy() {
    // Plugin cleanup
  }
}
```

### API Integration
```javascript
// Future API integration points
class APIConnector {
  async fetchTeams() {
    // Fetch from external API
  }
  
  async saveAssignment(assignment) {
    // Save to external system
  }
}
```

## Maintenance

### Regular Tasks
1. Update dependencies
2. Review performance metrics
3. Backup user data
4. Monitor browser compatibility
5. Update documentation

### Monitoring
```javascript
// Performance monitoring
function trackPerformance(operation, duration) {
  console.log(`${operation} completed in ${duration}ms`);
}
```

### Error Handling
```javascript
// Global error handler
window.addEventListener('error', function(event) {
  console.error('Application error:', event.error);
  // Log to monitoring service
});
```

This technical guide provides the foundation for understanding, maintaining, and extending the 2-in-Box Roster System.