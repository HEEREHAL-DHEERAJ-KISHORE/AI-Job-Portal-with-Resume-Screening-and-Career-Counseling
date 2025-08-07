// Job Listings JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeJobListings();
    initializeSearch();
    initializeFilters();
    initializeApplicationModal();
});

let currentJobs = [];
let filteredJobs = [];

// Initialize job listings
function initializeJobListings() {
    loadJobs();
    initializeJobCards();
}

// Load jobs from API
async function loadJobs() {
    try {
        const response = await fetch('/api/jobs');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        currentJobs = await response.json();
        filteredJobs = [...currentJobs];
        
        updateJobCount();
        displayJobs(filteredJobs);
        
    } catch (error) {
        console.error('Error loading jobs:', error);
        showError('Error loading jobs. Please try again.');
    }
}

// Initialize job cards
function initializeJobCards() {
    // Event delegation for job card interactions
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('apply-btn')) {
            const jobId = parseInt(e.target.getAttribute('data-job-id'));
            openApplicationModal(jobId);
        }
        
        if (e.target.classList.contains('save-btn')) {
            const jobId = parseInt(e.target.getAttribute('data-job-id'));
            saveJob(jobId);
        }
    });
}

// Initialize search functionality
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    if (searchInput) {
        searchInput.addEventListener('input', debounce(performSearch, 300));
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }
}

// Initialize filters
function initializeFilters() {
    const locationFilter = document.getElementById('locationFilter');
    const experienceFilter = document.getElementById('experienceFilter');
    const sortFilter = document.getElementById('sortFilter');
    
    if (locationFilter) {
        locationFilter.addEventListener('change', applyFilters);
    }
    
    if (experienceFilter) {
        experienceFilter.addEventListener('change', applyFilters);
    }
    
    if (sortFilter) {
        sortFilter.addEventListener('change', applyFilters);
    }
}

// Initialize application modal
function initializeApplicationModal() {
    const applicationModal = document.getElementById('applicationModal');
    const submitApplicationBtn = document.getElementById('submitApplication');
    
    if (submitApplicationBtn) {
        submitApplicationBtn.addEventListener('click', submitApplication);
    }
}

// Perform search
function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    filteredJobs = currentJobs.filter(job => {
        const title = job.title.toLowerCase();
        const company = job.company.toLowerCase();
        const description = job.description.toLowerCase();
        const requirements = job.requirements.join(' ').toLowerCase();
        
        return title.includes(searchTerm) || 
               company.includes(searchTerm) || 
               description.includes(searchTerm) || 
               requirements.includes(searchTerm);
    });
    
    applyFilters();
}

// Apply filters
function applyFilters() {
    const locationFilter = document.getElementById('locationFilter').value;
    const experienceFilter = document.getElementById('experienceFilter').value;
    const sortFilter = document.getElementById('sortFilter').value;
    
    let filtered = [...filteredJobs];
    
    // Apply location filter
    if (locationFilter) {
        filtered = filtered.filter(job => job.location.includes(locationFilter));
    }
    
    // Apply experience filter
    if (experienceFilter) {
        filtered = filtered.filter(job => {
            // This is a simplified filter - in a real app, you'd have experience levels in job data
            return true;
        });
    }
    
    // Apply sorting
    switch (sortFilter) {
        case 'recent':
            filtered.sort((a, b) => new Date(b.posted_date) - new Date(a.posted_date));
            break;
        case 'relevance':
            // Sort by relevance (simplified)
            break;
        case 'salary':
            // Sort by salary (simplified)
            break;
    }
    
    displayJobs(filtered);
    updateJobCount(filtered.length);
}

