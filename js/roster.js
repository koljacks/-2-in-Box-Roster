// Roster management functions for 2-in-Box System

class RosterManager {
    constructor() {
        this.data = rosterData;
        this.currentEditId = null;
        this.currentEditType = null;
    }

    // Initialize the application
    init() {
        this.loadStoredData();
        this.setupEventListeners();
        this.updateDashboard();
        this.renderAllSections();
    }

    // Load data from localStorage if available
    loadStoredData() {
        if (!this.data.loadFromStorage()) {
            console.log('No stored data found, using default data');
        }
    }

    // Setup event listeners
    setupEventListeners() {
        // Team form submission
        document.getElementById('teamForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleTeamSubmission();
        });

        // QA form submission
        document.getElementById('qaForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleQASubmission();
        });

        // Assignment form submission
        document.getElementById('assignmentForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleAssignmentSubmission();
        });

        // Assignment form change handlers
        document.getElementById('assignQA').addEventListener('change', (e) => {
            this.updateQAInfo(e.target.value);
            this.updateAssignmentPreview();
        });

        document.getElementById('assignTeam').addEventListener('change', (e) => {
            this.updateTeamInfo(e.target.value);
            this.updateAssignmentPreview();
        });

        // Auto-save data on changes
        document.addEventListener('dataChanged', () => {
            this.data.saveToStorage();
            this.updateDashboard();
        });
    }

    // Handle team form submission
    handleTeamSubmission() {
        const formData = new FormData(document.getElementById('teamForm'));
        const teamData = Object.fromEntries(formData.entries());

        try {
            if (this.currentEditType === 'team' && this.currentEditId) {
                // Update existing team
                const team = this.data.teams.get(this.currentEditId);
                if (team) {
                    Object.assign(team, teamData);
                    this.showNotification('Team updated successfully', 'success');
                }
            } else {
                // Create new team
                teamData.size = parseInt(teamData.size);
                this.data.createTeam(teamData);
                this.showNotification('Team created successfully', 'success');
            }

            this.closeModal('teamModal');
            this.renderTeams();
            this.updateAssignmentSelectors();
            this.triggerDataChanged();

        } catch (error) {
            this.showNotification(error.message, 'error');
        }
    }

    // Handle QA form submission
    handleQASubmission() {
        const formData = new FormData(document.getElementById('qaForm'));
        const qaData = Object.fromEntries(formData.entries());

        try {
            if (this.currentEditType === 'qa' && this.currentEditId) {
                // Update existing QA
                const qa = this.data.qaPersonnel.get(this.currentEditId);
                if (qa) {
                    qaData.maxTeams = parseInt(qaData.maxTeams);
                    qaData.skills = qaData.skills ? qaData.skills.split(',').map(s => s.trim()) : [];
                    Object.assign(qa, qaData);
                    this.showNotification('QA personnel updated successfully', 'success');
                }
            } else {
                // Create new QA
                qaData.maxTeams = parseInt(qaData.maxTeams);
                qaData.skills = qaData.skills ? qaData.skills.split(',').map(s => s.trim()) : [];
                this.data.createQA(qaData);
                this.showNotification('QA personnel created successfully', 'success');
            }

            this.closeModal('qaModal');
            this.renderQAPersonnel();
            this.updateAssignmentSelectors();
            this.triggerDataChanged();

        } catch (error) {
            this.showNotification(error.message, 'error');
        }
    }

    // Handle assignment form submission
    handleAssignmentSubmission() {
        const formData = new FormData(document.getElementById('assignmentForm'));
        const qaId = formData.get('qaId');
        const teamId = formData.get('teamId');

        if (!qaId || !teamId) {
            this.showNotification('Please select both QA and Team', 'error');
            return;
        }

        try {
            this.data.assignQAToTeam(qaId, teamId);
            this.showNotification('Assignment created successfully', 'success');
            this.closeModal('assignmentModal');
            this.renderAllSections();
            this.triggerDataChanged();

        } catch (error) {
            this.showNotification(error.message, 'error');
        }
    }

    // Update QA info in assignment form
    updateQAInfo(qaId) {
        const qaInfoDiv = document.getElementById('qaInfo');
        const workloadSpan = document.getElementById('qaCurrentWorkload');
        const teamsSpan = document.getElementById('qaCurrentTeams');

        if (qaId) {
            const qa = this.data.qaPersonnel.get(qaId);
            if (qa) {
                workloadSpan.textContent = qa.workload.current;
                teamsSpan.textContent = qa.currentTeams.length;
                qaInfoDiv.style.display = 'block';
            }
        } else {
            qaInfoDiv.style.display = 'none';
        }
    }

    // Update team info in assignment form
    updateTeamInfo(teamId) {
        const teamInfoDiv = document.getElementById('teamInfo');
        const shiftSpan = document.getElementById('teamShiftInfo');
        const sizeSpan = document.getElementById('teamSizeInfo');

        if (teamId) {
            const team = this.data.teams.get(teamId);
            if (team) {
                shiftSpan.textContent = team.shift;
                sizeSpan.textContent = team.size;
                teamInfoDiv.style.display = 'block';
            }
        } else {
            teamInfoDiv.style.display = 'none';
        }
    }

    // Update assignment preview
    updateAssignmentPreview() {
        const qaId = document.getElementById('assignQA').value;
        const teamId = document.getElementById('assignTeam').value;
        const previewDiv = document.getElementById('assignmentPreview');

        if (qaId && teamId) {
            const qa = this.data.qaPersonnel.get(qaId);
            const team = this.data.teams.get(teamId);

            if (qa && team) {
                const workloadIncrease = this.data.calculateWorkload(team.size);
                const shiftMatch = qa.shift === team.shift || qa.shift === 'flexible';

                document.getElementById('previewWorkload').textContent = `+${workloadIncrease}%`;
                document.getElementById('previewShiftMatch').textContent = shiftMatch ? 'Yes' : 'No';
                document.getElementById('previewShiftMatch').className = shiftMatch ? 'text-success' : 'text-warning';

                previewDiv.style.display = 'block';
            }
        } else {
            previewDiv.style.display = 'none';
        }
    }

    // Update assignment selectors (QA and Team dropdowns)
    updateAssignmentSelectors() {
        const qaSelect = document.getElementById('assignQA');
        const teamSelect = document.getElementById('assignTeam');

        // Clear existing options
        qaSelect.innerHTML = '<option value="">Select QA Personnel</option>';
        teamSelect.innerHTML = '<option value="">Select Team</option>';

        // Populate QA options (available QAs only)
        this.data.qaPersonnel.forEach((qa, qaId) => {
            if (qa.status === 'available' && qa.currentTeams.length < qa.maxTeams) {
                const option = document.createElement('option');
                option.value = qaId;
                option.textContent = `${qa.name} (${qa.level}) - ${qa.currentTeams.length}/${qa.maxTeams} teams`;
                qaSelect.appendChild(option);
            }
        });

        // Populate team options (unassigned teams only)
        this.data.teams.forEach((team, teamId) => {
            if (!team.assignedQA && team.status === 'active') {
                const option = document.createElement('option');
                option.value = teamId;
                option.textContent = `${team.name} (${team.shift} shift)`;
                teamSelect.appendChild(option);
            }
        });
    }

    // Remove assignment
    removeAssignment(qaId, teamId) {
        if (confirm('Are you sure you want to remove this assignment?')) {
            try {
                this.data.removeAssignment(qaId, teamId);
                this.showNotification('Assignment removed successfully', 'success');
                this.renderAllSections();
                this.triggerDataChanged();
            } catch (error) {
                this.showNotification(error.message, 'error');
            }
        }
    }

    // Delete team
    deleteTeam(teamId) {
        const team = this.data.teams.get(teamId);
        if (!team) return;

        if (team.assignedQA) {
            this.showNotification('Cannot delete team with active QA assignment', 'error');
            return;
        }

        if (confirm(`Are you sure you want to delete team "${team.name}"?`)) {
            this.data.teams.delete(teamId);
            this.showNotification('Team deleted successfully', 'success');
            this.renderTeams();
            this.updateAssignmentSelectors();
            this.triggerDataChanged();
        }
    }

    // Delete QA
    deleteQA(qaId) {
        const qa = this.data.qaPersonnel.get(qaId);
        if (!qa) return;

        if (qa.currentTeams.length > 0) {
            this.showNotification('Cannot delete QA with active team assignments', 'error');
            return;
        }

        if (confirm(`Are you sure you want to delete QA "${qa.name}"?`)) {
            this.data.qaPersonnel.delete(qaId);
            this.showNotification('QA personnel deleted successfully', 'success');
            this.renderQAPersonnel();
            this.updateAssignmentSelectors();
            this.triggerDataChanged();
        }
    }

    // Edit team
    editTeam(teamId) {
        const team = this.data.teams.get(teamId);
        if (!team) return;

        this.currentEditType = 'team';
        this.currentEditId = teamId;

        // Populate form
        document.getElementById('teamName').value = team.name;
        document.getElementById('teamType').value = team.type;
        document.getElementById('teamSize').value = team.size;
        document.getElementById('teamShift').value = team.shift;
        document.getElementById('teamManager').value = team.manager || '';
        document.getElementById('teamLocation').value = team.location || '';

        this.openModal('teamModal');
    }

    // Edit QA
    editQA(qaId) {
        const qa = this.data.qaPersonnel.get(qaId);
        if (!qa) return;

        this.currentEditType = 'qa';
        this.currentEditId = qaId;

        // Populate form
        document.getElementById('qaName').value = qa.name;
        document.getElementById('qaLevel').value = qa.level;
        document.getElementById('qaShift').value = qa.shift;
        document.getElementById('qaEmail').value = qa.email || '';
        document.getElementById('qaMaxTeams').value = qa.maxTeams;
        document.getElementById('qaSkills').value = qa.skills.join(', ');

        this.openModal('qaModal');
    }

    // Trigger data changed event
    triggerDataChanged() {
        document.dispatchEvent(new CustomEvent('dataChanged'));
    }

    // Show notification
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button onclick="this.parentElement.remove()">&times;</button>
        `;

        // Add to document
        document.body.appendChild(notification);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }

    // Render all sections
    renderAllSections() {
        this.renderTeams();
        this.renderQAPersonnel();
        this.renderAssignments();
        this.renderCurrentAssignments();
        this.renderAlerts();
        this.updateAssignmentSelectors();
    }
}

// Global roster manager instance
const rosterManager = new RosterManager();