/**
 * 2-in-Box Roster System - Google Apps Script Version
 * Main server-side code for BPO roster management
 * 
 * Author: AI Assistant
 * Version: 1.0.0
 */

// Global constants
const SPREADSHEET_ID = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
const MAX_TEAMS_PER_QA = 3;

/**
 * Main function to serve the web application
 */
function doGet(e) {
  const page = e.parameter.page || 'index';
  
  try {
    // Initialize spreadsheet if not exists
    if (!SPREADSHEET_ID) {
      return setupNewSpreadsheet();
    }
    
    // Serve the requested page
    switch (page) {
      case 'dashboard':
        return HtmlService.createTemplateFromFile('Dashboard').evaluate()
          .setTitle('2-in-Box Roster - Dashboard')
          .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
      
      default:
        return HtmlService.createTemplateFromFile('Index').evaluate()
          .setTitle('2-in-Box Roster System')
          .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
    }
  } catch (error) {
    console.error('Error in doGet:', error);
    return HtmlService.createHtmlOutput(`<h1>Error</h1><p>${error.message}</p>`);
  }
}

/**
 * Include function for HTML templates
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * Setup new spreadsheet with required sheets
 */
function setupNewSpreadsheet() {
  try {
    const spreadsheet = SpreadsheetApp.create('2-in-Box Roster System');
    const spreadsheetId = spreadsheet.getId();
    
    // Store spreadsheet ID for future use
    PropertiesService.getScriptProperties().setProperty('SPREADSHEET_ID', spreadsheetId);
    
    // Initialize sheets
    setupTeamsSheet(spreadsheet);
    setupQASheet(spreadsheet);
    setupAssignmentsSheet(spreadsheet);
    setupDashboardSheet(spreadsheet);
    setupSettingsSheet(spreadsheet);
    setupLogsSheet(spreadsheet);
    
    // Remove default sheet
    const defaultSheet = spreadsheet.getSheetByName('Sheet1');
    if (defaultSheet) {
      spreadsheet.deleteSheet(defaultSheet);
    }
    
    // Initialize with sample data
    initializeSampleData(spreadsheet);
    
    return HtmlService.createHtmlOutput(`
      <h1>Setup Complete!</h1>
      <p>Your 2-in-Box Roster System has been created.</p>
      <p><a href="${spreadsheet.getUrl()}" target="_blank">Open Spreadsheet</a></p>
      <p><a href="${ScriptApp.getService().getUrl()}">Return to Application</a></p>
    `);
  } catch (error) {
    console.error('Setup error:', error);
    return HtmlService.createHtmlOutput(`<h1>Setup Error</h1><p>${error.message}</p>`);
  }
}

/**
 * Get current spreadsheet instance
 */
function getSpreadsheet() {
  const id = SPREADSHEET_ID || PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (!id) {
    throw new Error('Spreadsheet not initialized. Please run setup first.');
  }
  return SpreadsheetApp.openById(id);
}

// ==================== API FUNCTIONS ====================

/**
 * Get all teams data
 */
