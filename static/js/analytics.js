// Analytics Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeAnalyticsDashboard();
    initializeLogout();
});

// Initialize analytics dashboard
function initializeAnalyticsDashboard() {
    updateEmployerInfo();
    setupEventListeners();
    loadAnalyticsData();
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
    // Export report button
    const exportReportBtn = document.getElementById('exportReportBtn');
    if (exportReportBtn) {
        exportReportBtn.addEventListener('click', exportAnalyticsReport);
    }
}

// Load analytics data
async function loadAnalyticsData() {
    try {
        // Load applications data
        const applicationsResponse = await fetch('/api/applications');
        if (!applicationsResponse.ok) {
            throw new Error(`HTTP error! status: ${applicationsResponse.status}`);
        }
        const applicationsData = await applicationsResponse.json();
        const applications = applicationsData.applications || [];
        
        // Load jobs data
        const jobsResponse = await fetch('/api/jobs');
        if (!jobsResponse.ok) {
            throw new Error(`HTTP error! status: ${jobsResponse.status}`);
        }
        const jobsData = await jobsResponse.json();
        const jobs = jobsData.jobs || [];
        
        // Update summary stats
        updateSummaryStats(jobs, applications);
        
        // Generate charts
        generateApplicationsByJobChart(jobs, applications);
        generateApplicationsByStatusChart(applications);
        generateApplicationsTimelineChart(applications);
        generateAIScoreChart(applications);
        generateTopSkillsChart(applications);
        
    } catch (error) {
        console.error('Error loading analytics data:', error);
        showError('Error loading analytics data');
    }
}

// Update summary statistics
function updateSummaryStats(jobs, applications) {
    // Update total jobs
    const totalJobsElement = document.getElementById('totalJobs');
    if (totalJobsElement) {
        totalJobsElement.textContent = jobs.length;
    }
    
    // Update total applications
    const totalApplicationsElement = document.getElementById('totalApplications');
    if (totalApplicationsElement) {
        totalApplicationsElement.textContent = applications.length;
    }
    
    // Update total views (simulated data)
    const totalViewsElement = document.getElementById('totalViews');
    if (totalViewsElement) {
        // In a real app, this would come from analytics tracking
        const totalViews = jobs.length * 15; // Simulate ~15 views per job
        totalViewsElement.textContent = totalViews;
    }
    
    // Update conversion rate
    const conversionRateElement = document.getElementById('conversionRate');
    if (conversionRateElement) {
        // Calculate conversion rate (applications / views)
        const totalViews = jobs.length * 15; // From above
        const conversionRate = totalViews > 0 ? Math.round((applications.length / totalViews) * 100) : 0;
        conversionRateElement.textContent = `${conversionRate}%`;
    }
}

// Generate Applications by Job chart
function generateApplicationsByJobChart(jobs, applications) {
    const canvas = document.getElementById('applicationsByJobChart');
    if (!canvas) return;
    
    // Count applications by job
    const applicationsByJob = {};
    jobs.forEach(job => {
        applicationsByJob[job.id] = {
            count: 0,
            title: job.title
        };
    });
    
    applications.forEach(app => {
        if (applicationsByJob[app.job_id]) {
            applicationsByJob[app.job_id].count++;
        }
    });
    
    // Prepare data for chart
    const labels = [];
    const data = [];
    const backgroundColors = [
        'rgba(54, 162, 235, 0.7)',
        'rgba(255, 99, 132, 0.7)',
        'rgba(255, 206, 86, 0.7)',
        'rgba(75, 192, 192, 0.7)',
        'rgba(153, 102, 255, 0.7)'
    ];
    
    let colorIndex = 0;
    for (const jobId in applicationsByJob) {
        labels.push(applicationsByJob[jobId].title);
        data.push(applicationsByJob[jobId].count);
        colorIndex = (colorIndex + 1) % backgroundColors.length;
    }
    
    // Create chart
    new Chart(canvas, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: backgroundColors.slice(0, labels.length),
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'right',
                }
            }
        }
    });
}

