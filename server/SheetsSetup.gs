/**
 * Google Sheets Setup Functions
 * Creates and configures all required sheets for the roster system
 */

/**
 * Setup Teams sheet
 */
function setupTeamsSheet(spreadsheet) {
  const sheet = spreadsheet.insertSheet('Teams');
  
  // Headers
  const headers = [
    'id',
    'name', 
    'type',
    'size',
    'shift',
    'location',
    'manager',
    'status',
    'createdAt',
    'assignedQA',
    'coverage'
  ];
  
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  
  // Format headers
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setBackground('#4285F4');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontWeight('bold');
  
  // Set column widths
  sheet.setColumnWidth(1, 200); // id
  sheet.setColumnWidth(2, 200); // name
  sheet.setColumnWidth(3, 150); // type
  sheet.setColumnWidth(4, 80);  // size
  sheet.setColumnWidth(5, 100); // shift
  sheet.setColumnWidth(6, 150); // location
  sheet.setColumnWidth(7, 150); // manager
  sheet.setColumnWidth(8, 100); // status
  sheet.setColumnWidth(9, 120); // createdAt
  sheet.setColumnWidth(10, 150); // assignedQA
  sheet.setColumnWidth(11, 100); // coverage
  
  // Data validation for type
  const typeValidation = SpreadsheetApp.newDataValidation()
    .requireValueInList(['Customer Service', 'Technical Support', 'Sales', 'Back Office', 'Quality Assurance', 'Training'])
    .build();
  sheet.getRange('C:C').setDataValidation(typeValidation);
  
  // Data validation for shift
  const shiftValidation = SpreadsheetApp.newDataValidation()
    .requireValueInList(['morning', 'afternoon', 'night'])
    .build();
  sheet.getRange('E:E').setDataValidation(shiftValidation);
  
  // Data validation for status
  const statusValidation = SpreadsheetApp.newDataValidation()
    .requireValueInList(['active', 'inactive'])
    .build();
  sheet.getRange('H:H').setDataValidation(statusValidation);
  
  // Conditional formatting for coverage
  const coverageRule = SpreadsheetApp.newConditionalFormatRule()
    .setRanges([sheet.getRange('K:K')])
    .whenNumberGreaterThan(0)
    .setBackground('#D9EAD3')
    .build();
    
  const noCoverageRule = SpreadsheetApp.newConditionalFormatRule()
    .setRanges([sheet.getRange('K:K')])
    .whenNumberEqualTo(0)
    .setBackground('#F4CCCC')
    .build();
    
  sheet.setConditionalFormatRules([coverageRule, noCoverageRule]);
  
  // Freeze header row
  sheet.setFrozenRows(1);
}

/**
 * Setup QA Personnel sheet
 */
