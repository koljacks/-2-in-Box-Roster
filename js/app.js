// Main application logic and UI interactions

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    rosterManager.init();
});

// Tab navigation
function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(`${tabName}-tab`).classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
    
    // Update content for specific tabs
    if (tabName === 'reports') {
        generateReport();
    }
}

// Modal management
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'flex';
    
    // Reset form if it's a creation modal
    if (modalId === 'teamModal' && !rosterManager.currentEditId) {
        document.getElementById('teamForm').reset();
        rosterManager.currentEditType = null;
        rosterManager.currentEditId = null;
    }
    if (modalId === 'qaModal' && !rosterManager.currentEditId) {
        document.getElementById('qaForm').reset();
        rosterManager.currentEditType = null;
        rosterManager.currentEditId = null;
    }
    if (modalId === 'assignmentModal') {
        document.getElementById('assignmentForm').reset();
        rosterManager.updateAssignmentSelectors();
        document.getElementById('qaInfo').style.display = 'none';
        document.getElementById('teamInfo').style.display = 'none';
        document.getElementById('assignmentPreview').style.display = 'none';
    }
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
    rosterManager.currentEditType = null;
    rosterManager.currentEditId = null;
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
        rosterManager.currentEditType = null;
        rosterManager.currentEditId = null;
    }
});

// Dashboard update function
function updateDashboard() {
    const report = rosterData.generateCoverageReport();
    
    // Update stats
    document.getElementById('totalTeams').textContent = report.totalTeams;
    document.getElementById('coveredTeams').textContent = report.coveredTeams;
    document.getElementById('uncoveredTeams').textContent = report.uncoveredTeams;
    document.getElementById('coveragePercent').textContent = `${report.coveragePercentage}%`;
    
    // QA stats
    const totalQAs = rosterData.qaPersonnel.size;
    const availableQAs = Array.from(rosterData.qaPersonnel.values()).filter(qa => 
        qa.status === 'available' && qa.currentTeams.length < qa.maxTeams
    ).length;
    const maxCapacityQAs = Array.from(rosterData.qaPersonnel.values()).filter(qa => 
        qa.currentTeams.length >= qa.maxTeams
    ).length;
    
    document.getElementById('totalQAs').textContent = totalQAs;
    document.getElementById('availableQAs').textContent = availableQAs;
    document.getElementById('maxCapacityQAs').textContent = maxCapacityQAs;
    
    // Update coverage indicator color
    const coverageIndicator = document.getElementById('coveragePercent');
    const percentage = parseFloat(report.coveragePercentage);
    if (percentage >= 90) {
        coverageIndicator.className = 'coverage-good';
    } else if (percentage >= 70) {
        coverageIndicator.className = 'coverage-warning';
    } else {
        coverageIndicator.className = 'coverage-critical';
    }
}

// Render teams
function renderTeams() {
    const teamsGrid = document.getElementById('teamsGrid');
    teamsGrid.innerHTML = '';
    
    rosterData.teams.forEach((team, teamId) => {
        const assignedQA = team.assignedQA ? rosterData.qaPersonnel.get(team.assignedQA) : null;
        
        const teamCard = document.createElement('div');
        teamCard.className = 'team-card';
        teamCard.innerHTML = `
            <div class="card-header">
                <h3>${team.name}</h3>
                <div class="card-actions">
                    <button onclick="rosterManager.editTeam('${teamId}')" class="btn-icon" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="rosterManager.deleteTeam('${teamId}')" class="btn-icon btn-danger" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <div class="card-content">
                <div class="team-info">
                    <div class="info-item">
                        <span class="label">Type:</span>
                        <span class="value">${team.type}</span>
                    </div>
                    <div class="info-item">
                        <span class="label">Size:</span>
                        <span class="value">${team.size} members</span>
                    </div>
                    <div class="info-item">
                        <span class="label">Shift:</span>
                        <span class="value shift-${team.shift}">${capitalizeFirst(team.shift)}</span>
                    </div>
                    <div class="info-item">
                        <span class="label">Manager:</span>
                        <span class="value">${team.manager || 'Not assigned'}</span>
                    </div>
                </div>
                <div class="assignment-status ${team.assignedQA ? 'assigned' : 'unassigned'}">
                    ${team.assignedQA 
                        ? `<i class="fas fa-user-check"></i> Assigned to: <strong>${assignedQA.name}</strong>`
                        : '<i class="fas fa-user-times"></i> No QA assigned'
                    }
                </div>
                <div class="coverage-bar">
                    <div class="coverage-fill" style="width: ${team.coverage.current}%"></div>
                    <span class="coverage-text">${team.coverage.current}% Coverage</span>
                </div>
            </div>
        `;
        teamsGrid.appendChild(teamCard);
    });
}

