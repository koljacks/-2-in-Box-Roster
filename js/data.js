// Data models and storage for 2-in-Box Roster System

class RosterData {
    constructor() {
        this.teams = new Map();
        this.qaPersonnel = new Map();
        this.assignments = new Map();
        this.shifts = new Map();
        this.loadDefaultData();
    }

    // Team Management
    createTeam(teamData) {
        const team = {
            id: teamData.id || this.generateId('team'),
            name: teamData.name,
            type: teamData.type,
            size: teamData.size || 10,
            shift: teamData.shift,
            location: teamData.location || 'Main Floor',
            manager: teamData.manager || '',
            status: teamData.status || 'active',
            createdAt: new Date().toISOString(),
            assignedQA: null,
            coverage: {
                required: 100,
                current: 0
            }
        };
        this.teams.set(team.id, team);
        return team;
    }

    // QA Personnel Management
    createQA(qaData) {
        const qa = {
            id: qaData.id || this.generateId('qa'),
            name: qaData.name,
            level: qaData.level,
            shift: qaData.shift,
            email: qaData.email || '',
            phone: qaData.phone || '',
            skills: qaData.skills || [],
            maxTeams: qaData.maxTeams || 3,
            currentTeams: [],
            status: qaData.status || 'available',
            workload: {
                current: 0,
                maximum: 100
            },
            performance: {
                rating: qaData.rating || 0,
                feedback: []
            }
        };
        this.qaPersonnel.set(qa.id, qa);
        return qa;
    }

    // Assignment Management
    assignQAToTeam(qaId, teamId) {
        const qa = this.qaPersonnel.get(qaId);
        const team = this.teams.get(teamId);

        if (!qa || !team) {
            throw new Error('QA or Team not found');
        }

        if (qa.currentTeams.length >= qa.maxTeams) {
            throw new Error(`QA ${qa.name} has reached maximum team limit (${qa.maxTeams})`);
        }

        if (team.assignedQA) {
            throw new Error(`Team ${team.name} already has QA assigned`);
        }

        // Check shift compatibility
        if (qa.shift !== team.shift) {
            console.warn(`Shift mismatch: QA ${qa.name} (${qa.shift}) assigned to team ${team.name} (${team.shift})`);
        }

        const assignment = {
            id: this.generateId('assignment'),
            qaId: qaId,
            teamId: teamId,
            assignedDate: new Date().toISOString(),
            shift: team.shift,
            status: 'active',
            workload: this.calculateWorkload(team.size),
            priority: team.type === 'Customer Service' ? 'high' : 'medium'
        };

        this.assignments.set(assignment.id, assignment);
        qa.currentTeams.push(teamId);
        team.assignedQA = qaId;
        
        this.updateWorkload(qaId);
        this.updateCoverage(teamId);

        return assignment;
    }

    // Remove assignment
    removeAssignment(qaId, teamId) {
        const qa = this.qaPersonnel.get(qaId);
        const team = this.teams.get(teamId);

        if (qa) {
            qa.currentTeams = qa.currentTeams.filter(id => id !== teamId);
            this.updateWorkload(qaId);
        }

        if (team) {
            team.assignedQA = null;
            this.updateCoverage(teamId);
        }

        // Find and remove assignment record
        for (let [assignmentId, assignment] of this.assignments) {
            if (assignment.qaId === qaId && assignment.teamId === teamId) {
                this.assignments.delete(assignmentId);
                break;
            }
        }
    }

    // Calculate workload based on team size and complexity
    calculateWorkload(teamSize) {
        const baseLoad = teamSize * 2; // Base 2% per team member
        return Math.min(baseLoad, 100);
    }

    // Update QA workload
    updateWorkload(qaId) {
        const qa = this.qaPersonnel.get(qaId);
        if (!qa) return;

        let totalWorkload = 0;
        qa.currentTeams.forEach(teamId => {
            const team = this.teams.get(teamId);
            if (team) {
                totalWorkload += this.calculateWorkload(team.size);
            }
        });

        qa.workload.current = Math.min(totalWorkload, qa.workload.maximum);
    }

    // Update team coverage
    updateCoverage(teamId) {
        const team = this.teams.get(teamId);
        if (!team) return;

        if (team.assignedQA) {
            const qa = this.qaPersonnel.get(team.assignedQA);
            if (qa && qa.status === 'available') {
                team.coverage.current = 100;
            } else {
                team.coverage.current = 50; // Partial coverage
            }
        } else {
            team.coverage.current = 0;
        }
    }

