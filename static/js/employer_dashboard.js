// Employer Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeEmployerDashboard();
    initializeLogout();
});

// Initialize employer dashboard
function initializeEmployerDashboard() {
    loadEmployerData();
    updateEmployerInfo();
}

// Initialize logout functionality
function initializeLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
}

// Load employer dashboard data
async function loadEmployerData() {
    try {
        // Load employer statistics
        await loadEmployerStats();
        
        // Load recent applications
        await loadRecentApplications();
        
        // Load active jobs
        await loadActiveJobs();
        
    } catch (error) {
        console.error('Error loading employer data:', error);
        showError('Error loading dashboard data');
    }
}

// Load employer statistics
async function loadEmployerStats() {
    try {
        // In a real app, this would come from the backend
        const stats = {
            activeJobs: 3,
            totalApplications: 15,
            jobViews: 45,
            avgRating: '4.5'
        };
        
        updateEmployerStatsDisplay(stats);
        
    } catch (error) {
        console.error('Error loading employer stats:', error);
    }
}

// Update employer stats display
function updateEmployerStatsDisplay(stats) {
    const activeJobs = document.getElementById('activeJobs');
    const totalApplications = document.getElementById('totalApplications');
    const jobViews = document.getElementById('jobViews');
    const avgRating = document.getElementById('avgRating');
    
    if (activeJobs) activeJobs.textContent = stats.activeJobs;
    if (totalApplications) totalApplications.textContent = stats.totalApplications;
    if (jobViews) jobViews.textContent = stats.jobViews;
    if (avgRating) avgRating.textContent = stats.avgRating;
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
                <p class="text-muted">No applications yet. Start posting jobs to receive applications!</p>
                <a href="/job_post" class="btn btn-primary">
                    <i class="fas fa-plus me-2"></i>Post Your First Job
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
                    <p class="text-muted mb-1">Applicant ID: ${app.user_id}</p>
                    <p class="text-muted mb-2">Applied: ${new Date(app.applied_date).toLocaleDateString()}</p>
                    <span class="badge bg-primary">${app.status}</span>
                </div>
                <div class="col-md-4 text-md-end">
                    <button class="btn btn-sm btn-outline-primary me-2" onclick="viewApplication(${app.id})">
                        <i class="fas fa-eye me-1"></i>View
                    </button>
                    <button class="btn btn-sm btn-success me-2" onclick="approveApplication(${app.id})">
                        <i class="fas fa-check me-1"></i>Approve
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="rejectApplication(${app.id})">
                        <i class="fas fa-times me-1"></i>Reject
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Load active jobs
async function loadActiveJobs() {
    try {
        const response = await fetch('/api/jobs');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const jobs = await response.json();
        displayActiveJobs(jobs);
        
    } catch (error) {
        console.error('Error loading active jobs:', error);
        displayActiveJobs([]);
    }
}

// Display active jobs
function displayActiveJobs(jobs) {
    const activeJobsList = document.getElementById('activeJobsList');
    
    if (!activeJobsList) return;
    
    if (jobs.length === 0) {
        activeJobsList.innerHTML = `
            <div class="text-center py-4">
                <i class="fas fa-briefcase fa-3x text-muted mb-3"></i>
                <p class="text-muted">No active job postings. Create your first job posting!</p>
                <a href="/job_post" class="btn btn-primary">
                    <i class="fas fa-plus me-2"></i>Post Job
                </a>
            </div>
        `;
        return;
    }
    
    activeJobsList.innerHTML = jobs.map(job => `
        <div class="job-item border-bottom pb-3 mb-3">
            <div class="row align-items-center">
                <div class="col-md-8">
                    <h6 class="fw-bold mb-1">${job.title}</h6>
                    <p class="text-muted mb-1">${job.location} • ${job.salary}</p>
                    <p class="text-muted mb-2">Posted: ${job.posted_date}</p>
                    <div class="mb-2">
                        ${job.requirements.slice(0, 3).map(skill => 
                            `<span class="badge bg-light text-dark me-1">${skill}</span>`
                        ).join('')}
                    </div>
                </div>
                <div class="col-md-4 text-md-end">
                    <button class="btn btn-sm btn-outline-primary me-2" onclick="editJob(${job.id})">
                        <i class="fas fa-edit me-1"></i>Edit
                    </button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteJob(${job.id})">
                        <i class="fas fa-trash me-1"></i>Delete
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Update employer information
function updateEmployerInfo() {
    const employerName = document.getElementById('employerName');
    const companyName = document.getElementById('companyName');
    
    // Get user info from localStorage
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    if (currentUser && currentUser.email) {
        const displayName = currentUser.firstName && currentUser.lastName 
            ? `${currentUser.firstName} ${currentUser.lastName}`
            : currentUser.email.split('@')[0];
        
        if (employerName) employerName.textContent = displayName;
        if (companyName) companyName.textContent = displayName;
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
    // This would open a modal with application details
    showInfo('Viewing application details...');
    
    // In a real implementation, you would:
    // 1. Fetch application details from the server
    // 2. Open a modal with the details
    // 3. Show resume, cover letter, etc.
}

// Approve application
function approveApplication(applicationId) {
    if (confirm('Are you sure you want to approve this application?')) {
        // In a real implementation, you would:
        // 1. Send approval to the server
        // 2. Update application status
        // 3. Send notification to applicant
        
        showSuccess('Application approved successfully!');
    }
}

// Reject application
function rejectApplication(applicationId) {
    if (confirm('Are you sure you want to reject this application?')) {
        // In a real implementation, you would:
        // 1. Send rejection to the server
        // 2. Update application status
        // 3. Send notification to applicant
        
        showSuccess('Application rejected');
    }
}

// Edit job
function editJob(jobId) {
    // Navigate to job editing page
    window.location.href = `/job_post?edit=${jobId}`;
}

// Delete job
function deleteJob(jobId) {
    if (confirm('Are you sure you want to delete this job posting? This action cannot be undone.')) {
        // In a real implementation, you would:
        // 1. Send delete request to the server
        // 2. Remove job from database
        // 3. Update UI
        
        showSuccess('Job posting deleted successfully!');
    }
}

// View all applications
function viewAllApplications() {
    // Navigate to applications page
    window.location.href = '/applications';
}

// View analytics
function viewAnalytics() {
    // Navigate to analytics page
    window.location.href = '/analytics';
}

// Manage company profile
function manageCompanyProfile() {
    // Navigate to company profile page
    window.location.href = '/company-profile';
}

// Enable AI screening
function enableAIScreening() {
    try {
        // Call the Gemini API to enable AI screening
        fetch('/api/enable_ai_screening', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                enabled: true
            })
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to enable AI screening');
            }
            return response.json();
        })
        .then(data => {
            showSuccess('AI screening enabled! Applications will now be automatically screened using Gemini AI.');
        })
        .catch(error => {
            console.error('Error enabling AI screening:', error);
            showError('Error enabling AI screening: ' + error.message);
        });
    } catch (error) {
        console.error('Error enabling AI screening:', error);
        showError('Error enabling AI screening: ' + error.message);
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

// Show info message
function showInfo(message) {
    if (window.utils && window.utils.showNotification) {
        window.utils.showNotification(message, 'info');
    } else {
        alert(message);
    }
}