// Render QA personnel
function renderQAPersonnel() {
    const qaGrid = document.getElementById('qaGrid');
    qaGrid.innerHTML = '';
    
    rosterData.qaPersonnel.forEach((qa, qaId) => {
        const qaCard = document.createElement('div');
        qaCard.className = 'qa-card';
        qaCard.innerHTML = `
            <div class="card-header">
                <h3>${qa.name}</h3>
                <div class="card-actions">
                    <button onclick="rosterManager.editQA('${qaId}')" class="btn-icon" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="rosterManager.deleteQA('${qaId}')" class="btn-icon btn-danger" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <div class="card-content">
                <div class="qa-info">
                    <div class="info-item">
                        <span class="label">Level:</span>
                        <span class="value">${qa.level}</span>
                    </div>
                    <div class="info-item">
                        <span class="label">Shift:</span>
                        <span class="value shift-${qa.shift}">${capitalizeFirst(qa.shift)}</span>
                    </div>
                    <div class="info-item">
                        <span class="label">Email:</span>
                        <span class="value">${qa.email || 'Not provided'}</span>
                    </div>
                </div>
                <div class="workload-section">
                    <div class="workload-header">
                        <span>Workload: ${qa.workload.current}%</span>
                        <span class="team-count">${qa.currentTeams.length}/${qa.maxTeams} teams</span>
                    </div>
                    <div class="workload-bar">
                        <div class="workload-fill" style="width: ${qa.workload.current}%"></div>
                    </div>
                </div>
                <div class="skills-section">
                    <div class="skills-label">Skills:</div>
                    <div class="skills-list">
                        ${qa.skills.length > 0 
                            ? qa.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')
                            : '<span class="no-skills">No skills specified</span>'
                        }
                    </div>
                </div>
                <div class="status-indicator ${qa.currentTeams.length >= qa.maxTeams ? 'at-capacity' : 'available'}">
                    ${qa.currentTeams.length >= qa.maxTeams 
                        ? '<i class="fas fa-exclamation-triangle"></i> At Capacity'
                        : '<i class="fas fa-check-circle"></i> Available'
                    }
                </div>
            </div>
        `;
        qaGrid.appendChild(qaCard);
    });
}

// Render assignments table
function renderAssignments() {
    const tableBody = document.getElementById('assignmentsTableBody');
    tableBody.innerHTML = '';
    
    rosterData.assignments.forEach((assignment, assignmentId) => {
        const qa = rosterData.qaPersonnel.get(assignment.qaId);
        const team = rosterData.teams.get(assignment.teamId);
        
        if (qa && team) {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <div class="qa-info">
                        <strong>${qa.name}</strong>
                        <small>${qa.level}</small>
                    </div>
                </td>
                <td>
                    <div class="team-info">
                        <strong>${team.name}</strong>
                        <small>${team.type} (${team.size} members)</small>
                    </div>
                </td>
                <td>
                    <span class="shift-badge shift-${assignment.shift}">
                        ${capitalizeFirst(assignment.shift)}
                    </span>
                </td>
                <td>
                    <div class="workload-display">
                        <span>${assignment.workload}%</span>
                        <div class="mini-workload-bar">
                            <div class="mini-workload-fill" style="width: ${assignment.workload}%"></div>
                        </div>
                    </div>
                </td>
                <td>${formatDate(assignment.assignedDate)}</td>
                <td>
                    <button onclick="rosterManager.removeAssignment('${assignment.qaId}', '${assignment.teamId}')" 
                            class="btn btn-sm btn-danger" title="Remove Assignment">
                        <i class="fas fa-unlink"></i>
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        }
    });
}

// Render current assignments for dashboard
function renderCurrentAssignments() {
    const container = document.getElementById('currentAssignments');
    container.innerHTML = '';
    
    if (rosterData.assignments.size === 0) {
        container.innerHTML = '<p class="no-data">No current assignments</p>';
        return;
    }
    
    rosterData.assignments.forEach((assignment, assignmentId) => {
        const qa = rosterData.qaPersonnel.get(assignment.qaId);
        const team = rosterData.teams.get(assignment.teamId);
        
        if (qa && team) {
            const assignmentItem = document.createElement('div');
            assignmentItem.className = 'assignment-item';
            assignmentItem.innerHTML = `
                <div class="assignment-info">
                    <span class="qa-name">${qa.name}</span>
                    <i class="fas fa-arrow-right"></i>
                    <span class="team-name">${team.name}</span>
                </div>
                <div class="assignment-details">
                    <span class="shift-info">${capitalizeFirst(assignment.shift)}</span>
                    <span class="workload-info">${assignment.workload}%</span>
                </div>
            `;
            container.appendChild(assignmentItem);
        }
    });
}