// Generate Applications by Status chart
function generateApplicationsByStatusChart(applications) {
    const canvas = document.getElementById('applicationsByStatusChart');
    if (!canvas) return;
    
    // Count applications by status
    const statusCounts = {
        'Pending': 0,
        'Reviewed': 0,
        'Approved': 0,
        'Rejected': 0
    };
    
    applications.forEach(app => {
        if (statusCounts[app.status] !== undefined) {
            statusCounts[app.status]++;
        }
    });
    
    // Prepare data for chart
    const labels = Object.keys(statusCounts);
    const data = Object.values(statusCounts);
    const backgroundColors = {
        'Pending': 'rgba(255, 193, 7, 0.7)',   // warning
        'Reviewed': 'rgba(13, 202, 240, 0.7)',  // info
        'Approved': 'rgba(25, 135, 84, 0.7)',   // success
        'Rejected': 'rgba(220, 53, 69, 0.7)'    // danger
    };
    
    // Create chart
    new Chart(canvas, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: labels.map(label => backgroundColors[label]),
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'right',
                }
            }
        }
    });
}

// Generate Applications Timeline chart
function generateApplicationsTimelineChart(applications) {
    const canvas = document.getElementById('applicationsTimelineChart');
    if (!canvas) return;
    
    // Group applications by date
    const applicationsByDate = {};
    
    // Create a date range for the last 7 days
    const dateLabels = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateString = date.toISOString().split('T')[0];
        dateLabels.push(dateString);
        applicationsByDate[dateString] = 0;
    }
    
    // Count applications by date
    applications.forEach(app => {
        const appDate = app.applied_date;
        if (applicationsByDate[appDate] !== undefined) {
            applicationsByDate[appDate]++;
        }
    });
    
    // Prepare data for chart
    const data = dateLabels.map(date => applicationsByDate[date] || 0);
    
    // Format dates for display
    const formattedLabels = dateLabels.map(date => {
        const [year, month, day] = date.split('-');
        return `${month}/${day}`;
    });
    
    // Create chart
    new Chart(canvas, {
        type: 'line',
        data: {
            labels: formattedLabels,
            datasets: [{
                label: 'Applications',
                data: data,
                borderColor: 'rgba(13, 110, 253, 1)',
                backgroundColor: 'rgba(13, 110, 253, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// Generate AI Score Distribution chart
function generateAIScoreChart(applications) {
    const canvas = document.getElementById('aiScoreChart');
    if (!canvas) return;
    
    // Group AI scores into ranges
    const scoreRanges = {
        '90-100': 0,
        '80-89': 0,
        '70-79': 0,
        '60-69': 0,
        'Below 60': 0
    };
    
    applications.forEach(app => {
        const score = app.ai_score;
        if (score >= 90) {
            scoreRanges['90-100']++;
        } else if (score >= 80) {
            scoreRanges['80-89']++;
        } else if (score >= 70) {
            scoreRanges['70-79']++;
        } else if (score >= 60) {
            scoreRanges['60-69']++;
        } else {
            scoreRanges['Below 60']++;
        }
    });
    
    // Prepare data for chart
    const labels = Object.keys(scoreRanges);
    const data = Object.values(scoreRanges);
    const backgroundColors = [
        'rgba(25, 135, 84, 0.7)',   // 90-100: success
        'rgba(13, 110, 253, 0.7)',  // 80-89: primary
        'rgba(13, 202, 240, 0.7)',  // 70-79: info
        'rgba(255, 193, 7, 0.7)',   // 60-69: warning
        'rgba(220, 53, 69, 0.7)'    // Below 60: danger
    ];
    
    // Create chart
    new Chart(canvas, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Number of Applicants',
                data: data,
                backgroundColor: backgroundColors,
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// Generate Top Skills chart
function generateTopSkillsChart(applications) {
    const canvas = document.getElementById('topSkillsChart');
    if (!canvas) return;
    
    // Count skills across all applications
    const skillCounts = {};
    
    applications.forEach(app => {
        if (app.skills_match && Array.isArray(app.skills_match)) {
            app.skills_match.forEach(skill => {
                skillCounts[skill] = (skillCounts[skill] || 0) + 1;
            });
        }
    });
    
    // Sort skills by count and take top 10
    const topSkills = Object.entries(skillCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);
    
    // Prepare data for chart
    const labels = topSkills.map(skill => skill[0]);
    const data = topSkills.map(skill => skill[1]);
    
    // Create chart
    new Chart(canvas, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Number of Applicants',
                data: data,
                backgroundColor: 'rgba(13, 110, 253, 0.7)',
                borderWidth: 1
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            scales: {
                x: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// Export analytics report
function exportAnalyticsReport() {
    // In a real implementation, this would generate a PDF or Excel report
    // For this demo, we'll just show a success message
    showSuccess('Analytics report exported successfully!');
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