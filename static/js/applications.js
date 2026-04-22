// Applications Management JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeApplicationsPage();
    initializeLogout();
});

// Initialize applications page
function initializeApplicationsPage() {
    loadApplicationsData();
    setupEventListeners();
    updateEmployerInfo();
}

// Initialize logout functionality
function initializeLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
}

// Setup event listeners
function setupEventListeners() {
    // Filter event listeners
    document.getElementById('jobFilter').addEventListener('change', filterApplications);
    document.getElementById('statusFilter').addEventListener('change', filterApplications);
    document.getElementById('dateFilter').addEventListener('change', filterApplications);
    document.getElementById('scoreFilter').addEventListener('change', filterApplications);
    
    // Refresh button
    document.getElementById('refreshBtn').addEventListener('click', loadApplicationsData);
    
    // Export button
    document.getElementById('exportBtn').addEventListener('click', exportApplicationsData);
    
    // Modal action buttons
    document.getElementById('modalApproveBtn').addEventListener('click', function() {
        const applicationId = this.getAttribute('data-id');
        approveApplication(applicationId);
    });
    
    document.getElementById('modalRejectBtn').addEventListener('click', function() {
        const applicationId = this.getAttribute('data-id');
        rejectApplication(applicationId);
    });
}

// Load applications data
async function loadApplicationsData() {
    try {
        const response = await fetch('/api/applications');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        const applications = data.applications || [];
        
        // Update application count
        document.getElementById('applicationCount').textContent = applications.length;
        
        // Display applications
        displayApplications(applications);
        
    } catch (error) {
        console.error('Error loading applications:', error);
        showError('Error loading applications data');
    }
}

