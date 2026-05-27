// Configuration and sample data loader

class ConfigurationManager {
    constructor() {
        this.settings = null;
        this.templates = null;
    }

    // Load configuration settings
    async loadSettings() {
        try {
            // In a real application, this would fetch from config/settings.json
            // For demo purposes, we'll use embedded configuration
            this.settings = {
                system: {
                    name: "2-in-Box Roster System",
                    version: "1.0.0",
                    maxTeamsPerQA: 3,
                    autoSave: true,
                    theme: "light"
                },
                shifts: {
                    morning: { name: "Morning Shift", startTime: "06:00", endTime: "14:00", code: "MS" },
                    afternoon: { name: "Afternoon Shift", startTime: "14:00", endTime: "22:00", code: "AS" },
                    night: { name: "Night Shift", startTime: "22:00", endTime: "06:00", code: "NS" }
                },
                teamTypes: ["Customer Service", "Technical Support", "Sales", "Back Office", "Quality Assurance", "Training"],
                qaLevels: ["Junior QA", "Senior QA", "Lead QA", "QA Manager"]
            };
            return this.settings;
        } catch (error) {
            console.error('Error loading settings:', error);
            return this.getDefaultSettings();
        }
    }

    // Load templates and sample configurations
    async loadTemplates() {
        try {
            // In a real application, this would fetch from data/templates.json
            this.templates = {
                teamTemplates: {
                    "Customer Service": {
                        size: 15,
                        workloadMultiplier: 1.0,
                        recommendedQALevel: ["Senior QA", "Lead QA"],
                        defaultSkills: ["Communication", "Problem Solving", "Product Knowledge"]
                    },
                    "Technical Support": {
                        size: 12,
                        workloadMultiplier: 1.2,
                        recommendedQALevel: ["Senior QA", "Lead QA"],
                        defaultSkills: ["Technical Troubleshooting", "System Knowledge", "Documentation"]
                    },
                    "Sales": {
                        size: 18,
                        workloadMultiplier: 0.8,
                        recommendedQALevel: ["Senior QA", "QA Manager"],
                        defaultSkills: ["Sales Techniques", "Product Knowledge", "CRM Systems"]
                    },
                    "Back Office": {
                        size: 10,
                        workloadMultiplier: 0.6,
                        recommendedQALevel: ["Junior QA", "Senior QA"],
                        defaultSkills: ["Data Processing", "Administrative Tasks", "Documentation"]
                    }
                },
                qaTemplates: {
                    "Junior QA": { maxTeams: 2, workloadCapacity: 60 },
                    "Senior QA": { maxTeams: 3, workloadCapacity: 85 },
                    "Lead QA": { maxTeams: 3, workloadCapacity: 90 },
                    "QA Manager": { maxTeams: 3, workloadCapacity: 100 }
                }
            };
            return this.templates;
        } catch (error) {
            console.error('Error loading templates:', error);
            return this.getDefaultTemplates();
        }
    }

    // Load sample data for demonstration
    async loadSampleData() {
        try {
            // This simulates loading from data/sample-data.json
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
                    },
                    {
                        name: 'Technical Support Charlie',
                        type: 'Technical Support',
                        size: 10,
                        shift: 'night',
                        location: 'Floor 3 - Zone B',
                        manager: 'James Wilson'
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
            return sampleData;
        } catch (error) {
            console.error('Error loading sample data:', error);
            return { teams: [], qaPersonnel: [] };
        }
    }

    // Get default settings as fallback
    getDefaultSettings() {
        return {
            system: {
                name: "2-in-Box Roster System",
                version: "1.0.0",
                maxTeamsPerQA: 3,
                autoSave: true,
                theme: "light"
            },
            shifts: {
                morning: { name: "Morning Shift", startTime: "06:00", endTime: "14:00", code: "MS" },
                afternoon: { name: "Afternoon Shift", startTime: "14:00", endTime: "22:00", code: "AS" },
                night: { name: "Night Shift", startTime: "22:00", endTime: "06:00", code: "NS" }
            },
            teamTypes: ["Customer Service", "Technical Support", "Sales", "Back Office"],
            qaLevels: ["Junior QA", "Senior QA", "Lead QA", "QA Manager"]
        };
    }

