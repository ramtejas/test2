// Interactive User Journey Mockup Application - Fixed Version
class UserJourneyMockup {
    constructor() {
        this.currentStage = null;
        this.currentDevice = 'desktop';
        this.currentPersona = 'busy-manager';
        this.showAnalytics = false;
        this.conversionChart = null;
        
        // Journey data from the provided JSON
        this.journeyData = {
            "discovery": {
                "name": "Discovery",
                "description": "User finds platform through various channels",
                "touchpoints": ["social_media", "google_search", "referral", "content_marketing"],
                "conversion_rate": "12%",
                "pain_points": [
                    "Too many career development options to choose from",
                    "Skeptical about yet another productivity tool",
                    "Unclear value proposition from ads"
                ],
                "delight_moments": [
                    "Compelling testimonials from similar professionals",
                    "Clear time commitment (just 15 minutes weekly)",
                    "Free trial with no credit card required"
                ],
                "metrics": {
                    "Traffic Sources": "Social 35%, Search 28%, Referral 22%, Direct 15%",
                    "Bounce Rate": "45%",
                    "Time on Page": "2.3 minutes",
                    "Click-through Rate": "12%"
                }
            },
            "landing": {
                "name": "Landing Page",
                "description": "First impression and value proposition",
                "elements": ["hero_section", "social_proof", "benefits", "cta_button"],
                "conversion_rate": "35%",
                "pain_points": [
                    "Too much information to process quickly",
                    "Uncertain about time investment",
                    "Comparison with existing tools"
                ],
                "delight_moments": [
                    "Instant credibility from user count",
                    "Clear success metrics (3x faster growth)",
                    "Professional design builds trust"
                ],
                "metrics": {
                    "Page Views": "15,247 this week",
                    "Conversion Rate": "35%",
                    "Average Time": "2.3 minutes",
                    "Scroll Depth": "78%"
                }
            },
            "signup": {
                "name": "Signup Form",
                "description": "Enhanced form with micro-interactions",
                "features": ["floating_labels", "voice_input", "progress_bar", "social_login"],
                "conversion_rate": "85%",
                "pain_points": [
                    "Form fatigue from other signups",
                    "Password strength requirements",
                    "Concern about email spam"
                ],
                "delight_moments": [
                    "Voice input saves typing time",
                    "Real-time validation prevents errors",
                    "Social login for convenience"
                ],
                "metrics": {
                    "Form Starts": "5,236",
                    "Completion Rate": "85%",
                    "Average Time": "45 seconds",
                    "Voice Input Usage": "23%"
                }
            },
            "profile": {
                "name": "Profile Setup",
                "description": "Progressive onboarding flow",
                "fields": ["job_title", "career_goal", "experience_level"],
                "completion_rate": "78%",
                "pain_points": [
                    "Unsure about career goals",
                    "Generic job titles don't fit",
                    "Impatient to start journaling"
                ],
                "delight_moments": [
                    "AI insights preview builds excitement",
                    "Smart suggestions speed up completion",
                    "Clear benefit of personalization"
                ],
                "metrics": {
                    "Completion Rate": "78%",
                    "Skip Rate": "22%",
                    "AI Suggestions Used": "67%",
                    "Average Time": "2 minutes"
                }
            },
            "success": {
                "name": "Success State",
                "description": "Completion celebration and next steps",
                "actions": ["calendar_integration", "first_entry_prompt", "onboarding_email"],
                "engagement_rate": "92%",
                "pain_points": [
                    "Overwhelmed by next steps",
                    "Calendar integration complexity",
                    "Uncertainty about first journal entry"
                ],
                "delight_moments": [
                    "Celebration animation creates joy",
                    "One-click calendar integration",
                    "Immediate value with first prompt"
                ],
                "metrics": {
                    "Engagement Rate": "92%",
                    "Calendar Adds": "67%",
                    "First Entry Starts": "78%",
                    "Email Opens": "89%"
                }
            },
            "first-journal": {
                "name": "First Journal",
                "description": "Guided first journaling experience",
                "components": ["tutorial", "template", "progress_tracking"],
                "completion_rate": "67%",
                "pain_points": [
                    "Blank page anxiety",
                    "Unsure what to write about",
                    "Time pressure to complete"
                ],
                "delight_moments": [
                    "Guided prompts remove uncertainty",
                    "Template provides structure",
                    "Progress tracking shows achievement"
                ],
                "metrics": {
                    "Completion Rate": "67%",
                    "Average Words": "156",
                    "Time Spent": "8 minutes",
                    "Tutorial Completion": "89%"
                }
            },
            "reminders": {
                "name": "Weekly Reminder",
                "description": "Habit formation through reminders",
                "channels": ["email", "push_notification", "calendar"],
                "open_rate": "45%",
                "pain_points": [
                    "Email overload",
                    "Notification fatigue",
                    "Forgetting despite reminders"
                ],
                "delight_moments": [
                    "Personalized reminder content",
                    "Perfect timing for reflection",
                    "Gentle but persistent nudges"
                ],
                "metrics": {
                    "Email Open Rate": "45%",
                    "Click Rate": "23%",
                    "Calendar Engagement": "67%",
                    "Response Rate": "34%"
                }
            },
            "analytics": {
                "name": "Long-term Analytics",
                "description": "Insights and growth visualization",
                "features": ["progress_charts", "skill_tracking", "goal_achievement"],
                "retention_rate": "73%",
                "pain_points": [
                    "Data overwhelm",
                    "Unclear progress indicators",
                    "Comparison with others"
                ],
                "delight_moments": [
                    "Visual progress representation",
                    "Achievement celebrations",
                    "Personalized insights"
                ],
                "metrics": {
                    "Retention Rate": "73%",
                    "Feature Usage": "84%",
                    "Insight Views": "12 per month",
                    "Goal Completion": "56%"
                }
            }
        };
        
        this.personas = {
            "busy-manager": {
                "name": "Busy Manager",
                "age": "35-45",
                "avatar": "BM",
                "pain_points": ["time_constraints", "goal_clarity"],
                "motivations": ["career_advancement", "team_leadership"],
                "description": "Experienced professional looking to advance to senior leadership roles while managing current responsibilities.",
                "journey_preferences": {
                    "device": "mobile",
                    "time_sensitivity": "high",
                    "feature_priorities": ["efficiency", "quick_wins", "automation"]
                }
            },
            "ambitious-analyst": {
                "name": "Ambitious Analyst",
                "age": "25-35",
                "avatar": "AA",
                "pain_points": ["skill_development", "visibility"],
                "motivations": ["promotion", "skill_building"],
                "description": "High-performing individual contributor focused on building expertise and gaining recognition for advancement.",
                "journey_preferences": {
                    "device": "desktop",
                    "time_sensitivity": "medium",
                    "feature_priorities": ["learning", "tracking", "networking"]
                }
            },
            "career-changer": {
                "name": "Career Changer",
                "age": "30-50",
                "avatar": "CC",
                "pain_points": ["direction_uncertainty", "network_building"],
                "motivations": ["new_industry", "fresh_start"],
                "description": "Professional transitioning to a new industry or role, seeking clarity and confidence in their career pivot.",
                "journey_preferences": {
                    "device": "tablet",
                    "time_sensitivity": "low",
                    "feature_priorities": ["exploration", "guidance", "community"]
                }
            }
        };
        
        this.init();
    }
    
