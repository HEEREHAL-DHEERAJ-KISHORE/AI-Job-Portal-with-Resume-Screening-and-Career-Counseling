// Career Counseling JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeCareerForm();
    initializeButtons();
});

// Initialize career counseling form
function initializeCareerForm() {
    const careerForm = document.getElementById('careerForm');
    if (careerForm) {
        careerForm.addEventListener('submit', handleCareerGuidance);
    }
}

// Initialize buttons
function initializeButtons() {
    const newGuidanceBtn = document.getElementById('newGuidanceBtn');
    if (newGuidanceBtn) {
        newGuidanceBtn.addEventListener('click', showGuidanceForm);
    }
}

// Handle career guidance form submission
async function handleCareerGuidance(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        experience: document.getElementById('experience').value,
        education: document.getElementById('education').value,
        skills: document.getElementById('skills').value.split(',').map(s => s.trim()).filter(s => s),
        interests: document.getElementById('interests').value.split(',').map(s => s.trim()).filter(s => s),
        experience_desc: document.getElementById('experience_desc').value,
        location: document.getElementById('location').value,
        salary: document.getElementById('salary').value
    };
    
    // Validate form
    if (!validateCareerForm(formData)) {
        return;
    }
    
    try {
        showLoading('Generating personalized career guidance using Gemini AI...');
        
        const response = await fetch('/api/career_guidance', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const guidance = await response.json();
        
        if (guidance.error) {
            throw new Error(guidance.error);
        }
        
        // Display guidance results
        displayGuidanceResults(guidance);
        
        hideLoading();
        
    } catch (error) {
        console.error('Error getting career guidance:', error);
        showError('Error generating career guidance: ' + error.message);
        hideLoading();
    }
}

// Validate career form
function validateCareerForm(data) {
    if (!data.experience) {
        showError('Please select your experience level');
        return false;
    }
    
    if (!data.education) {
        showError('Please select your education level');
        return false;
    }
    
    if (data.skills.length === 0) {
        showError('Please enter at least one skill');
        return false;
    }
    
    if (data.interests.length === 0) {
        showError('Please enter at least one career interest');
        return false;
    }
    
    if (!data.experience_desc.trim()) {
        showError('Please describe your experience');
        return false;
    }
    
    return true;
}

// Display guidance results
function displayGuidanceResults(guidance) {
    const guidanceForm = document.getElementById('guidanceForm');
    const resultsSection = document.getElementById('resultsSection');
    
    if (guidanceForm && resultsSection) {
        guidanceForm.classList.add('d-none');
        resultsSection.classList.remove('d-none');
    }
    
    // Display career paths
    displayCareerPaths(guidance.career_paths);
    
    // Display skills to develop
    displaySkillsToDevelop(guidance.skills_to_develop);
    
    // Display recommended courses
    displayRecommendedCourses(guidance.courses);
    
    // Display target roles
    displayTargetRoles(guidance.target_roles);
    
    // Display industry trends
    displayIndustryTrends(guidance.industry_trends);
    
    // Display action plan
    displayActionPlan(guidance.action_plan);
}

// Display career paths
function displayCareerPaths(careerPaths) {
    const container = document.getElementById('careerPaths');
    if (container) {
        container.innerHTML = `
            <div class="career-paths-list">
                ${careerPaths.map((path, index) => `
                    <div class="career-path-item mb-3">
                        <div class="d-flex align-items-center">
                            <div class="career-path-number me-3">${index + 1}</div>
                            <div>
                                <h6 class="fw-bold mb-1">${path}</h6>
                                <small class="text-muted">Recommended career path</small>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }
}

// Display skills to develop
function displaySkillsToDevelop(skills) {
    const container = document.getElementById('skillsToDevelop');
    if (container) {
        container.innerHTML = `
            <div class="skills-list">
                ${skills.map(skill => `
                    <div class="skill-item mb-2">
                        <i class="fas fa-graduation-cap text-primary me-2"></i>
                        <span>${skill}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }
}

// Display recommended courses
function displayRecommendedCourses(courses) {
    const container = document.getElementById('recommendedCourses');
    if (container) {
        container.innerHTML = `
            <div class="courses-list">
                ${courses.map(course => `
                    <div class="course-item mb-2">
                        <i class="fas fa-certificate text-success me-2"></i>
                        <span>${course}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }
}

// Display target roles
function displayTargetRoles(roles) {
    const container = document.getElementById('targetRoles');
    if (container) {
        container.innerHTML = `
            <div class="roles-list">
                ${roles.map(role => `
                    <div class="role-item mb-2">
                        <i class="fas fa-bullseye text-info me-2"></i>
                        <span>${role}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }
}

// Display industry trends
function displayIndustryTrends(trends) {
    const container = document.getElementById('industryTrends');
    if (container) {
        container.innerHTML = `
            <div class="trends-list">
                ${trends.map(trend => `
                    <div class="trend-item mb-2">
                        <i class="fas fa-chart-line text-warning me-2"></i>
                        <span>${trend}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }
}

// Display action plan
function displayActionPlan(actionPlan) {
    const container = document.getElementById('actionPlan');
    if (container) {
        container.innerHTML = `
            <div class="action-plan">
                <div class="alert alert-primary">
                    <h6 class="fw-bold mb-2">6-Month Action Plan:</h6>
                    <div class="action-plan-content">
                        ${typeof actionPlan === 'string' ? actionPlan : actionPlan.join('<br>')}
                    </div>
                </div>
            </div>
        `;
    }
}

// Show guidance form
function showGuidanceForm() {
    const guidanceForm = document.getElementById('guidanceForm');
    const resultsSection = document.getElementById('resultsSection');
    
    if (guidanceForm && resultsSection) {
        resultsSection.classList.add('d-none');
        guidanceForm.classList.remove('d-none');
    }
    
    // Reset form
    const careerForm = document.getElementById('careerForm');
    if (careerForm) {
        careerForm.reset();
    }
}

// Show loading section
function showLoading(message = 'Processing...') {
    const loadingSection = document.getElementById('loadingSection');
    const guidanceForm = document.getElementById('guidanceForm');
    
    if (loadingSection && guidanceForm) {
        guidanceForm.classList.add('d-none');
        loadingSection.classList.remove('d-none');
    }
}

// Hide loading section
function hideLoading() {
    const loadingSection = document.getElementById('loadingSection');
    const guidanceForm = document.getElementById('guidanceForm');
    
    if (loadingSection && guidanceForm) {
        loadingSection.classList.add('d-none');
        guidanceForm.classList.remove('d-none');
    }
}

// Show success message
function showSuccess(message) {
    if (window.utils && window.utils.showNotification) {
        window.utils.showNotification(message, 'success');
    } else {
        alert(message);
    }
}

// Show error message
function showError(message) {
    if (window.utils && window.utils.showNotification) {
        window.utils.showNotification(message, 'danger');
    } else {
        alert(message);
    }
}