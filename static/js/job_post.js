// Job Posting JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeJobPostForm();
    initializeAISuggestions();
    initializePreview();
});

// Initialize job posting form
function initializeJobPostForm() {
    const jobPostForm = document.getElementById('jobPostForm');
    if (jobPostForm) {
        jobPostForm.addEventListener('submit', handleJobPost);
    }
    
    // Initialize form validation
    initializeFormValidation();
}

// Initialize AI suggestions
function initializeAISuggestions() {
    const aiSuggestBtn = document.getElementById('aiSuggestBtn');
    const generateSuggestionsBtn = document.getElementById('generateSuggestionsBtn');
    const applySuggestionsBtn = document.getElementById('applySuggestionsBtn');
    
    if (aiSuggestBtn) {
        aiSuggestBtn.addEventListener('click', openAISuggestionsModal);
    }
    
    if (generateSuggestionsBtn) {
        generateSuggestionsBtn.addEventListener('click', generateAISuggestions);
    }
    
    if (applySuggestionsBtn) {
        applySuggestionsBtn.addEventListener('click', applyAISuggestions);
    }
}

// Initialize preview functionality
function initializePreview() {
    const previewBtn = document.getElementById('previewBtn');
    const postFromPreviewBtn = document.getElementById('postFromPreviewBtn');
    
    if (previewBtn) {
        previewBtn.addEventListener('click', previewJobPost);
    }
    
    if (postFromPreviewBtn) {
        postFromPreviewBtn.addEventListener('click', postJobFromPreview);
    }
}

// Initialize form validation
function initializeFormValidation() {
    const requiredFields = document.querySelectorAll('input[required], select[required], textarea[required]');
    
    requiredFields.forEach(field => {
        field.addEventListener('blur', validateField);
        field.addEventListener('input', clearFieldError);
    });
}

// Validate individual field
function validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, 'This field is required');
    } else {
        clearFieldError(event);
    }
}

// Show field error
function showFieldError(field, message) {
    field.classList.add('is-invalid');
    
    let errorElement = field.parentNode.querySelector('.invalid-feedback');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'invalid-feedback';
        field.parentNode.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
}

// Clear field error
function clearFieldError(event) {
    const field = event.target;
    field.classList.remove('is-invalid');
    
    const errorElement = field.parentNode.querySelector('.invalid-feedback');
    if (errorElement) {
        errorElement.remove();
    }
}

// Handle job post form submission
async function handleJobPost(e) {
    e.preventDefault();
    
    if (!validateForm()) {
        showError('Please fill in all required fields');
        return;
    }
    
    const formData = collectFormData();
    
    try {
        showLoading('Posting job...');
        
        const response = await fetch('/api/post_job', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        
        showSuccess('Job posted successfully!');
        
        // Redirect to employer dashboard
        setTimeout(() => {
            window.location.href = '/employer_dashboard';
        }, 1500);
        
    } catch (error) {
        console.error('Error posting job:', error);
        showError('Error posting job. Please try again.');
        hideLoading();
    }
}

// Validate form
function validateForm() {
    const requiredFields = document.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            showFieldError(field, 'This field is required');
            isValid = false;
        }
    });
    
    return isValid;
}

// Collect form data
function collectFormData() {
    return {
        title: document.getElementById('jobTitle').value,
        company: document.getElementById('companyName').value,
        location: document.getElementById('jobLocation').value,
        job_type: document.getElementById('jobType').value,
        experience_level: document.getElementById('experienceLevel').value,
        salary: document.getElementById('salaryRange').value,
        description: document.getElementById('jobDescription').value,
        responsibilities: document.getElementById('jobResponsibilities').value,
        benefits: document.getElementById('jobBenefits').value,
        required_skills: document.getElementById('requiredSkills').value.split(',').map(s => s.trim()).filter(s => s),
        preferred_skills: document.getElementById('preferredSkills').value.split(',').map(s => s.trim()).filter(s => s),
        education: document.getElementById('education').value,
        certifications: document.getElementById('certifications').value,
        application_deadline: document.getElementById('applicationDeadline').value,
        start_date: document.getElementById('startDate').value,
        contact_email: document.getElementById('contactEmail').value,
        application_instructions: document.getElementById('applicationInstructions').value,
        enable_ai_screening: document.getElementById('enableAIScreening').checked,
        enable_skill_matching: document.getElementById('enableSkillMatching').checked
    };
}