    // Get available QAs for a team
    getAvailableQAs(teamId) {
        const team = this.teams.get(teamId);
        if (!team) return [];

        return Array.from(this.qaPersonnel.values()).filter(qa => {
            return qa.status === 'available' &&
                   qa.currentTeams.length < qa.maxTeams &&
                   (qa.shift === team.shift || qa.shift === 'flexible');
        });
    }

    // Get teams without QA coverage
    getUncoveredTeams() {
        return Array.from(this.teams.values()).filter(team => 
            !team.assignedQA && team.status === 'active'
        );
    }

    // Generate coverage report
    generateCoverageReport() {
        const totalTeams = this.teams.size;
        const coveredTeams = Array.from(this.teams.values()).filter(team => team.assignedQA).length;
        const coveragePercentage = totalTeams > 0 ? (coveredTeams / totalTeams * 100).toFixed(1) : 0;

        const qaUtilization = Array.from(this.qaPersonnel.values()).map(qa => ({
            name: qa.name,
            utilization: qa.workload.current,
            teams: qa.currentTeams.length,
            maxTeams: qa.maxTeams
        }));

        return {
            totalTeams,
            coveredTeams,
            uncoveredTeams: totalTeams - coveredTeams,
            coveragePercentage,
            qaUtilization,
            timestamp: new Date().toISOString()
        };
    }