    init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setupApplication();
            });
        } else {
            this.setupApplication();
        }
    }
    
    setupApplication() {
        this.setupEventListeners();
        this.showJourneyOverview();
        this.updatePersonaDetails();
        console.log('🚀 User Journey Mockup initialized');
    }
    
    setupEventListeners() {
        // Device selector
        const deviceButtons = document.querySelectorAll('.device-btn');
        deviceButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const device = btn.getAttribute('data-device');
                if (device) {
                    this.switchDevice(device);
                }
            });
        });
        
        // Persona selector - Fixed
        const personaSelect = document.getElementById('persona-select');
        if (personaSelect) {
            personaSelect.addEventListener('change', (e) => {
                this.switchPersona(e.target.value);
            });
        }
        
        // Analytics toggle - Fixed
        const analyticsToggle = document.getElementById('show-analytics');
        if (analyticsToggle) {
            analyticsToggle.addEventListener('change', (e) => {
                this.toggleAnalytics(e.target.checked);
            });
        }
        
        // Journey stage clicks - Fixed
        const journeyStages = document.querySelectorAll('.journey-stage');
        journeyStages.forEach(stage => {
            stage.addEventListener('click', (e) => {
                e.preventDefault();
                const stageId = stage.getAttribute('data-stage');
                if (stageId) {
                    this.showStageDetail(stageId);
                }
            });
        });
        
        // Back button
        const backBtn = document.querySelector('.back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showJourneyOverview();
            });
        }
        
        // Modal close
        const modalClose = document.querySelector('.modal-close');
        if (modalClose) {
            modalClose.addEventListener('click', () => {
                this.closeModal();
            });
        }
        
        // Modal backdrop click
        const modalBackdrop = document.querySelector('.modal-backdrop');
        if (modalBackdrop) {
            modalBackdrop.addEventListener('click', () => {
                this.closeModal();
            });
        }
        
        // Insights FAB
        const insightsFab = document.getElementById('insights-fab');
        if (insightsFab) {
            insightsFab.addEventListener('click', () => {
                this.toggleInsights();
            });
        }
        
        // Panel toggle
        const panelToggle = document.querySelector('.panel-toggle');
        if (panelToggle) {
            panelToggle.addEventListener('click', () => {
                this.toggleAnalyticsPanel();
            });
        }
        
        // Escape key handling
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
                this.hideInsights();
            }
        });
    }
    
    switchDevice(device) {
        this.currentDevice = device;
        
        // Update button states
        document.querySelectorAll('.device-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        const activeBtn = document.querySelector(`[data-device="${device}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }
        
        // Update device frame
        const frame = document.querySelector('.device-frame');
        if (frame) {
            frame.className = `device-frame ${device}-frame`;
        }
        
        // Update content if in stage detail view
        if (this.currentStage) {
            this.updateStageContent();
        }
        
        this.showNotification(`Switched to ${device} view`, 'success');
    }
    
    switchPersona(personaId) {
        if (!this.personas[personaId]) {
            console.warn('Invalid persona ID:', personaId);
            return;
        }
        
        this.currentPersona = personaId;
        this.updatePersonaDetails();
        
        // Update journey insights based on persona
        if (this.currentStage) {
            this.updateInsights();
        }
        
        this.showNotification(`Switched to ${this.personas[personaId].name} persona`, 'success');
    }
    
    toggleAnalytics(show) {
        this.showAnalytics = show;
        const panel = document.querySelector('.analytics-panel');
        
        if (panel) {
            if (show) {
                panel.classList.remove('hidden');
                if (this.currentStage) {
                    // Delay rendering to ensure panel is visible
                    setTimeout(() => {
                        this.renderAnalytics();
                    }, 100);
                }
                this.showNotification('Analytics panel shown', 'info');
            } else {
                panel.classList.add('hidden');
                this.showNotification('Analytics panel hidden', 'info');
            }
        }
    }
    
    showJourneyOverview() {
        const overviewSection = document.getElementById('journey-overview');
        const detailSection = document.getElementById('stage-detail');
        
        if (overviewSection) {
            overviewSection.classList.add('active');
        }
        
        if (detailSection) {
            detailSection.classList.remove('active');
        }
        
        this.currentStage = null;
        
        // Animate journey stages
        this.animateJourneyStages();
    }
    
    showStageDetail(stageId) {
        if (!this.journeyData[stageId]) {
            console.warn('Invalid stage ID:', stageId);
            return;
        }
        
        this.currentStage = stageId;
        const stageData = this.journeyData[stageId];
        
        // Hide overview, show detail
        const overviewSection = document.getElementById('journey-overview');
        const detailSection = document.getElementById('stage-detail');
        
        if (overviewSection) {
            overviewSection.classList.remove('active');
        }
        
        if (detailSection) {
            detailSection.classList.add('active');
        }
        
        // Update stage header
        const stageTitle = document.getElementById('stage-title');
        const stageDescription = document.getElementById('stage-description');
        
        if (stageTitle) {
            stageTitle.textContent = stageData.name;
        }
        
        if (stageDescription) {
            stageDescription.textContent = stageData.description;
        }
        
        // Update content
        this.updateStageContent();
        this.updateInsights();
        
        if (this.showAnalytics) {
            setTimeout(() => {
                this.renderAnalytics();
            }, 100);
        }
        
        // Render interaction demos
        this.renderInteractionDemos();
        
        this.showNotification(`Viewing ${stageData.name} details`, 'info');
    }
    
    updateStageContent() {
        const stageData = this.journeyData[this.currentStage];
        const content = document.getElementById('stage-content');
        const personaData = this.personas[this.currentPersona];
        
        if (!content || !stageData || !personaData) return;
        
        content.innerHTML = `
            <div class="stage-preview">
                <div class="preview-header">
                    <h3>${stageData.name} - ${this.currentDevice.charAt(0).toUpperCase() + this.currentDevice.slice(1)} View</h3>
                    <div class="persona-indicator">
                        <div class="persona-avatar small">${personaData.avatar}</div>
                        <span>${personaData.name}</span>
                    </div>
                </div>
                
                <div class="preview-mockup ${this.currentDevice}">
                    ${this.generateStageMockup(stageData, personaData)}
                </div>
                
                <div class="preview-metrics">
                    <div class="metric-row">
                        <span class="metric-label">Conversion Rate:</span>
                        <span class="metric-value">${stageData.conversion_rate || stageData.completion_rate || stageData.engagement_rate || stageData.open_rate || stageData.retention_rate || 'N/A'}</span>
                    </div>
                    <div class="metric-row">
                        <span class="metric-label">Device Preference:</span>
                        <span class="metric-value">${personaData.journey_preferences.device}</span>
                    </div>
                    <div class="metric-row">
                        <span class="metric-label">Time Sensitivity:</span>
                        <span class="metric-value">${personaData.journey_preferences.time_sensitivity}</span>
                    </div>
                </div>
            </div>
        `;
    }
    
    generateStageMockup(stageData, personaData) {
        // Generate different mockups based on stage
        switch (this.currentStage) {
            case 'discovery':
                return `
                    <div class="mockup-discovery">
                        <div class="discovery-channels">
                            <div class="channel social-media">
                                <i class="fas fa-share-alt"></i>
                                <span>Social Media</span>
                            </div>
                            <div class="channel google-search">
                                <i class="fas fa-search"></i>
                                <span>Google Search</span>
                            </div>
                            <div class="channel referral">
                                <i class="fas fa-users"></i>
                                <span>Referral</span>
                            </div>
                        </div>
                        <p>User discovers Career Journaling through ${personaData.journey_preferences.device === 'mobile' ? 'social media' : 'search'}</p>
                    </div>
                `;
            
            case 'landing':
                return `
                    <div class="mockup-landing">
                        <div class="hero-section">
                            <h2>Accelerate Your Career with AI-Powered Reflection</h2>
                            <p>Join 15,247+ professionals achieving 3x faster career growth</p>
                            <button class="cta-button">Start My Journey</button>
                        </div>
                        <div class="social-proof">
                            <div class="testimonial">
                                <div class="stars">★★★★★</div>
                                <p>"Game-changer for my promotion track"</p>
                            </div>
                        </div>
                    </div>
                `;
            
            case 'signup':
                return `
                    <div class="mockup-signup">
                        <div class="form-preview">
                            <div class="progress-bar">
                                <div class="progress" style="width: 33%;"></div>
                            </div>
                            <div class="form-field">
                                <label class="floating-label active">First Name</label>
                                <input type="text" value="${personaData.name.split(' ')[0]}" />
                                <button class="voice-btn"><i class="fas fa-microphone"></i></button>
                            </div>
                            <div class="form-field">
                                <label class="floating-label">Work Email</label>
                                <input type="email" placeholder="Enter your email" />
                            </div>
                            <button class="submit-btn">Create Account</button>
                        </div>
                    </div>
                `;
            
            case 'profile':
                return `
                    <div class="mockup-profile">
                        <div class="ai-badge">
                            <i class="fas fa-brain"></i>
                            AI-Powered Personalization
                        </div>
                        <div class="profile-fields">
                            <div class="field">
                                <label>Current Role</label>
                                <input type="text" value="${personaData.name.includes('Manager') ? 'Product Manager' : personaData.name.includes('Analyst') ? 'Senior Analyst' : 'Business Consultant'}" />
                            </div>
                            <div class="field">
                                <label>Primary Career Goal</label>
                                <select>
                                    <option selected>${personaData.motivations[0].replace('_', ' ')}</option>
                                </select>
                            </div>
                        </div>
                        <div class="ai-insight">
                            <i class="fas fa-lightbulb"></i>
                            <p>AI will focus your reflections on leadership opportunities and team impact metrics.</p>
                        </div>
                    </div>
                `;
            
            case 'success':
                return `
                    <div class="mockup-success">
                        <div class="celebration">
                            <div class="success-icon">
                                <i class="fas fa-rocket"></i>
                            </div>
                            <h2>🎉 Welcome ${personaData.name.split(' ')[0]}!</h2>
                            <p>Your AI-powered career journal is ready</p>
                        </div>
                        <div class="next-steps">
                            <div class="step">
                                <i class="fas fa-calendar-plus"></i>
                                <span>Add to Calendar</span>
                            </div>
                            <div class="step">
                                <i class="fas fa-pen"></i>
                                <span>Start Journaling</span>
                            </div>
                        </div>
                    </div>
                `;
            
            default:
                return `
                    <div class="mockup-generic">
                        <div class="stage-icon">
                            <i class="fas fa-${this.getStageIcon(this.currentStage)}"></i>
                        </div>
                        <h3>${stageData.name}</h3>
                        <p>${stageData.description}</p>
                        <div class="features">
                            ${(stageData.features || stageData.components || stageData.channels || []).map(feature => 
                                `<span class="feature-tag">${feature.replace('_', ' ')}</span>`
                            ).join('')}
                        </div>
                    </div>
                `;
        }
    }
    
    getStageIcon(stage) {
        const icons = {
            'discovery': 'search',
            'landing': 'rocket',
            'signup': 'user-plus',
            'profile': 'user-cog',
            'success': 'trophy',
            'first-journal': 'pen',
            'reminders': 'bell',
            'analytics': 'chart-line'
        };
        return icons[stage] || 'circle';
    }
    
    updateInsights() {
        const stageData = this.journeyData[this.currentStage];
        
        // Update pain points
        const painPointsList = document.getElementById('pain-points-list');
        if (painPointsList && stageData.pain_points) {
            painPointsList.innerHTML = stageData.pain_points.map(point => 
                `<li>${point}</li>`
            ).join('');
        }
        
        // Update delight moments
        const delightMomentsList = document.getElementById('delight-moments-list');
        if (delightMomentsList && stageData.delight_moments) {
            delightMomentsList.innerHTML = stageData.delight_moments.map(moment => 
                `<li>${moment}</li>`
            ).join('');
        }
    }
    
    renderAnalytics() {
        const stageData = this.journeyData[this.currentStage];
        
        // Update metrics list
        const metricsList = document.getElementById('stage-metrics');
        if (metricsList && stageData.metrics) {
            metricsList.innerHTML = Object.entries(stageData.metrics).map(([key, value]) => `
                <div class="metric-item">
                    <span class="metric-label">${key}</span>
                    <span class="metric-value-small">${value}</span>
                </div>
            `).join('');
        }
        
        // Render conversion chart
        this.renderConversionChart();
    }
    
    renderConversionChart() {
        const ctx = document.getElementById('conversion-chart');
        if (!ctx || !Chart) {
            console.warn('Chart.js not available or canvas not found');
            return;
        }
        
        // Destroy existing chart if it exists
        if (this.conversionChart) {
            this.conversionChart.destroy();
        }
        
        const stageData = this.journeyData[this.currentStage];
        const conversionValue = parseFloat((stageData.conversion_rate || stageData.completion_rate || stageData.engagement_rate || stageData.open_rate || stageData.retention_rate || '0').replace('%', ''));
        
        this.conversionChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Converted', 'Not Converted'],
                datasets: [{
                    data: [conversionValue, 100 - conversionValue],
                    backgroundColor: ['#1FB8CD', '#ECEBD5'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                }
            }
        });
    }
    
    renderInteractionDemos() {
        const demosContainer = document.getElementById('interaction-demos');
        if (!demosContainer) return;
        
        // Generate demos based on stage
        let demos = [];
        
        switch (this.currentStage) {
            case 'signup':
                demos = [
                    {
                        title: 'Floating Labels',
                        element: '<input class="demo-element floating-label" placeholder="Watch me float!" />'
                    },
                    {
                        title: 'Voice Input',
                        element: '<button class="demo-element voice-btn-demo"><i class="fas fa-microphone"></i></button>'
                    },
                    {
                        title: 'Real-time Validation',
                        element: '<div class="demo-element">✓ Valid email</div>'
                    }
                ];
                break;
                
            case 'profile':
                demos = [
                    {
                        title: 'AI Suggestions',
                        element: '<button class="demo-element">💡 Smart Suggestions</button>'
                    },
                    {
                        title: 'Progress Indicator',
                        element: '<div class="demo-element">Step 2 of 3</div>'
                    }
                ];
                break;
                
            case 'success':
                demos = [
                    {
                        title: 'Celebration Animation',
                        element: '<div class="demo-element">🎉 Confetti</div>'
                    },
                    {
                        title: 'One-click Calendar',
                        element: '<button class="demo-element">📅 Add to Calendar</button>'
                    }
                ];
                break;
                
            default:
                demos = [
                    {
                        title: 'Hover Effects',
                        element: '<button class="demo-element">Hover me</button>'
                    },
                    {
                        title: 'Click Animation',
                        element: '<button class="demo-element">Click me</button>'
                    }
                ];
        }
        
        demosContainer.innerHTML = demos.map(demo => `
            <div class="interaction-demo">
                <div class="demo-title">${demo.title}</div>
                ${demo.element}
            </div>
        `).join('');
        
        // Add interaction handlers
        this.setupDemoInteractions();
    }
    
    setupDemoInteractions() {
        // Floating label demo
        const floatingInput = document.querySelector('.demo-element.floating-label');
        if (floatingInput) {
            floatingInput.addEventListener('focus', function() {
                this.style.borderColor = '#1FB8CD';
                this.style.transform = 'translateY(-2px)';
            });
            
            floatingInput.addEventListener('blur', function() {
                this.style.borderColor = '#e5e7eb';
                this.style.transform = 'translateY(0)';
            });
        }
        
        // Voice button demo
        const voiceBtn = document.querySelector('.voice-btn-demo');
        if (voiceBtn) {
            voiceBtn.addEventListener('click', function() {
                this.style.animation = 'pulse 1s ease-in-out 3';
                setTimeout(() => {
                    this.style.animation = 'pulse 2s infinite';
                }, 3000);
            });
        }
        
        // Generic demo buttons
        document.querySelectorAll('.demo-element').forEach(el => {
            el.addEventListener('click', function(e) {
                e.preventDefault();
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
            });
        });
    }
    
    animateJourneyStages() {
        const stages = document.querySelectorAll('.journey-stage');
        stages.forEach((stage, index) => {
            stage.style.opacity = '0';
            stage.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                stage.style.transition = 'all 0.6s ease';
                stage.style.opacity = '1';
                stage.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }
    
    updatePersonaDetails() {
        const personaData = this.personas[this.currentPersona];
        const detailsContainer = document.getElementById('persona-details');
        
        if (!detailsContainer || !personaData) return;
        
        detailsContainer.innerHTML = `
            <div class="persona-card">
                <div class="persona-header">
                    <div class="persona-avatar">${personaData.avatar}</div>
                    <div class="persona-info">
                        <h4>${personaData.name}</h4>
                        <div class="persona-age">Age: ${personaData.age}</div>
                    </div>
                </div>
                
                <div class="persona-section">
                    <h5>Description</h5>
                    <p>${personaData.description}</p>
                </div>
                
                <div class="persona-section">
                    <h5>Pain Points</h5>
                    <div class="persona-tags">
                        ${personaData.pain_points.map(point => 
                            `<span class="persona-tag pain-point">${point.replace('_', ' ')}</span>`
                        ).join('')}
                    </div>
                </div>
                
                <div class="persona-section">
                    <h5>Motivations</h5>
                    <div class="persona-tags">
                        ${personaData.motivations.map(motivation => 
                            `<span class="persona-tag motivation">${motivation.replace('_', ' ')}</span>`
                        ).join('')}
                    </div>
                </div>
                
                <div class="persona-section">
                    <h5>Journey Preferences</h5>
                    <div class="persona-tags">
                        <span class="persona-tag">Device: ${personaData.journey_preferences.device}</span>
                        <span class="persona-tag">Time: ${personaData.journey_preferences.time_sensitivity}</span>
                    </div>
                </div>
            </div>
        `;
    }
    
    toggleInsights() {
        const overlay = document.getElementById('insights-overlay');
        if (!overlay) return;
        
        const isHidden = overlay.classList.contains('hidden');
        
        if (isHidden) {
            overlay.classList.remove('hidden');
            this.showNotification('Insights panel opened', 'info');
        } else {
            overlay.classList.add('hidden');
        }
    }
    
    hideInsights() {
        const overlay = document.getElementById('insights-overlay');
        if (overlay) {
            overlay.classList.add('hidden');
        }
    }
    
    toggleAnalyticsPanel() {
        const panel = document.querySelector('.analytics-panel');
        const content = document.querySelector('.panel-content');
        
        if (!panel || !content) return;
        
        const isExpanded = content.style.display !== 'none';
        
        if (isExpanded) {
            content.style.display = 'none';
        } else {
            content.style.display = 'block';
            if (this.currentStage) {
                setTimeout(() => {
                    this.renderAnalytics();
                }, 100);
            }
        }
    }
    
    closeModal() {
        const modal = document.getElementById('persona-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }
    
    showNotification(message, type = 'info') {
        // Create notification if container doesn't exist
        let container = document.querySelector('.notifications-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'notifications-container';
            container.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                z-index: 2000;
                display: flex;
                flex-direction: column;
                gap: 10px;
                max-width: 300px;
            `;
            document.body.appendChild(container);
        }
        
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.style.cssText = `
            background: var(--color-surface);
            color: var(--color-text);
            padding: 12px 16px;
            border-radius: 8px;
            box-shadow: var(--shadow-lg);
            border: 1px solid var(--color-border);
            min-width: 250px;
            animation: slideIn 0.3s ease;
            font-size: 14px;
        `;
        
        const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 8px;">
                <span>${icon}</span>
                <span>${message}</span>
            </div>
        `;
        
        container.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    notification.remove();
                }, 300);
            }
        }, 3000);
    }
}