// Display jobs
function displayJobs(jobs) {
    const jobListings = document.getElementById('jobListings');
    
    if (!jobListings) return;
    
    if (jobs.length === 0) {
        jobListings.innerHTML = `
            <div class="text-center py-5">
                <i class="fas fa-search fa-3x text-muted mb-3"></i>
                <h5 class="text-muted">No jobs found</h5>
                <p class="text-muted">Try adjusting your search criteria or filters</p>
            </div>
        `;
        return;
    }
    
    jobListings.innerHTML = jobs.map(job => `
        <div class="card border-0 shadow-sm mb-3 job-card" data-job-id="${job.id}">
            <div class="card-body">
                <div class="row">
                    <div class="col-md-8">
                        <h5 class="card-title fw-bold text-primary mb-2">${job.title}</h5>
                        <p class="text-muted mb-2">
                            <i class="fas fa-building me-2"></i>${job.company}
                        </p>
                        <p class="text-muted mb-2">
                            <i class="fas fa-map-marker-alt me-2"></i>${job.location}
                        </p>
                        <p class="text-muted mb-3">
                            <i class="fas fa-money-bill-wave me-2"></i>${job.salary}
                        </p>
                        <p class="card-text">${job.description.substring(0, 200)}...</p>
                        <div class="mb-3">
                            ${job.requirements.slice(0, 5).map(skill => 
                                `<span class="badge bg-light text-dark me-1">${skill}</span>`
                            ).join('')}
                            ${job.requirements.length > 5 ? 
                                `<span class="badge bg-secondary">+${job.requirements.length - 5} more</span>` : 
                                ''
                            }
                        </div>
                    </div>
                    <div class="col-md-4 text-md-end">
                        <div class="mb-3">
                            <span class="badge bg-success">Posted ${job.posted_date}</span>
                        </div>
                        <div class="d-grid gap-2">
                            <button class="btn btn-primary btn-sm apply-btn" data-job-id="${job.id}">
                                <i class="fas fa-paper-plane me-2"></i>Apply Now
                            </button>
                            <button class="btn btn-outline-primary btn-sm save-btn" data-job-id="${job.id}">
                                <i class="fas fa-bookmark me-2"></i>Save Job
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Update job count
function updateJobCount(count = null) {
    const jobCount = document.getElementById('jobCount');
    if (jobCount) {
        const displayCount = count !== null ? count : filteredJobs.length;
        jobCount.textContent = `Showing ${displayCount} jobs`;
    }
}

// Open application modal
function openApplicationModal(jobId) {
    const job = currentJobs.find(j => j.id === jobId);
    if (!job) return;
    
    const modal = document.getElementById('applicationModal');
    const modalJobTitle = document.getElementById('modalJobTitle');
    
    if (modalJobTitle) {
        modalJobTitle.textContent = job.title;
    }
    
    // Store job ID for submission
    modal.setAttribute('data-job-id', jobId);
    
    // Show modal
    const bootstrapModal = new bootstrap.Modal(modal);
    bootstrapModal.show();
}

// Submit application
async function submitApplication() {
    const modal = document.getElementById('applicationModal');
    const jobId = parseInt(modal.getAttribute('data-job-id'));
    const coverLetter = document.getElementById('coverLetter').value;
    const resumeSelect = document.getElementById('resumeSelect').value;
    
    if (!coverLetter.trim()) {
        showError('Please write a cover letter');
        return;
    }
    
    try {
        const response = await fetch('/api/apply_job', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                job_id: jobId,
                user_id: 'current_user', // Replace with actual user ID
                resume_text: coverLetter
            })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        
        // Close modal
        const bootstrapModal = bootstrap.Modal.getInstance(modal);
        bootstrapModal.hide();
        
        showSuccess('Application submitted successfully!');
        
        // Clear form
        document.getElementById('coverLetter').value = '';
        
    } catch (error) {
        console.error('Error submitting application:', error);
        showError('Error submitting application. Please try again.');
    }
}

// Save job
function saveJob(jobId) {
    try {
        const savedJobs = JSON.parse(localStorage.getItem('savedJobs') || '[]');
        
        if (!savedJobs.includes(jobId)) {
            savedJobs.push(jobId);
            localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
            showSuccess('Job saved successfully!');
        } else {
            showInfo('Job already saved');
        }
    } catch (error) {
        console.error('Error saving job:', error);
        showError('Error saving job');
    }
}

// Load more jobs
function loadMoreJobs() {
    // This would typically load more jobs from the server
    showInfo('Loading more jobs...');
}

// Create job alert
function createJobAlert() {
    const keywords = document.getElementById('alertKeywords').value;
    const location = document.getElementById('alertLocation').value;
    
    if (!keywords.trim() && !location.trim()) {
        showError('Please enter keywords or location for job alerts');
        return;
    }
    
    try {
        const alerts = JSON.parse(localStorage.getItem('jobAlerts') || '[]');
        const newAlert = {
            id: Date.now(),
            keywords: keywords,
            location: location,
            created: new Date().toISOString()
        };
        
        alerts.push(newAlert);
        localStorage.setItem('jobAlerts', JSON.stringify(alerts));
        
        showSuccess('Job alert created successfully!');
        
        // Clear form
        document.getElementById('alertKeywords').value = '';
        document.getElementById('alertLocation').value = '';
        
    } catch (error) {
        console.error('Error creating job alert:', error);
        showError('Error creating job alert');
    }
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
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