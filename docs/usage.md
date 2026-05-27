# 2-in-Box Roster System - Usage Guide

## Table of Contents
1. [Getting Started](#getting-started)
2. [Dashboard Overview](#dashboard-overview)
3. [Team Management](#team-management)
4. [QA Personnel Management](#qa-personnel-management)
5. [Assignment Management](#assignment-management)
6. [Reports & Analytics](#reports--analytics)
7. [Best Practices](#best-practices)
8. [Troubleshooting](#troubleshooting)

## Getting Started

### System Requirements
- Modern web browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- JavaScript enabled
- Minimum screen resolution: 1024x768
- No server setup required - runs locally in browser

### Initial Setup
1. Open `index.html` in your web browser
2. The system loads with sample data for demonstration
3. Navigate through tabs to explore different sections
4. Start by reviewing the Dashboard for system overview

### Key Concepts
- **2-in-Box Model**: Each QA supports up to 3 teams maximum
- **Shift-Based Assignment**: QAs and teams are organized by work shifts
- **Workload Management**: Automatic calculation of QA capacity based on team sizes
- **Real-time Coverage**: Live monitoring of team coverage status

## Dashboard Overview

### Main Statistics
The dashboard provides a quick overview of your roster status:

- **Teams Overview**: Total teams, covered teams, and uncovered teams
- **QA Overview**: Total QAs, available QAs, and QAs at capacity
- **Coverage Indicator**: Overall system coverage percentage with color coding:
  - Green (90%+): Excellent coverage
  - Orange (70-89%): Adequate coverage
  - Red (<70%): Critical coverage issues

### Current Assignments
Displays active QA-to-team assignments with:
- QA name and assigned team
- Shift information
- Current workload percentage

### Alerts Section
Automatically generated alerts for:
- Teams without QA coverage
- Overloaded QAs (>80% workload)
- Shift coverage gaps

## Team Management

### Adding a New Team
1. Click **"Add Team"** button in the Teams tab
2. Fill in required information:
   - **Team Name**: Unique identifier for the team
   - **Team Type**: Select from predefined types (Customer Service, Technical Support, etc.)
   - **Team Size**: Number of team members
   - **Shift**: Work schedule (Morning, Afternoon, Night)
   - **Manager**: Team supervisor name (optional)
   - **Location**: Physical location (optional)

### Team Types and Characteristics
- **Customer Service**: High-touch customer interactions, moderate workload
- **Technical Support**: Complex problem-solving, higher QA workload
- **Sales**: Revenue-focused teams, moderate workload
- **Back Office**: Administrative tasks, lower QA workload
- **Quality Assurance**: Self-monitoring teams, higher workload
- **Training**: Educational teams, moderate workload

### Editing Teams
1. Click the edit icon on any team card
2. Modify team information as needed
3. Click **"Save Team"** to apply changes

### Team Status Indicators
- **Green**: Team has assigned QA with 100% coverage
- **Red**: Team has no QA assignment
- **Coverage Bar**: Visual representation of current coverage level

## QA Personnel Management

### Adding QA Personnel
1. Click **"Add QA"** button in the QA Personnel tab
2. Complete the form:
   - **Full Name**: QA personnel name
   - **QA Level**: Junior QA, Senior QA, Lead QA, or QA Manager
   - **Primary Shift**: Preferred working hours or "Flexible"
   - **Email**: Contact information (optional)
   - **Max Teams**: Maximum teams this QA can handle (default: 3)
   - **Skills**: Comma-separated list of competencies

### QA Levels and Capacity
- **Junior QA**: Up to 2 teams, 60% maximum workload capacity
- **Senior QA**: Up to 3 teams, 85% maximum workload capacity
- **Lead QA**: Up to 3 teams, 90% maximum workload capacity
- **QA Manager**: Up to 3 teams, 100% maximum workload capacity

### Skills Management
Common skills include:
- Customer Service
- Technical Support
- Process Improvement
- Training
- Quality Assurance
- Data Analysis
- Team Leadership

### QA Status Indicators
- **Available**: QA has capacity for additional teams
- **At Capacity**: QA is assigned to maximum teams
- **Workload Bar**: Visual representation of current workload percentage

## Assignment Management

### Creating Assignments
1. Click **"Create Assignment"** in the Assignments tab
2. Select QA personnel from available options
3. Select team from unassigned teams
4. Review assignment preview showing:
   - Workload impact
   - Shift compatibility
   - Match score
5. Click **"Create Assignment"** to finalize

### Assignment Criteria
The system considers several factors when suggesting assignments:

#### Shift Compatibility (30 points)
- Perfect match: Same shift
- Good match: Flexible QA
- Poor match: Different shifts

#### Workload Availability (25 points)
- Based on current QA capacity
- Higher availability = higher score

#### Skill Matching (25 points)
- Alignment between QA skills and team requirements
- Partial matches receive proportional scores

#### Experience Level (20 points)
- Match between QA level and team type requirements
- Technical teams prefer Senior+ QAs
- Administrative teams can use Junior QAs

### Removing Assignments
1. Find the assignment in the Assignments table
2. Click the unlink icon
3. Confirm removal in the dialog

### Auto-Assignment Features
The system can automatically suggest optimal QA assignments based on:
- Current workloads
- Skill matching
- Shift compatibility
- Performance history

## Reports & Analytics

### Coverage Report
- Overall system coverage percentage
- Teams covered vs. uncovered
- Coverage trends and patterns

### QA Utilization Report
- Individual QA workload distribution
- Team assignments per QA
- Capacity utilization rates

### Performance Insights
- Workload distribution analysis
- Shift coverage analysis
- Skill gap identification
- Optimization recommendations

### Export Options
- Export roster data as JSON
- Generate reports for external analysis
- Backup current configuration

## Best Practices

### Optimal Assignment Strategy
1. **Prioritize Coverage**: Ensure all critical teams have QA coverage
2. **Balance Workloads**: Distribute assignments evenly among QAs
3. **Match Skills**: Align QA expertise with team requirements
4. **Consider Shifts**: Maintain shift consistency when possible
5. **Plan for Growth**: Keep some QA capacity available for new teams

### Shift Management
- **Morning Shift (06:00-14:00)**: Highest activity, need experienced QAs
- **Afternoon Shift (14:00-22:00)**: Overlap coverage, good for cross-training
- **Night Shift (22:00-06:00)**: Reduced activity, can use fewer QAs
- **Flexible Shift**: Use for management and special projects

### Workload Guidelines
- **0-30%**: Light workload, capacity for additional assignments
- **30-60%**: Moderate workload, standard assignment level
- **60-80%**: High workload, approaching capacity
- **80-95%**: Very high workload, monitor closely
- **95%+**: Critical workload, immediate attention required

### Quality Considerations
- Match experienced QAs with complex teams
- Ensure adequate coverage for customer-facing teams
- Plan for QA development and skill building
- Regular review and adjustment of assignments

## Troubleshooting

### Common Issues and Solutions

#### Problem: Team shows 0% coverage despite having assigned QA
**Solution**: Check QA status - they may be marked as unavailable

#### Problem: Cannot assign QA to team
**Possible Causes**:
- QA is at maximum team capacity
- Team already has assigned QA
- System validation error

**Solutions**:
- Check QA current assignments
- Verify team assignment status
- Review system constraints

#### Problem: Workload calculations seem incorrect
**Check**:
- Team size accuracy
- QA assignment status
- Workload multipliers for team types

#### Problem: Assignment suggestions not appearing
**Verify**:
- Available QAs exist
- Unassigned teams exist
- No system conflicts

#### Problem: Data not saving
**Solutions**:
- Check browser localStorage permissions
- Clear browser cache and reload
- Export data as backup before troubleshooting

### Performance Optimization
- Regular cleanup of inactive assignments
- Periodic review of team sizes and structures
- Update QA skills and levels as personnel develop
- Monitor system performance during peak usage

### Data Management
- Regular exports for backup purposes
- Import/export for system migrations
- Clear understanding of data dependencies
- Maintain data consistency across operations

## Advanced Features

### Bulk Operations
- Auto-assign multiple teams at once
- Bulk update team information
- Mass QA skill updates

### Analytics and Insights
- Performance trend analysis
- Capacity planning tools
- Resource optimization suggestions
- Custom reporting capabilities

### Integration Considerations
- Export data for external HR systems
- API-ready data structure
- Standardized reporting formats
- Scalable architecture for growth

## Support and Maintenance

### Regular Maintenance Tasks
1. Review and update team information monthly
2. Update QA skills and certifications quarterly
3. Analyze performance metrics monthly
4. Backup system data weekly
5. Review assignment effectiveness quarterly

### System Updates
- Monitor browser compatibility
- Update sample data as needed
- Enhance features based on user feedback
- Maintain documentation currency

For additional support or feature requests, please refer to the system documentation or contact your system administrator.