function setupQASheet(spreadsheet) {
  const sheet = spreadsheet.insertSheet('QA_Personnel');
  
  // Headers
  const headers = [
    'id',
    'name',
    'level',
    'shift',
    'email',
    'phone',
    'skills',
    'maxTeams',
    'currentTeams',
    'status',
    'currentWorkload',
    'maxWorkload'
  ];
  
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  
  // Format headers
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setBackground('#34A853');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontWeight('bold');
  
  // Set column widths
  sheet.setColumnWidth(1, 200); // id
  sheet.setColumnWidth(2, 180); // name
  sheet.setColumnWidth(3, 120); // level
  sheet.setColumnWidth(4, 100); // shift
  sheet.setColumnWidth(5, 200); // email
  sheet.setColumnWidth(6, 120); // phone
  sheet.setColumnWidth(7, 250); // skills
  sheet.setColumnWidth(8, 80);  // maxTeams
  sheet.setColumnWidth(9, 200); // currentTeams
  sheet.setColumnWidth(10, 100); // status
  sheet.setColumnWidth(11, 120); // currentWorkload
  sheet.setColumnWidth(12, 100); // maxWorkload
  
  // Data validation for level
  const levelValidation = SpreadsheetApp.newDataValidation()
    .requireValueInList(['Junior QA', 'Senior QA', 'Lead QA', 'QA Manager'])
    .build();
  sheet.getRange('C:C').setDataValidation(levelValidation);
  
  // Data validation for shift
  const shiftValidation = SpreadsheetApp.newDataValidation()
    .requireValueInList(['morning', 'afternoon', 'night', 'flexible'])
    .build();
  sheet.getRange('D:D').setDataValidation(shiftValidation);
  
  // Data validation for status
  const statusValidation = SpreadsheetApp.newDataValidation()
    .requireValueInList(['available', 'unavailable'])
    .build();
  sheet.getRange('J:J').setDataValidation(statusValidation);
  
  // Conditional formatting for workload
  const lowWorkloadRule = SpreadsheetApp.newConditionalFormatRule()
    .setRanges([sheet.getRange('K:K')])
    .whenNumberLessThan(60)
    .setBackground('#D9EAD3')
    .build();
    
  const mediumWorkloadRule = SpreadsheetApp.newConditionalFormatRule()
    .setRanges([sheet.getRange('K:K')])
    .whenNumberBetween(60, 80)
    .setBackground('#FCE5CD')
    .build();
    
  const highWorkloadRule = SpreadsheetApp.newConditionalFormatRule()
    .setRanges([sheet.getRange('K:K')])
    .whenNumberGreaterThan(80)
    .setBackground('#F4CCCC')
    .build();
    
  sheet.setConditionalFormatRules([lowWorkloadRule, mediumWorkloadRule, highWorkloadRule]);
  
  // Freeze header row
  sheet.setFrozenRows(1);
}

/**
 * Setup Assignments sheet
 */
function setupAssignmentsSheet(spreadsheet) {
  const sheet = spreadsheet.insertSheet('Assignments');
  
  // Headers
  const headers = [
    'id',
    'qaId',
    'teamId',
    'assignedDate',
    'shift',
    'status',
    'workload',
    'priority'
  ];
  
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  
  // Format headers
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setBackground('#EA4335');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontWeight('bold');
  
  // Set column widths
  sheet.setColumnWidth(1, 250); // id
  sheet.setColumnWidth(2, 200); // qaId
  sheet.setColumnWidth(3, 200); // teamId
  sheet.setColumnWidth(4, 150); // assignedDate
  sheet.setColumnWidth(5, 100); // shift
  sheet.setColumnWidth(6, 100); // status
  sheet.setColumnWidth(7, 100); // workload
  sheet.setColumnWidth(8, 100); // priority
  
  // Data validation for shift
  const shiftValidation = SpreadsheetApp.newDataValidation()
    .requireValueInList(['morning', 'afternoon', 'night'])
    .build();
  sheet.getRange('E:E').setDataValidation(shiftValidation);
  
  // Data validation for status
  const statusValidation = SpreadsheetApp.newDataValidation()
    .requireValueInList(['active', 'inactive'])
    .build();
  sheet.getRange('F:F').setDataValidation(statusValidation);
  
  // Data validation for priority
  const priorityValidation = SpreadsheetApp.newDataValidation()
    .requireValueInList(['low', 'medium', 'high'])
    .build();
  sheet.getRange('H:H').setDataValidation(priorityValidation);
  
  // Freeze header row
  sheet.setFrozenRows(1);
}

/**
 * Setup Dashboard sheet
 */