    // Get default templates as fallback
    getDefaultTemplates() {
        return {
            teamTemplates: {
                "Customer Service": { size: 15, workloadMultiplier: 1.0 },
                "Technical Support": { size: 12, workloadMultiplier: 1.2 },
                "Sales": { size: 18, workloadMultiplier: 0.8 },
                "Back Office": { size: 10, workloadMultiplier: 0.6 }
            },
            qaTemplates: {
                "Junior QA": { maxTeams: 2, workloadCapacity: 60 },
                "Senior QA": { maxTeams: 3, workloadCapacity: 85 },
                "Lead QA": { maxTeams: 3, workloadCapacity: 90 },
                "QA Manager": { maxTeams: 3, workloadCapacity: 100 }
            }
        };
    }

    // Initialize configuration for the application
    async initializeConfiguration() {
        const settings = await this.loadSettings();
        const templates = await this.loadTemplates();
        
        return {
            settings,
            templates,
            initialized: true,
            timestamp: new Date().toISOString()
        };
    }

    // Demonstration scenarios
    getDemoScenarios() {
        return {
            scenarios: [
                {
                    name: "Peak Hours Coverage",
                    description: "Simulate high-demand periods with optimal QA assignments",
                    setup: () => this.setupPeakHoursScenario()
                },
                {
                    name: "Night Shift Challenge",
                    description: "Limited QA coverage during night operations",
                    setup: () => this.setupNightShiftScenario()
                },
                {
                    name: "Cross-Training Exercise",
                    description: "QAs handling multiple team types",
                    setup: () => this.setupCrossTrainingScenario()
                },
                {
                    name: "Capacity Planning",
                    description: "Testing maximum capacity with all QAs at limit",
                    setup: () => this.setupCapacityScenario()
                }
            ]
        };
    }

    // Setup demonstration scenarios
    setupPeakHoursScenario() {
        return {
            description: "Configure system for peak business hours with maximum coverage",
            actions: [
                "Assign all morning shift QAs to Customer Service teams",
                "Ensure Technical Support has dedicated coverage",
                "Monitor workload distribution"
            ]
        };
    }

    setupNightShiftScenario() {
        return {
            description: "Handle limited night coverage with strategic assignments",
            actions: [
                "Assign night shift QAs to critical operations",
                "Use flexible shift QAs as backup",
                "Prioritize essential services"
            ]
        };
    }

    setupCrossTrainingScenario() {
        return {
            description: "Test QA versatility across different team types",
            actions: [
                "Assign QAs to teams outside their primary skills",
                "Monitor performance impact",
                "Identify training opportunities"
            ]
        };
    }

    setupCapacityScenario() {
        return {
            description: "Test system at maximum capacity",
            actions: [
                "Assign each QA to their maximum team limit",
                "Monitor workload indicators",
                "Identify bottlenecks and optimization opportunities"
            ]
        };
    }

    // Export current configuration
    exportConfiguration() {
        return {
            settings: this.settings,
            templates: this.templates,
            exportDate: new Date().toISOString(),
            version: "1.0.0"
        };
    }

    // Import configuration from file
    importConfiguration(configData) {
        try {
            if (configData.settings) {
                this.settings = { ...this.settings, ...configData.settings };
            }
            if (configData.templates) {
                this.templates = { ...this.templates, ...configData.templates };
            }
            return { success: true, message: 'Configuration imported successfully' };
        } catch (error) {
            return { success: false, message: `Import failed: ${error.message}` };
        }
    }
}

// Global configuration manager instance
const configManager = new ConfigurationManager();