function getTeams() {
  try {
    const spreadsheet = getSpreadsheet();
    const sheet = spreadsheet.getSheetByName('Teams');
    
    if (!sheet) {
      return { success: false, error: 'Teams sheet not found' };
    }
    
    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    const teams = [];
    
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      if (row[0]) { // Skip empty rows
        const team = {};
        headers.forEach((header, index) => {
          team[header] = row[index];
        });
        teams.push(team);
      }
    }
    
    return { success: true, data: teams };
  } catch (error) {
    console.error('Error getting teams:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Add new team
 */
function addTeam(teamData) {
  try {
    const spreadsheet = getSpreadsheet();
    const sheet = spreadsheet.getSheetByName('Teams');
    
    // Generate unique ID
    const id = 'team_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    
    // Prepare row data
    const rowData = [
      id,
      teamData.name,
      teamData.type,
      teamData.size,
      teamData.shift,
      teamData.location || '',
      teamData.manager || '',
      'active',
      new Date(),
      '', // assignedQA
      0   // coverage
    ];
    
    sheet.appendRow(rowData);
    logActivity('Team Added', `Team "${teamData.name}" created by ${Session.getActiveUser().getEmail()}`);
    
    return { success: true, data: { id: id, ...teamData } };
  } catch (error) {
    console.error('Error adding team:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Update team
 */
function updateTeam(teamId, teamData) {
  try {
    const spreadsheet = getSpreadsheet();
    const sheet = spreadsheet.getSheetByName('Teams');
    const data = sheet.getDataRange().getValues();
    
    // Find team row
    let rowIndex = -1;
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] === teamId) {
        rowIndex = i + 1; // Sheet rows are 1-indexed
        break;
      }
    }
    
    if (rowIndex === -1) {
      return { success: false, error: 'Team not found' };
    }
    
    // Update row data
    const rowData = [
      teamId,
      teamData.name,
      teamData.type,
      teamData.size,
      teamData.shift,
      teamData.location || '',
      teamData.manager || '',
      teamData.status || 'active',
      data[rowIndex - 1][8], // Keep original creation date
      data[rowIndex - 1][9], // Keep assigned QA
      data[rowIndex - 1][10] // Keep coverage
    ];
    
    sheet.getRange(rowIndex, 1, 1, rowData.length).setValues([rowData]);
    logActivity('Team Updated', `Team "${teamData.name}" updated by ${Session.getActiveUser().getEmail()}`);
    
    return { success: true, data: teamData };
  } catch (error) {
    console.error('Error updating team:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Delete team
 */
function deleteTeam(teamId) {
  try {
    const spreadsheet = getSpreadsheet();
    const sheet = spreadsheet.getSheetByName('Teams');
    const data = sheet.getDataRange().getValues();
    
    // Find and check if team has assignments
    let rowIndex = -1;
    let teamName = '';
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] === teamId) {
        rowIndex = i + 1;
        teamName = data[i][1];
        if (data[i][9]) { // Has assigned QA
          return { success: false, error: 'Cannot delete team with active QA assignment' };
        }
        break;
      }
    }
    
    if (rowIndex === -1) {
      return { success: false, error: 'Team not found' };
    }
    
    sheet.deleteRow(rowIndex);
    logActivity('Team Deleted', `Team "${teamName}" deleted by ${Session.getActiveUser().getEmail()}`);
    
    return { success: true };
  } catch (error) {
    console.error('Error deleting team:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get all QA personnel data
 */
function getQAPersonnel() {
  try {
    const spreadsheet = getSpreadsheet();
    const sheet = spreadsheet.getSheetByName('QA_Personnel');
    
    if (!sheet) {
      return { success: false, error: 'QA Personnel sheet not found' };
    }
    
    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    const qaList = [];
    
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      if (row[0]) { // Skip empty rows
        const qa = {};
        headers.forEach((header, index) => {
          if (header === 'skills') {
            qa[header] = row[index] ? row[index].split(',').map(s => s.trim()) : [];
          } else if (header === 'currentTeams') {
            qa[header] = row[index] ? row[index].split(',').map(s => s.trim()) : [];
          } else {
            qa[header] = row[index];
          }
        });
        qaList.push(qa);
      }
    }
    
    return { success: true, data: qaList };
  } catch (error) {
    console.error('Error getting QA personnel:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Add new QA personnel
 */
function addQA(qaData) {
  try {
    const spreadsheet = getSpreadsheet();
    const sheet = spreadsheet.getSheetByName('QA_Personnel');
    
    // Generate unique ID
    const id = 'qa_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    
    // Prepare row data
    const rowData = [
      id,
      qaData.name,
      qaData.level,
      qaData.shift,
      qaData.email || '',
      qaData.phone || '',
      Array.isArray(qaData.skills) ? qaData.skills.join(', ') : qaData.skills || '',
      qaData.maxTeams || 3,
      '', // currentTeams
      'available',
      0,  // currentWorkload
      100 // maxWorkload
    ];
    
    sheet.appendRow(rowData);
    logActivity('QA Added', `QA "${qaData.name}" created by ${Session.getActiveUser().getEmail()}`);
    
    return { success: true, data: { id: id, ...qaData } };
  } catch (error) {
    console.error('Error adding QA:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Create assignment between QA and team
 */
function createAssignment(qaId, teamId) {
  try {
    const spreadsheet = getSpreadsheet();
    
    // Validate assignment
    const validation = validateAssignment(qaId, teamId);
    if (!validation.success) {
      return validation;
    }
    
    // Create assignment record
    const assignmentSheet = spreadsheet.getSheetByName('Assignments');
    const assignmentId = 'assignment_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    
    const assignmentData = [
      assignmentId,
      qaId,
      teamId,
      new Date(),
      validation.data.shift,
      'active',
      validation.data.workload,
      validation.data.priority
    ];
    
    assignmentSheet.appendRow(assignmentData);
    
    // Update QA current teams
    updateQAAssignments(qaId, teamId, 'add');
    
    // Update team assignment
    updateTeamAssignment(teamId, qaId);
    
    logActivity('Assignment Created', 
      `QA ${validation.data.qaName} assigned to team ${validation.data.teamName} by ${Session.getActiveUser().getEmail()}`);
    
    return { success: true, data: { id: assignmentId } };
  } catch (error) {
    console.error('Error creating assignment:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Remove assignment
 */
function removeAssignment(qaId, teamId) {
  try {
    const spreadsheet = getSpreadsheet();
    
    // Remove from assignments sheet
    const assignmentSheet = spreadsheet.getSheetByName('Assignments');
    const assignmentData = assignmentSheet.getDataRange().getValues();
    
    let assignmentRowIndex = -1;
    for (let i = 1; i < assignmentData.length; i++) {
      if (assignmentData[i][1] === qaId && assignmentData[i][2] === teamId) {
        assignmentRowIndex = i + 1;
        break;
      }
    }
    
    if (assignmentRowIndex !== -1) {
      assignmentSheet.deleteRow(assignmentRowIndex);
    }
    
    // Update QA current teams
    updateQAAssignments(qaId, teamId, 'remove');
    
    // Update team assignment
    updateTeamAssignment(teamId, '');
    
    logActivity('Assignment Removed', 
      `Assignment between QA ${qaId} and team ${teamId} removed by ${Session.getActiveUser().getEmail()}`);
    
    return { success: true };
  } catch (error) {
    console.error('Error removing assignment:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get dashboard data
 */
function getDashboardData() {
  try {
    const teams = getTeams();
    const qaPersonnel = getQAPersonnel();
    
    if (!teams.success || !qaPersonnel.success) {
      return { success: false, error: 'Failed to load data' };
    }
    
    const totalTeams = teams.data.length;
    const coveredTeams = teams.data.filter(team => team.assignedQA).length;
    const uncoveredTeams = totalTeams - coveredTeams;
    const coveragePercentage = totalTeams > 0 ? (coveredTeams / totalTeams * 100).toFixed(1) : 0;
    
    const totalQAs = qaPersonnel.data.length;
    const availableQAs = qaPersonnel.data.filter(qa => 
      qa.status === 'available' && 
      (qa.currentTeams ? qa.currentTeams.length : 0) < (qa.maxTeams || 3)
    ).length;
    
    const maxCapacityQAs = qaPersonnel.data.filter(qa => 
      (qa.currentTeams ? qa.currentTeams.length : 0) >= (qa.maxTeams || 3)
    ).length;
    
    // Get uncovered teams for alerts
    const uncoveredTeamsList = teams.data.filter(team => !team.assignedQA);
    
    // Get overloaded QAs for alerts
    const overloadedQAs = qaPersonnel.data.filter(qa => (qa.currentWorkload || 0) > 80);
    
    return {
      success: true,
      data: {
        stats: {
          totalTeams,
          coveredTeams,
          uncoveredTeams,
          coveragePercentage,
          totalQAs,
          availableQAs,
          maxCapacityQAs
        },
        alerts: {
          uncoveredTeams: uncoveredTeamsList,
          overloadedQAs: overloadedQAs
        },
        assignments: getActiveAssignments().data || []
      }
    };
  } catch (error) {
    console.error('Error getting dashboard data:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get active assignments
 */
function getActiveAssignments() {
  try {
    const spreadsheet = getSpreadsheet();
    const sheet = spreadsheet.getSheetByName('Assignments');
    
    if (!sheet) {
      return { success: false, error: 'Assignments sheet not found' };
    }
    
    const data = sheet.getDataRange().getValues();
    const assignments = [];
    
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      if (row[0] && row[5] === 'active') { // Active assignments only
        assignments.push({
          id: row[0],
          qaId: row[1],
          teamId: row[2],
          assignedDate: row[3],
          shift: row[4],
          status: row[5],
          workload: row[6],
          priority: row[7]
        });
      }
    }
    
    return { success: true, data: assignments };
  } catch (error) {
    console.error('Error getting assignments:', error);
    return { success: false, error: error.message };
  }
}

// ==================== HELPER FUNCTIONS ====================

/**
 * Validate assignment before creating
 */
function validateAssignment(qaId, teamId) {
  try {
    const spreadsheet = getSpreadsheet();
    
    // Get QA and team data
    const qaData = getQAPersonnel();
    const teamData = getTeams();
    
    if (!qaData.success || !teamData.success) {
      return { success: false, error: 'Failed to load data for validation' };
    }
    
    const qa = qaData.data.find(q => q.id === qaId);
    const team = teamData.data.find(t => t.id === teamId);
    
    if (!qa) {
      return { success: false, error: 'QA not found' };
    }
    
    if (!team) {
      return { success: false, error: 'Team not found' };
    }
    
    // Check if QA is at capacity
    const currentTeams = qa.currentTeams ? qa.currentTeams.length : 0;
    if (currentTeams >= (qa.maxTeams || 3)) {
      return { success: false, error: `QA ${qa.name} has reached maximum team limit` };
    }
    
    // Check if team already has assignment
    if (team.assignedQA) {
      return { success: false, error: `Team ${team.name} already has QA assigned` };
    }
    
    // Calculate workload
    const workload = calculateWorkload(team.size);
    const priority = team.type === 'Customer Service' ? 'high' : 'medium';
    
    return {
      success: true,
      data: {
        qaName: qa.name,
        teamName: team.name,
        shift: team.shift,
        workload: workload,
        priority: priority
      }
    };
  } catch (error) {
    console.error('Error validating assignment:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Calculate workload based on team size
 */
function calculateWorkload(teamSize) {
  const baseLoad = teamSize * 2; // Base 2% per team member
  return Math.min(baseLoad, 100);
}

/**
 * Update QA assignments
 */
function updateQAAssignments(qaId, teamId, action) {
  const spreadsheet = getSpreadsheet();
  const sheet = spreadsheet.getSheetByName('QA_Personnel');
  const data = sheet.getDataRange().getValues();
  
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === qaId) {
      const currentTeamsStr = data[i][8] || '';
      let currentTeams = currentTeamsStr ? currentTeamsStr.split(',').map(s => s.trim()) : [];
      
      if (action === 'add') {
        if (!currentTeams.includes(teamId)) {
          currentTeams.push(teamId);
        }
      } else if (action === 'remove') {
        currentTeams = currentTeams.filter(id => id !== teamId);
      }
      
      // Update current teams and workload
      const newTeamsStr = currentTeams.join(', ');
      const newWorkload = calculateTotalWorkload(currentTeams);
      
      sheet.getRange(i + 1, 9).setValue(newTeamsStr); // currentTeams column
      sheet.getRange(i + 1, 11).setValue(newWorkload); // currentWorkload column
      break;
    }
  }
}

/**
 * Calculate total workload for QA
 */
function calculateTotalWorkload(teamIds) {
  if (!teamIds || teamIds.length === 0) return 0;
  
  const teams = getTeams();
  if (!teams.success) return 0;
  
  let totalWorkload = 0;
  teamIds.forEach(teamId => {
    const team = teams.data.find(t => t.id === teamId);
    if (team) {
      totalWorkload += calculateWorkload(team.size);
    }
  });
  
  return Math.min(totalWorkload, 100);
}

/**
 * Update team assignment
 */
function updateTeamAssignment(teamId, qaId) {
  const spreadsheet = getSpreadsheet();
  const sheet = spreadsheet.getSheetByName('Teams');
  const data = sheet.getDataRange().getValues();
  
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === teamId) {
      const coverage = qaId ? 100 : 0;
      sheet.getRange(i + 1, 10).setValue(qaId); // assignedQA column
      sheet.getRange(i + 1, 11).setValue(coverage); // coverage column
      break;
    }
  }
}

/**
 * Log activity to logs sheet
 */
function logActivity(action, description) {
  try {
    const spreadsheet = getSpreadsheet();
    const sheet = spreadsheet.getSheetByName('Logs');
    
    if (sheet) {
      sheet.appendRow([
        new Date(),
        Session.getActiveUser().getEmail(),
        action,
        description
      ]);
    }
  } catch (error) {
    console.error('Error logging activity:', error);
  }
}