// CSS animations for notifications and mockup styles
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
    
    .preview-mockup {
        background: var(--color-background);
        border-radius: var(--radius-base);
        padding: var(--space-20);
        margin: var(--space-16) 0;
        border: 1px solid var(--color-border);
    }
    
    .mockup-discovery .discovery-channels {
        display: flex;
        gap: var(--space-12);
        margin-bottom: var(--space-16);
    }
    
    .mockup-discovery .channel {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--space-8);
        padding: var(--space-12);
        background: var(--color-bg-1);
        border-radius: var(--radius-base);
        color: var(--color-primary);
        font-size: var(--font-size-sm);
    }
    
    .mockup-landing .hero-section {
        text-align: center;
        margin-bottom: var(--space-20);
    }
    
    .mockup-landing .cta-button {
        background: var(--color-primary);
        color: var(--color-btn-primary-text);
        padding: var(--space-12) var(--space-24);
        border: none;
        border-radius: var(--radius-base);
        font-weight: var(--font-weight-semibold);
        cursor: pointer;
    }
    
    .mockup-signup .form-preview {
        max-width: 400px;
        margin: 0 auto;
    }
    
    .mockup-signup .progress-bar {
        height: 4px;
        background: var(--color-secondary);
        border-radius: var(--radius-full);
        margin-bottom: var(--space-20);
        overflow: hidden;
    }
    
    .mockup-signup .progress {
        height: 100%;
        background: var(--color-primary);
        border-radius: var(--radius-full);
        transition: width 0.3s ease;
    }
    
    .mockup-signup .form-field {
        position: relative;
        margin-bottom: var(--space-16);
    }
    
    .mockup-signup .floating-label.active {
        top: 4px;
        font-size: 12px;
        color: var(--color-primary);
    }
    
    .mockup-signup input {
        width: 100%;
        padding: var(--space-12);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-base);
        font-size: var(--font-size-base);
    }
    
    .mockup-signup .voice-btn {
        position: absolute;
        right: 8px;
        top: 8px;
        background: var(--color-bg-1);
        color: var(--color-primary);
        border: none;
        border-radius: 50%;
        width: 32px;
        height: 32px;
        cursor: pointer;
    }
    
    .preview-metrics {
        margin-top: var(--space-20);
        padding-top: var(--space-20);
        border-top: 1px solid var(--color-border);
    }
    
    .metric-row {
        display: flex;
        justify-content: space-between;
        margin-bottom: var(--space-8);
    }
    
    .metric-label {
        color: var(--color-text-secondary);
        font-size: var(--font-size-sm);
    }
    
    .metric-value {
        color: var(--color-text);
        font-weight: var(--font-weight-medium);
        font-size: var(--font-size-sm);
    }
    
    .persona-indicator {
        display: flex;
        align-items: center;
        gap: var(--space-8);
        font-size: var(--font-size-sm);
        color: var(--color-text-secondary);
    }
    
    .persona-avatar.small {
        width: 24px;
        height: 24px;
        font-size: var(--font-size-xs);
    }
`;
document.head.appendChild(additionalStyles);

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new UserJourneyMockup();
});

// Performance monitoring
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`🚀 User Journey Mockup loaded in ${Math.round(loadTime)}ms`);
});

// Error handling
window.addEventListener('error', (event) => {
    console.error('🚨 Application error:', event.error);
});

// Keyboard navigation
document.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});