    // Utility functions
    generateId(prefix) {
        return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    loadDefaultData() {
        // Load comprehensive sample data for demonstration
        this.loadSampleData();
    }

    // Load sample data from JSON (simulated)
    loadSampleData() {
        const sampleData = {
            teams: [
                {
                    name: 'Customer Support Alpha',
                    type: 'Customer Service',
                    size: 15,
                    shift: 'morning',
                    location: 'Floor 2 - Zone A',
                    manager: 'Sarah Johnson'
                },
                {
                    name: 'Technical Support Beta',
                    type: 'Technical Support', 
                    size: 12,
                    shift: 'afternoon',
                    location: 'Floor 3 - Zone B',
                    manager: 'Michael Chen'
                },
                {
                    name: 'Sales Outbound Gamma',
                    type: 'Sales',
                    size: 20,
                    shift: 'morning',
                    location: 'Floor 1 - Zone C',
                    manager: 'Emily Rodriguez'
                },
                {
                    name: 'Back Office Processing',
                    type: 'Back Office',
                    size: 8,
                    shift: 'night',
                    location: 'Floor 2 - Zone D',
                    manager: 'David Kim'
                },
                {
                    name: 'Customer Support Bravo',
                    type: 'Customer Service',
                    size: 18,
                    shift: 'afternoon',
                    location: 'Floor 2 - Zone A',
                    manager: 'Lisa Thompson'
                }
            ],
            qaPersonnel: [
                {
                    name: 'Alice Wilson',
                    level: 'Senior QA',
                    shift: 'morning',
                    email: 'alice.wilson@company.com',
                    phone: '+1-555-0101',
                    skills: ['Customer Service', 'Training', 'Process Improvement']
                },
                {
                    name: 'Bob Chen',
                    level: 'Lead QA',
                    shift: 'afternoon', 
                    email: 'bob.chen@company.com',
                    phone: '+1-555-0102',
                    skills: ['Technical Support', 'Quality Assurance', 'Data Analysis']
                },
                {
                    name: 'Carol Martinez',
                    level: 'Senior QA',
                    shift: 'night',
                    email: 'carol.martinez@company.com',
                    phone: '+1-555-0103',
                    skills: ['Back Office', 'Process Auditing', 'Compliance'],
                    maxTeams: 2
                },
                {
                    name: 'Daniel Park',
                    level: 'QA Manager',
                    shift: 'flexible',
                    email: 'daniel.park@company.com',
                    phone: '+1-555-0104',
                    skills: ['Sales', 'Customer Service', 'Team Leadership', 'Performance Management']
                },
                {
                    name: 'Emma Foster',
                    level: 'Junior QA',
                    shift: 'morning',
                    email: 'emma.foster@company.com',
                    phone: '+1-555-0105',
                    skills: ['Customer Service', 'Basic Quality Assurance'],
                    maxTeams: 2
                }
            ]
        };

        // Create teams
        sampleData.teams.forEach(teamData => {
            this.createTeam(teamData);
        });

        // Create QA personnel
        sampleData.qaPersonnel.forEach(qaData => {
            this.createQA(qaData);
        });
    }

    // Data export/import
    exportData() {
        return {
            teams: Array.from(this.teams.entries()),
            qaPersonnel: Array.from(this.qaPersonnel.entries()),
            assignments: Array.from(this.assignments.entries()),
            exportDate: new Date().toISOString()
        };
    }

    importData(data) {
        if (data.teams) {
            this.teams = new Map(data.teams);
        }
        if (data.qaPersonnel) {
            this.qaPersonnel = new Map(data.qaPersonnel);
        }
        if (data.assignments) {
            this.assignments = new Map(data.assignments);
        }
    }

    // Template and configuration management
    getTeamTemplate(teamType) {
        const templates = {
            'Customer Service': {
                size: 15,
                workloadMultiplier: 1.0,
                recommendedQALevel: ['Senior QA', 'Lead QA'],
                defaultSkills: ['Communication', 'Problem Solving', 'Product Knowledge']
            },
            'Technical Support': {
                size: 12,
                workloadMultiplier: 1.2,
                recommendedQALevel: ['Senior QA', 'Lead QA'],
                defaultSkills: ['Technical Troubleshooting', 'System Knowledge', 'Documentation']
            },
            'Sales': {
                size: 18,
                workloadMultiplier: 0.8,
                recommendedQALevel: ['Senior QA', 'QA Manager'],
                defaultSkills: ['Sales Techniques', 'Product Knowledge', 'CRM Systems']
            },
            'Back Office': {
                size: 10,
                workloadMultiplier: 0.6,
                recommendedQALevel: ['Junior QA', 'Senior QA'],
                defaultSkills: ['Data Processing', 'Administrative Tasks', 'Documentation']
            },
            'Quality Assurance': {
                size: 8,
                workloadMultiplier: 1.5,
                recommendedQALevel: ['Lead QA', 'QA Manager'],
                defaultSkills: ['Quality Control', 'Process Improvement', 'Analytics']
            },
            'Training': {
                size: 6,
                workloadMultiplier: 1.1,
                recommendedQALevel: ['Senior QA', 'QA Manager'],
                defaultSkills: ['Training Delivery', 'Curriculum Development', 'Assessment']
            }
        };
        return templates[teamType] || templates['Customer Service'];
    }

    getQATemplate(level) {
        const templates = {
            'Junior QA': {
                maxTeams: 2,
                workloadCapacity: 60,
                recommendedSkills: ['Basic Quality Assurance', 'Communication', 'Learning Agility']
            },
            'Senior QA': {
                maxTeams: 3,
                workloadCapacity: 85,
                recommendedSkills: ['Advanced Quality Assurance', 'Process Improvement', 'Training']
            },
            'Lead QA': {
                maxTeams: 3,
                workloadCapacity: 90,
                recommendedSkills: ['Quality Leadership', 'Process Design', 'Performance Management']
            },
            'QA Manager': {
                maxTeams: 3,
                workloadCapacity: 100,
                recommendedSkills: ['Team Management', 'Strategic Planning', 'Cross-functional Leadership']
            }
        };
        return templates[level] || templates['Senior QA'];
    }

    // Auto-assignment suggestions
    suggestQAForTeam(teamId) {
        const team = this.teams.get(teamId);
        if (!team) return [];

        const availableQAs = this.getAvailableQAs(teamId);
        
        // Score QAs based on various factors
        const scoredQAs = availableQAs.map(qa => {
            let score = 0;
            
            // Shift compatibility (30 points max)
            if (qa.shift === team.shift) score += 30;
            else if (qa.shift === 'flexible') score += 25;
            else score += 0;
            
            // Workload availability (25 points max)
            const availableCapacity = 100 - qa.workload.current;
            score += (availableCapacity / 100) * 25;
            
            // Skill matching (25 points max)
            const teamTemplate = this.getTeamTemplate(team.type);
            const matchingSkills = qa.skills.filter(skill => 
                teamTemplate.defaultSkills.some(teamSkill => 
                    skill.toLowerCase().includes(teamSkill.toLowerCase()) ||
                    teamSkill.toLowerCase().includes(skill.toLowerCase())
                )
            );
            score += (matchingSkills.length / Math.max(teamTemplate.defaultSkills.length, 1)) * 25;
            
            // Experience level match (20 points max)
            if (teamTemplate.recommendedQALevel.includes(qa.level)) {
                score += 20;
            }
            
            return { qa, score };
        });
        
        // Sort by score descending and return top suggestions
        return scoredQAs
            .sort((a, b) => b.score - a.score)
            .slice(0, 3)
            .map(item => ({
                ...item.qa,
                matchScore: Math.round(item.score),
                recommendation: this.getRecommendationText(item.score)
            }));
    }

    getRecommendationText(score) {
        if (score >= 80) return 'Excellent Match';
        if (score >= 60) return 'Good Match';
        if (score >= 40) return 'Fair Match';
        return 'Poor Match';
    }

    // Bulk assignment operations
    autoAssignAvailableQAs() {
        const unassignedTeams = this.getUncoveredTeams();
        const assignments = [];
        
        unassignedTeams.forEach(team => {
            const suggestions = this.suggestQAForTeam(team.id);
            if (suggestions.length > 0 && suggestions[0].matchScore >= 60) {
                try {
                    const assignment = this.assignQAToTeam(suggestions[0].id, team.id);
                    assignments.push({
                        qa: suggestions[0],
                        team: team,
                        assignment: assignment,
                        matchScore: suggestions[0].matchScore
                    });
                } catch (error) {
                    console.warn(`Auto-assignment failed for ${team.name}: ${error.message}`);
                }
            }
        });
        
        return assignments;
    }

    // Performance and analytics
    getPerformanceInsights() {
        const insights = {
            coverageAnalysis: this.generateCoverageReport(),
            workloadDistribution: this.analyzeWorkloadDistribution(),
            shiftCoverage: this.analyzeShiftCoverage(),
            skillGaps: this.identifySkillGaps(),
            recommendations: []
        };

        // Generate recommendations based on analysis
        if (insights.coverageAnalysis.coveragePercentage < 80) {
            insights.recommendations.push({
                type: 'coverage',
                priority: 'high',
                message: 'Coverage is below 80%. Consider hiring additional QA personnel or reassigning workloads.'
            });
        }

        const overloadedQAs = insights.workloadDistribution.filter(qa => qa.workload > 85);
        if (overloadedQAs.length > 0) {
            insights.recommendations.push({
                type: 'workload',
                priority: 'medium',
                message: `${overloadedQAs.length} QA(s) are overloaded. Consider redistributing assignments.`
            });
        }

        return insights;
    }

    analyzeWorkloadDistribution() {
        return Array.from(this.qaPersonnel.values()).map(qa => ({
            name: qa.name,
            level: qa.level,
            workload: qa.workload.current,
            teams: qa.currentTeams.length,
            capacity: qa.maxTeams,
            efficiency: qa.currentTeams.length / qa.maxTeams * 100
        }));
    }

    analyzeShiftCoverage() {
        const shifts = ['morning', 'afternoon', 'night'];
        return shifts.map(shift => {
            const shiftTeams = Array.from(this.teams.values()).filter(team => team.shift === shift);
            const coveredTeams = shiftTeams.filter(team => team.assignedQA).length;
            const availableQAs = Array.from(this.qaPersonnel.values()).filter(qa => 
                qa.shift === shift || qa.shift === 'flexible'
            );
            
            return {
                shift,
                totalTeams: shiftTeams.length,
                coveredTeams,
                coveragePercentage: shiftTeams.length > 0 ? (coveredTeams / shiftTeams.length * 100) : 0,
                availableQAs: availableQAs.length,
                utilizationRate: availableQAs.length > 0 ? (coveredTeams / availableQAs.length * 100) : 0
            };
        });
    }

    identifySkillGaps() {
        const allTeamSkills = new Set();
        const allQASkills = new Set();
        
        // Collect all required skills from teams
        this.teams.forEach(team => {
            const template = this.getTeamTemplate(team.type);
            template.defaultSkills.forEach(skill => allTeamSkills.add(skill));
        });
        
        // Collect all available skills from QAs
        this.qaPersonnel.forEach(qa => {
            qa.skills.forEach(skill => allQASkills.add(skill));
        });
        
        // Find gaps
        const skillGaps = Array.from(allTeamSkills).filter(skill => 
            !Array.from(allQASkills).some(qaSkill => 
                qaSkill.toLowerCase().includes(skill.toLowerCase()) ||
                skill.toLowerCase().includes(qaSkill.toLowerCase())
            )
        );
        
        return {
            requiredSkills: Array.from(allTeamSkills),
            availableSkills: Array.from(allQASkills),
            skillGaps,
            coveragePercentage: ((allTeamSkills.size - skillGaps.length) / allTeamSkills.size * 100)
        };
    }

    // Local storage integration
    saveToStorage() {
        const data = this.exportData();
        localStorage.setItem('rosterData', JSON.stringify(data));
    }

    loadFromStorage() {
        const stored = localStorage.getItem('rosterData');
        if (stored) {
            try {
                const data = JSON.parse(stored);
                this.importData(data);
                return true;
            } catch (e) {
                console.error('Error loading stored data:', e);
                return false;
            }
        }
        return false;
    }
}

// Global data instance
const rosterData = new RosterData();