function setupDashboardSheet(spreadsheet) {
  const sheet = spreadsheet.insertSheet('Dashboard');
  
  // Title
  sheet.getRange('A1').setValue('2-in-Box Roster System Dashboard');
  sheet.getRange('A1').setFontSize(16).setFontWeight('bold');
  sheet.getRange('A1:F1').merge();
  
  // Coverage Section
  sheet.getRange('A3').setValue('Team Coverage Overview');
  sheet.getRange('A3').setFontWeight('bold').setBackground('#E8F0FE');
  
  sheet.getRange('A4').setValue('Total Teams:');
  sheet.getRange('B4').setFormula('=COUNTA(Teams!B2:B)-COUNTBLANK(Teams!B2:B)');
  
  sheet.getRange('A5').setValue('Covered Teams:');
  sheet.getRange('B5').setFormula('=COUNTIF(Teams!J2:J,">")');
  
  sheet.getRange('A6').setValue('Coverage Percentage:');
  sheet.getRange('B6').setFormula('=IF(B4>0,B5/B4*100,0)');
  sheet.getRange('B6').setNumberFormat('0.0"%"');
  
  // QA Overview Section
  sheet.getRange('A8').setValue('QA Personnel Overview');
  sheet.getRange('A8').setFontWeight('bold').setBackground('#E8F0FE');
  
  sheet.getRange('A9').setValue('Total QAs:');
  sheet.getRange('B9').setFormula('=COUNTA(QA_Personnel!B2:B)-COUNTBLANK(QA_Personnel!B2:B)');
  
  sheet.getRange('A10').setValue('Available QAs:');
  sheet.getRange('B10').setFormula('=COUNTIF(QA_Personnel!J2:J,"available")');
  
  sheet.getRange('A11').setValue('Average Workload:');
  sheet.getRange('B11').setFormula('=AVERAGE(QA_Personnel!K2:K)');
  sheet.getRange('B11').setNumberFormat('0.0"%"');
  
  // Charts section placeholder
  sheet.getRange('D3').setValue('Charts and Analytics');
  sheet.getRange('D3').setFontWeight('bold').setBackground('#E8F0FE');
  
  sheet.getRange('D4').setValue('Coverage Trend Chart - To be added');
  sheet.getRange('D5').setValue('Workload Distribution Chart - To be added');
  sheet.getRange('D6').setValue('Shift Coverage Analysis - To be added');
  
  // Set column widths
  sheet.setColumnWidth(1, 200);
  sheet.setColumnWidth(2, 150);
  sheet.setColumnWidth(3, 50);
  sheet.setColumnWidth(4, 250);
}

/**
 * Setup Settings sheet
 */
function setupSettingsSheet(spreadsheet) {
  const sheet = spreadsheet.insertSheet('Settings');
  
  // Title
  sheet.getRange('A1').setValue('System Configuration');
  sheet.getRange('A1').setFontSize(14).setFontWeight('bold');
  
  // System Settings
  sheet.getRange('A3').setValue('System Settings');
  sheet.getRange('A3').setFontWeight('bold').setBackground('#FCE5CD');
  
  sheet.getRange('A4').setValue('Max Teams Per QA:');
  sheet.getRange('B4').setValue(3);
  
  sheet.getRange('A5').setValue('Auto Save Enabled:');
  sheet.getRange('B5').setValue('TRUE');
  
  sheet.getRange('A6').setValue('System Version:');
  sheet.getRange('B6').setValue('1.0.0');
  
  // Shift Definitions
  sheet.getRange('A8').setValue('Shift Definitions');
  sheet.getRange('A8').setFontWeight('bold').setBackground('#FCE5CD');
  
  const shiftHeaders = ['Shift', 'Start Time', 'End Time', 'Code'];
  sheet.getRange(9, 1, 1, shiftHeaders.length).setValues([shiftHeaders]);
  sheet.getRange(9, 1, 1, shiftHeaders.length).setFontWeight('bold');
  
  const shiftData = [
    ['morning', '06:00', '14:00', 'MS'],
    ['afternoon', '14:00', '22:00', 'AS'],
    ['night', '22:00', '06:00', 'NS']
  ];
  
  sheet.getRange(10, 1, shiftData.length, shiftData[0].length).setValues(shiftData);
  
  // Team Types
  sheet.getRange('A14').setValue('Team Types');
  sheet.getRange('A14').setFontWeight('bold').setBackground('#FCE5CD');
  
  const teamTypes = [
    'Customer Service',
    'Technical Support',
    'Sales',
    'Back Office',
    'Quality Assurance',
    'Training'
  ];
  
  teamTypes.forEach((type, index) => {
    sheet.getRange(15 + index, 1).setValue(type);
  });
  
  // QA Levels
  sheet.getRange('A22').setValue('QA Levels');
  sheet.getRange('A22').setFontWeight('bold').setBackground('#FCE5CD');
  
  const qaLevels = [
    'Junior QA',
    'Senior QA', 
    'Lead QA',
    'QA Manager'
  ];
  
  qaLevels.forEach((level, index) => {
    sheet.getRange(23 + index, 1).setValue(level);
  });
}