// Open AI suggestions modal
function openAISuggestionsModal() {
    const modal = document.getElementById('aiSuggestionsModal');
    const bootstrapModal = new bootstrap.Modal(modal);
    bootstrapModal.show();
}

// Generate AI suggestions
async function generateAISuggestions() {
    const jobTitle = document.getElementById('aiJobTitle').value;
    const industry = document.getElementById('aiIndustry').value;
    
    if (!jobTitle.trim()) {
        showError('Please enter a job title for AI analysis');
        return;
    }
    
    try {
        showLoading('Generating AI suggestions...');
        
        // In a real implementation, this would call the AI API
        const suggestions = await generateMockAISuggestions(jobTitle, industry);
        
        displayAISuggestions(suggestions);
        hideLoading();
        
    } catch (error) {
        console.error('Error generating AI suggestions:', error);
        showError('Error generating AI suggestions. Please try again.');
        hideLoading();
    }
}

// Generate mock AI suggestions (replace with real AI API call)
async function generateMockAISuggestions(jobTitle, industry) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return {
        description: `We are seeking a talented ${jobTitle} to join our dynamic team. The ideal candidate will have strong technical skills and a passion for innovation.`,
        responsibilities: [
            'Develop and maintain high-quality software solutions',
            'Collaborate with cross-functional teams',
            'Participate in code reviews and technical discussions',
            'Contribute to architectural decisions'
        ],
        required_skills: ['JavaScript', 'Python', 'React', 'Node.js', 'Git'],
        preferred_skills: ['AWS', 'Docker', 'MongoDB', 'TypeScript'],
        benefits: [
            'Competitive salary and benefits package',
            'Flexible work arrangements',
            'Professional development opportunities',
            'Health and wellness programs'
        ]
    };
}

// Display AI suggestions
function displayAISuggestions(suggestions) {
    const suggestionsContainer = document.getElementById('aiSuggestions');
    
    suggestionsContainer.innerHTML = `
        <div class="ai-suggestions-content">
            <h6 class="fw-bold mb-3">AI-Generated Suggestions:</h6>
            
            <div class="mb-3">
                <label class="form-label fw-bold">Job Description:</label>
                <textarea class="form-control" rows="4" readonly>${suggestions.description}</textarea>
            </div>
            
            <div class="mb-3">
                <label class="form-label fw-bold">Responsibilities:</label>
                <textarea class="form-control" rows="4" readonly>${suggestions.responsibilities.join('\n')}</textarea>
            </div>
            
            <div class="mb-3">
                <label class="form-label fw-bold">Required Skills:</label>
                <input type="text" class="form-control" value="${suggestions.required_skills.join(', ')}" readonly>
            </div>
            
            <div class="mb-3">
                <label class="form-label fw-bold">Preferred Skills:</label>
                <input type="text" class="form-control" value="${suggestions.preferred_skills.join(', ')}" readonly>
            </div>
            
            <div class="mb-3">
                <label class="form-label fw-bold">Benefits:</label>
                <textarea class="form-control" rows="3" readonly>${suggestions.benefits.join('\n')}</textarea>
            </div>
        </div>
    `;
}

// Apply AI suggestions
function applyAISuggestions() {
    const suggestionsContainer = document.getElementById('aiSuggestions');
    const suggestions = suggestionsContainer.querySelector('.ai-suggestions-content');
    
    if (!suggestions) {
        showError('No suggestions to apply');
        return;
    }
    
    // Apply suggestions to form fields
    const description = suggestions.querySelector('textarea').value;
    const responsibilities = suggestions.querySelectorAll('textarea')[1].value;
    const requiredSkills = suggestions.querySelectorAll('input')[0].value;
    const preferredSkills = suggestions.querySelectorAll('input')[1].value;
    const benefits = suggestions.querySelectorAll('textarea')[2].value;
    
    document.getElementById('jobDescription').value = description;
    document.getElementById('jobResponsibilities').value = responsibilities;
    document.getElementById('requiredSkills').value = requiredSkills;
    document.getElementById('preferredSkills').value = preferredSkills;
    document.getElementById('jobBenefits').value = benefits;
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('aiSuggestionsModal'));
    modal.hide();
    
    showSuccess('AI suggestions applied successfully!');
}

