// Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    initializeLogout();
});

// Initialize dashboard
function initializeDashboard() {
    loadDashboardData();
    initializeCharts();
    updateUserInfo();
}

// Initialize logout functionality
function initializeLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
}

// Load dashboard data
async function loadDashboardData() {
    try {
        // Load user statistics
        await loadUserStats();
        
        // Load recent applications
        await loadRecentApplications();
        
        // Load recommended jobs
        await loadRecommendedJobs();
        
        // Load AI recommendations
        loadAIRecommendations();
        
    } catch (error) {
        console.error('Error loading dashboard data:', error);
        showError('Error loading dashboard data');
    }
}

// Load user statistics
async function loadUserStats() {
    try {
        // In a real app, this would come from the backend
        const stats = {
            resumeCount: 2,
            applicationsCount: 5,
            profileViews: 12,
            matchScore: '85%'
        };
        
        updateStatsDisplay(stats);
        
    } catch (error) {
        console.error('Error loading user stats:', error);
    }
}

// Update stats display
function updateStatsDisplay(stats) {
    const resumeCount = document.getElementById('resumeCount');
    const applicationsCount = document.getElementById('applicationsCount');
    const profileViews = document.getElementById('profileViews');
    const matchScore = document.getElementById('matchScore');
    
    if (resumeCount) resumeCount.textContent = stats.resumeCount;
    if (applicationsCount) applicationsCount.textContent = stats.applicationsCount;
    if (profileViews) profileViews.textContent = stats.profileViews;
    if (matchScore) matchScore.textContent = stats.matchScore;
}

// Load recent applications
async function loadRecentApplications() {
    try {
        const response = await fetch('/api/applications');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const applications = await response.json();
        displayRecentApplications(applications.slice(0, 5)); // Show last 5
        
    } catch (error) {
        console.error('Error loading applications:', error);
        displayRecentApplications([]);
    }
}

// Display recent applications
function displayRecentApplications(applications) {
    const applicationsList = document.getElementById('applicationsList');
    
    if (!applicationsList) return;
    
    if (applications.length === 0) {
        applicationsList.innerHTML = `
            <div class="text-center py-4">
                <i class="fas fa-inbox fa-3x text-muted mb-3"></i>
                <p class="text-muted">No applications yet. Start applying to jobs!</p>
                <a href="/job_listings" class="btn btn-primary">
                    <i class="fas fa-search me-2"></i>Browse Jobs
                </a>
            </div>
        `;
        return;
    }
    
    applicationsList.innerHTML = applications.map(app => `
        <div class="application-item border-bottom pb-3 mb-3">
            <div class="row align-items-center">
                <div class="col-md-8">
                    <h6 class="fw-bold mb-1">${app.job_title}</h6>
                    <p class="text-muted mb-1">${app.company}</p>
                    <p class="text-muted mb-2">Applied: ${new Date(app.applied_date).toLocaleDateString()}</p>
                    <span class="badge bg-primary">${app.status}</span>
                </div>
                <div class="col-md-4 text-md-end">
                    <button class="btn btn-sm btn-outline-primary" onclick="viewApplication(${app.id})">
                        <i class="fas fa-eye me-1"></i>View
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Load recommended jobs
async function loadRecommendedJobs() {
    try {
        const response = await fetch('/api/jobs');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const jobs = await response.json();
        // In a real app, you would filter jobs based on user preferences
        const recommendedJobs = jobs.slice(0, 3); // Show first 3 for demo
        displayRecommendedJobs(recommendedJobs);
        
    } catch (error) {
        console.error('Error loading recommended jobs:', error);
        displayRecommendedJobs([]);
    }
}

// Display recommended jobs
function displayRecommendedJobs(jobs) {
    const recommendedJobs = document.getElementById('recommendedJobs');
    
    if (!recommendedJobs) return;
    
    if (jobs.length === 0) {
        recommendedJobs.innerHTML = `
            <div class="text-center py-4">
                <i class="fas fa-search fa-3x text-muted mb-3"></i>
                <p class="text-muted">Complete your profile to get personalized job recommendations.</p>
            </div>
        `;
        return;
    }
    
    recommendedJobs.innerHTML = jobs.map(job => `
        <div class="job-item border-bottom pb-3 mb-3">
            <div class="row align-items-center">
                <div class="col-md-8">
                    <h6 class="fw-bold mb-1">${job.title}</h6>
                    <p class="text-muted mb-1">${job.company}</p>
                    <p class="text-muted mb-2">${job.location} • ${job.salary}</p>
                    <div class="mb-2">
                        ${job.requirements.slice(0, 3).map(skill => 
                            `<span class="badge bg-light text-dark me-1">${skill}</span>`
                        ).join('')}
                    </div>
                </div>
                <div class="col-md-4 text-md-end">
                    <button class="btn btn-sm btn-primary" onclick="applyToJob(${job.id})">
                        <i class="fas fa-paper-plane me-1"></i>Apply
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Load AI recommendations
function loadAIRecommendations() {
    const aiRecommendations = document.getElementById('aiRecommendations');
    
    if (!aiRecommendations) return;
    
    // In a real app, this would come from AI analysis
    const recommendations = [
        'Upload your resume to get personalized job recommendations',
        'Complete your profile to improve job matching',
        'Add more skills to increase your visibility to employers'
    ];
    
    aiRecommendations.innerHTML = `
        <div class="recommendations-list">
            ${recommendations.map(rec => `
                <div class="alert alert-info mb-2">
                    <i class="fas fa-lightbulb me-2"></i>
                    <strong>Tip:</strong> ${rec}
                </div>
            `).join('')}
        </div>
    `;
}

// Initialize charts (placeholder for future implementation)
function initializeCharts() {
    // This would initialize charts using Chart.js or similar library
    console.log('Charts initialized');
}

// Update user information
function updateUserInfo() {
    const userDisplayName = document.getElementById('userDisplayName');
    const userName = document.getElementById('userName');
    
    // Get user info from localStorage
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    if (currentUser && currentUser.email) {
        const displayName = currentUser.firstName && currentUser.lastName 
            ? `${currentUser.firstName} ${currentUser.lastName}`
            : currentUser.email.split('@')[0];
        
        if (userDisplayName) userDisplayName.textContent = displayName;
        if (userName) userName.textContent = displayName;
    }
}

// Handle logout
function handleLogout() {
    try {
        // Remove current user from localStorage
        localStorage.removeItem('currentUser');
        showSuccess('Logged out successfully');
        setTimeout(() => {
            window.location.href = '/';
        }, 1000);
    } catch (error) {
        console.error('Logout error:', error);
        showError('Error logging out');
    }
}

// View application details
function viewApplication(applicationId) {
    // This would open a modal or navigate to application details
    showInfo('Viewing application details...');
}

// Apply to job
function applyToJob(jobId) {
    // Navigate to job application page
    window.location.href = `/job_listings?apply=${jobId}`;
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

// Show info message
function showInfo(message) {
    if (window.utils && window.utils.showNotification) {
        window.utils.showNotification(message, 'info');
    } else {
        alert(message);
    }
} 