/**
 * Setup Logs sheet
 */
function setupLogsSheet(spreadsheet) {
  const sheet = spreadsheet.insertSheet('Logs');
  
  // Headers
  const headers = [
    'timestamp',
    'user',
    'action',
    'description'
  ];
  
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  
  // Format headers
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setBackground('#9AA0A6');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontWeight('bold');
  
  // Set column widths
  sheet.setColumnWidth(1, 180); // timestamp
  sheet.setColumnWidth(2, 200); // user
  sheet.setColumnWidth(3, 150); // action
  sheet.setColumnWidth(4, 400); // description
  
  // Freeze header row
  sheet.setFrozenRows(1);
  
  // Add initial log entry
  sheet.appendRow([
    new Date(),
    Session.getActiveUser().getEmail(),
    'System Setup',
    '2-in-Box Roster System initialized'
  ]);
}

/**
 * Initialize sample data
 */
function initializeSampleData(spreadsheet) {
  // Sample teams
  const teamsSheet = spreadsheet.getSheetByName('Teams');
  const sampleTeams = [
    [
      'team_sample_001',
      'Customer Support Alpha',
      'Customer Service',
      15,
      'morning',
      'Floor 2 - Zone A',
      'Sarah Johnson',
      'active',
      new Date(),
      '',
      0
    ],
    [
      'team_sample_002',
      'Technical Support Beta',
      'Technical Support',
      12,
      'afternoon',
      'Floor 3 - Zone B',
      'Michael Chen',
      'active',
      new Date(),
      '',
      0
    ],
    [
      'team_sample_003',
      'Sales Outbound Gamma',
      'Sales',
      20,
      'morning',
      'Floor 1 - Zone C',
      'Emily Rodriguez',
      'active',
      new Date(),
      '',
      0
    ],
    [
      'team_sample_004',
      'Back Office Processing',
      'Back Office',
      8,
      'night',
      'Floor 2 - Zone D',
      'David Kim',
      'active',
      new Date(),
      '',
      0
    ]
  ];
  
  teamsSheet.getRange(2, 1, sampleTeams.length, sampleTeams[0].length).setValues(sampleTeams);
  
  // Sample QA personnel
  const qaSheet = spreadsheet.getSheetByName('QA_Personnel');
  const sampleQAs = [
    [
      'qa_sample_001',
      'Alice Wilson',
      'Senior QA',
      'morning',
      'alice.wilson@company.com',
      '+1-555-0101',
      'Customer Service, Training, Process Improvement',
      3,
      '',
      'available',
      0,
      100
    ],
    [
      'qa_sample_002',
      'Bob Chen',
      'Lead QA',
      'afternoon',
      'bob.chen@company.com',
      '+1-555-0102',
      'Technical Support, Quality Assurance, Data Analysis',
      3,
      '',
      'available',
      0,
      100
    ],
    [
      'qa_sample_003',
      'Carol Martinez',
      'Senior QA',
      'night',
      'carol.martinez@company.com',
      '+1-555-0103',
      'Back Office, Process Auditing, Compliance',
      2,
      '',
      'available',
      0,
      100
    ],
    [
      'qa_sample_004',
      'Daniel Park',
      'QA Manager',
      'flexible',
      'daniel.park@company.com',
      '+1-555-0104',
      'Sales, Customer Service, Team Leadership, Performance Management',
      3,
      '',
      'available',
      0,
      100
    ]
  ];
  
  qaSheet.getRange(2, 1, sampleQAs.length, sampleQAs[0].length).setValues(sampleQAs);
}