// Preview job post
function previewJobPost() {
    if (!validateForm()) {
        showError('Please fill in all required fields before previewing');
        return;
    }
    
    const formData = collectFormData();
    displayJobPreview(formData);
    
    // Open preview modal
    const modal = document.getElementById('previewModal');
    const bootstrapModal = new bootstrap.Modal(modal);
    bootstrapModal.show();
}

// Display job preview
function displayJobPreview(jobData) {
    const previewContainer = document.getElementById('jobPreview');
    
    previewContainer.innerHTML = `
        <div class="job-preview">
            <div class="card">
                <div class="card-header">
                    <h4 class="fw-bold">${jobData.title}</h4>
                    <p class="text-muted mb-0">${jobData.company} • ${jobData.location}</p>
                </div>
                <div class="card-body">
                    <div class="row mb-3">
                        <div class="col-md-6">
                            <strong>Job Type:</strong> ${jobData.job_type}
                        </div>
                        <div class="col-md-6">
                            <strong>Experience Level:</strong> ${jobData.experience_level}
                        </div>
                    </div>
                    
                    <div class="row mb-3">
                        <div class="col-md-6">
                            <strong>Salary:</strong> ${jobData.salary || 'Not specified'}
                        </div>
                        <div class="col-md-6">
                            <strong>Education:</strong> ${jobData.education || 'Not specified'}
                        </div>
                    </div>
                    
                    <div class="mb-3">
                        <strong>Job Description:</strong>
                        <p>${jobData.description}</p>
                    </div>
                    
                    ${jobData.responsibilities ? `
                        <div class="mb-3">
                            <strong>Responsibilities:</strong>
                            <p>${jobData.responsibilities}</p>
                        </div>
                    ` : ''}
                    
                    <div class="mb-3">
                        <strong>Required Skills:</strong>
                        <div class="mt-2">
                            ${jobData.required_skills.map(skill => 
                                `<span class="badge bg-primary me-1">${skill}</span>`
                            ).join('')}
                        </div>
                    </div>
                    
                    ${jobData.preferred_skills.length > 0 ? `
                        <div class="mb-3">
                            <strong>Preferred Skills:</strong>
                            <div class="mt-2">
                                ${jobData.preferred_skills.map(skill => 
                                    `<span class="badge bg-secondary me-1">${skill}</span>`
                                ).join('')}
                            </div>
                        </div>
                    ` : ''}
                    
                    ${jobData.benefits ? `
                        <div class="mb-3">
                            <strong>Benefits:</strong>
                            <p>${jobData.benefits}</p>
                        </div>
                    ` : ''}
                    
                    <div class="row">
                        <div class="col-md-6">
                            <strong>Contact Email:</strong> ${jobData.contact_email}
                        </div>
                        <div class="col-md-6">
                            <strong>AI Screening:</strong> ${jobData.enable_ai_screening ? 'Enabled' : 'Disabled'}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Post job from preview
function postJobFromPreview() {
    // Close preview modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('previewModal'));
    modal.hide();
    
    // Submit the form
    document.getElementById('jobPostForm').dispatchEvent(new Event('submit'));
}

// Save draft
function saveDraft() {
    const formData = collectFormData();
    
    try {
        const drafts = JSON.parse(localStorage.getItem('jobDrafts') || '[]');
        const newDraft = {
            id: Date.now(),
            data: formData,
            created: new Date().toISOString()
        };
        
        drafts.push(newDraft);
        localStorage.setItem('jobDrafts', JSON.stringify(drafts));
        
        showSuccess('Draft saved successfully!');
        
    } catch (error) {
        console.error('Error saving draft:', error);
        showError('Error saving draft');
    }
}

// Show loading
function showLoading(message = 'Processing...') {
    // Create loading overlay
    const overlay = document.createElement('div');
    overlay.className = 'loading-overlay';
    overlay.innerHTML = `
        <div class="loading-content">
            <div class="spinner-border text-primary mb-3" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
            <p class="text-muted">${message}</p>
        </div>
    `;
    
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
    `;
    
    document.body.appendChild(overlay);
}

// Hide loading
function hideLoading() {
    const overlay = document.querySelector('.loading-overlay');
    if (overlay) {
        overlay.remove();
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