// Render alerts
function renderAlerts() {
    const alertsList = document.getElementById('alertsList');
    alertsList.innerHTML = '';
    
    const uncoveredTeams = rosterData.getUncoveredTeams();
    const overloadedQAs = Array.from(rosterData.qaPersonnel.values()).filter(qa => qa.workload.current > 80);
    
    if (uncoveredTeams.length === 0 && overloadedQAs.length === 0) {
        alertsList.innerHTML = '<p class="no-alerts"><i class="fas fa-check-circle"></i> All good! No alerts.</p>';
        return;
    }
    
    // Uncovered teams alerts
    uncoveredTeams.forEach(team => {
        const alert = document.createElement('div');
        alert.className = 'alert alert-warning';
        alert.innerHTML = `
            <i class="fas fa-exclamation-triangle"></i>
            <span>Team "${team.name}" has no QA coverage</span>
            <button onclick="openModal('assignmentModal')" class="btn btn-sm btn-primary">Assign QA</button>
        `;
        alertsList.appendChild(alert);
    });
    
    // Overloaded QAs alerts
    overloadedQAs.forEach(qa => {
        const alert = document.createElement('div');
        alert.className = 'alert alert-danger';
        alert.innerHTML = `
            <i class="fas fa-exclamation-circle"></i>
            <span>QA "${qa.name}" is overloaded (${qa.workload.current}% workload)</span>
        `;
        alertsList.appendChild(alert);
    });
}

// Generate and display reports
function generateReport() {
    const report = rosterData.generateCoverageReport();
    
    // Coverage report
    const coverageReport = document.getElementById('coverageReport');
    coverageReport.innerHTML = `
        <div class="report-stats">
            <div class="report-stat">
                <span class="stat-number">${report.totalTeams}</span>
                <span class="stat-label">Total Teams</span>
            </div>
            <div class="report-stat">
                <span class="stat-number">${report.coveredTeams}</span>
                <span class="stat-label">Covered</span>
            </div>
            <div class="report-stat">
                <span class="stat-number">${report.coveragePercentage}%</span>
                <span class="stat-label">Coverage Rate</span>
            </div>
        </div>
        <div class="coverage-chart">
            <div class="chart-bar">
                <div class="chart-fill" style="width: ${report.coveragePercentage}%"></div>
            </div>
        </div>
    `;
    
    // Utilization report
    const utilizationReport = document.getElementById('utilizationReport');
    if (report.qaUtilization.length > 0) {
        utilizationReport.innerHTML = report.qaUtilization.map(qa => `
            <div class="utilization-item">
                <div class="qa-name">${qa.name}</div>
                <div class="utilization-bar">
                    <div class="utilization-fill" style="width: ${qa.utilization}%"></div>
                    <span class="utilization-text">${qa.utilization}% (${qa.teams}/${qa.maxTeams} teams)</span>
                </div>
            </div>
        `).join('');
    } else {
        utilizationReport.innerHTML = '<p class="no-data">No QA personnel data available</p>';
    }
}

// Data export/import functions
function exportData() {
    const data = rosterData.exportData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `roster-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    rosterManager.showNotification('Data exported successfully', 'success');
}

function importData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = function(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const data = JSON.parse(e.target.result);
                    rosterData.importData(data);
                    rosterManager.renderAllSections();
                    updateDashboard();
                    rosterManager.showNotification('Data imported successfully', 'success');
                } catch (error) {
                    rosterManager.showNotification('Error importing data: ' + error.message, 'error');
                }
            };
            reader.readAsText(file);
        }
    };
    
    input.click();
}

// Utility functions
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString();
}

// Assign methods to rosterManager
rosterManager.updateDashboard = updateDashboard;
rosterManager.renderTeams = renderTeams;
rosterManager.renderQAPersonnel = renderQAPersonnel;
rosterManager.renderAssignments = renderAssignments;
rosterManager.renderCurrentAssignments = renderCurrentAssignments;
rosterManager.renderAlerts = renderAlerts;
rosterManager.openModal = openModal;
rosterManager.closeModal = closeModal;