// Display applications in table
function displayApplications(applications) {
    const tableBody = document.getElementById('applicationsTableBody');
    
    if (!tableBody) return;
    
    if (applications.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center py-4">
                    <i class="fas fa-inbox fa-2x text-muted mb-3"></i>
                    <p class="text-muted">No applications found</p>
                </td>
            </tr>
        `;
        return;
    }
    
    tableBody.innerHTML = applications.map(app => {
        // Determine status badge color
        let statusBadgeClass = 'bg-secondary';
        if (app.status === 'Pending') statusBadgeClass = 'bg-warning text-dark';
        if (app.status === 'Reviewed') statusBadgeClass = 'bg-info text-dark';
        if (app.status === 'Approved') statusBadgeClass = 'bg-success';
        if (app.status === 'Rejected') statusBadgeClass = 'bg-danger';
        
        // Determine AI score badge color
        let scoreBadgeClass = 'bg-secondary';
        if (app.ai_score >= 90) scoreBadgeClass = 'bg-success';
        else if (app.ai_score >= 80) scoreBadgeClass = 'bg-primary';
        else if (app.ai_score >= 70) scoreBadgeClass = 'bg-info text-dark';
        else scoreBadgeClass = 'bg-danger';
        
        return `
            <tr>
                <td>${app.id}</td>
                <td>${app.user_name}</td>
                <td>${app.job_title}</td>
                <td>${app.applied_date}</td>
                <td><span class="badge ${scoreBadgeClass}">${app.ai_score}</span></td>
                <td><span class="badge ${statusBadgeClass}">${app.status}</span></td>
                <td>
                    <button class="btn btn-sm btn-outline-primary me-1" onclick="viewApplication(${app.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-success me-1" onclick="approveApplication(${app.id})">
                        <i class="fas fa-check"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger" onclick="rejectApplication(${app.id})">
                        <i class="fas fa-times"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// Filter applications based on selected filters
function filterApplications() {
    const jobFilter = document.getElementById('jobFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;
    const dateFilter = document.getElementById('dateFilter').value;
    const scoreFilter = document.getElementById('scoreFilter').value;
    
    // Fetch all applications and then filter
    fetch('/api/applications')
        .then(response => response.json())
        .then(data => {
            let applications = data.applications || [];
            
            // Apply job filter
            if (jobFilter !== 'all') {
                applications = applications.filter(app => app.job_id.toString() === jobFilter);
            }
            
            // Apply status filter
            if (statusFilter !== 'all') {
                applications = applications.filter(app => app.status === statusFilter);
            }
            
            // Apply date filter
            if (dateFilter !== 'all') {
                const today = new Date();
                const appDates = applications.map(app => {
                    return {
                        ...app,
                        date_obj: new Date(app.applied_date)
                    };
                });
                
                if (dateFilter === 'today') {
                    applications = appDates.filter(app => 
                        app.date_obj.toDateString() === today.toDateString());
                } else if (dateFilter === 'week') {
                    const weekAgo = new Date();
                    weekAgo.setDate(today.getDate() - 7);
                    applications = appDates.filter(app => app.date_obj >= weekAgo);
                } else if (dateFilter === 'month') {
                    const monthAgo = new Date();
                    monthAgo.setMonth(today.getMonth() - 1);
                    applications = appDates.filter(app => app.date_obj >= monthAgo);
                }
            }
            
            // Apply score filter
            if (scoreFilter !== 'all') {
                const scoreValue = parseInt(scoreFilter);
                if (scoreValue === 90) {
                    applications = applications.filter(app => app.ai_score >= 90);
                } else if (scoreValue === 80) {
                    applications = applications.filter(app => app.ai_score >= 80 && app.ai_score < 90);
                } else if (scoreValue === 70) {
                    applications = applications.filter(app => app.ai_score >= 70 && app.ai_score < 80);
                } else if (scoreValue === 0) {
                    applications = applications.filter(app => app.ai_score < 70);
                }
            }
            
            // Update application count
            document.getElementById('applicationCount').textContent = applications.length;
            
            // Display filtered applications
            displayApplications(applications);
        })
        .catch(error => {
            console.error('Error filtering applications:', error);
            showError('Error filtering applications');
        });
}

// View application details
function viewApplication(applicationId) {
    // Fetch application details
    fetch('/api/applications')
        .then(response => response.json())
        .then(data => {
            const applications = data.applications || [];
            const application = applications.find(app => app.id === applicationId);
            
            if (!application) {
                showError('Application not found');
                return;
            }
            
            // Populate modal with application details
            document.getElementById('modalName').textContent = application.user_name;
            document.getElementById('modalEmail').textContent = application.user_email;
            document.getElementById('modalJobTitle').textContent = application.job_title;
            document.getElementById('modalDate').textContent = application.applied_date;
            
            // Set status badge
            const statusElement = document.getElementById('modalStatus');
            statusElement.textContent = application.status;
            statusElement.className = 'badge';
            if (application.status === 'Pending') statusElement.classList.add('bg-warning', 'text-dark');
            if (application.status === 'Reviewed') statusElement.classList.add('bg-info', 'text-dark');
            if (application.status === 'Approved') statusElement.classList.add('bg-success');
            if (application.status === 'Rejected') statusElement.classList.add('bg-danger');
            
            // Set AI score
            document.getElementById('modalScore').textContent = application.ai_score;
            
            // Set skills match
            const skillsMatchElement = document.getElementById('modalSkillsMatch');
            skillsMatchElement.innerHTML = application.skills_match.map(skill => 
                `<span class="badge bg-success me-1">${skill}</span>`
            ).join('');
            
            // Set missing skills
            const missingSkillsElement = document.getElementById('modalMissingSkills');
            missingSkillsElement.innerHTML = application.missing_skills.map(skill => 
                `<span class="badge bg-danger me-1">${skill}</span>`
            ).join('');
            
            // Set cover letter
            document.getElementById('modalCoverLetter').textContent = application.cover_letter;
            
            // Set resume link
            const resumeLink = document.getElementById('modalResumeLink');
            resumeLink.href = application.resume_url;
            
            // Set application ID for action buttons
            document.getElementById('modalApproveBtn').setAttribute('data-id', application.id);
            document.getElementById('modalRejectBtn').setAttribute('data-id', application.id);
            
            // Show modal
            const modal = new bootstrap.Modal(document.getElementById('applicationModal'));
            modal.show();
        })
        .catch(error => {
            console.error('Error viewing application:', error);
            showError('Error loading application details');
        });
}

// Approve application
function approveApplication(applicationId) {
    if (confirm('Are you sure you want to approve this application?')) {
        // In a real implementation, you would send an API request to update the status
        // For this demo, we'll just update the UI
        
        fetch('/api/applications')
            .then(response => response.json())
            .then(data => {
                const applications = data.applications || [];
                const updatedApplications = applications.map(app => {
                    if (app.id === parseInt(applicationId)) {
                        return { ...app, status: 'Approved' };
                    }
                    return app;
                });
                
                // Update UI
                displayApplications(updatedApplications);
                
                // Close modal if open
                const modalElement = document.getElementById('applicationModal');
                if (modalElement) {
                    const modal = bootstrap.Modal.getInstance(modalElement);
                    if (modal) modal.hide();
                }
                
                showSuccess('Application approved successfully!');
            })
            .catch(error => {
                console.error('Error approving application:', error);
                showError('Error approving application');
            });
    }
}

// Reject application
function rejectApplication(applicationId) {
    if (confirm('Are you sure you want to reject this application?')) {
        // In a real implementation, you would send an API request to update the status
        // For this demo, we'll just update the UI
        
        fetch('/api/applications')
            .then(response => response.json())
            .then(data => {
                const applications = data.applications || [];
                const updatedApplications = applications.map(app => {
                    if (app.id === parseInt(applicationId)) {
                        return { ...app, status: 'Rejected' };
                    }
                    return app;
                });
                
                // Update UI
                displayApplications(updatedApplications);
                
                // Close modal if open
                const modalElement = document.getElementById('applicationModal');
                if (modalElement) {
                    const modal = bootstrap.Modal.getInstance(modalElement);
                    if (modal) modal.hide();
                }
                
                showSuccess('Application rejected');
            })
            .catch(error => {
                console.error('Error rejecting application:', error);
                showError('Error rejecting application');
            });
    }
}

// Export applications data
function exportApplicationsData() {
    // In a real implementation, this would generate a CSV or Excel file
    // For this demo, we'll just show a success message
    showSuccess('Applications data exported successfully!');
}

// Update employer information
function updateEmployerInfo() {
    const userName = document.getElementById('userName');
    
    // Get user info from localStorage
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    if (currentUser && currentUser.email) {
        const displayName = currentUser.firstName && currentUser.lastName 
            ? `${currentUser.firstName} ${currentUser.lastName}`
            : currentUser.email.split('@')[0];
        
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