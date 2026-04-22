/**
 * Job Matching functionality using Gemini AI
 * This script handles the job matching form and displays the results
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the job matching form
    initJobMatchingForm();
});

/**
 * Initialize the job matching form
 */
function initJobMatchingForm() {
    const jobMatchingForm = document.getElementById('job-matching-form');
    const resumeTextarea = document.getElementById('resume-text');
    const jobDescriptionTextarea = document.getElementById('job-description');
    const matchingResultsSection = document.getElementById('matching-results');
    const loadingSection = document.getElementById('loading-section');
    
    if (jobMatchingForm) {
        jobMatchingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleJobMatching();
        });
    }
    
    // Initialize the "New Match" button if it exists
    const newMatchButton = document.getElementById('new-match-button');
    if (newMatchButton) {
        newMatchButton.addEventListener('click', function() {
            // Hide results and show form
            if (matchingResultsSection) matchingResultsSection.style.display = 'none';
            if (jobMatchingForm) jobMatchingForm.style.display = 'block';
        });
    }
    
    /**
     * Handle the job matching form submission
     */
    function handleJobMatching() {
        // Get form data
        const resumeText = resumeTextarea.value.trim();
        const jobDescription = jobDescriptionTextarea.value.trim();
        
        // Validate inputs
        if (!resumeText) {
            showError('Please enter your resume text');
            return;
        }
        
        if (!jobDescription) {
            showError('Please enter the job description');
            return;
        }
        
        // Show loading section
        if (jobMatchingForm) jobMatchingForm.style.display = 'none';
        if (loadingSection) {
            loadingSection.style.display = 'block';
            document.getElementById('loading-message').textContent = 'Analyzing match using Gemini AI...';
        }
        
        // Send data to API
        fetch('/api/job_matching', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                resume_text: resumeText,
                job_description: jobDescription
            })
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            // Hide loading section
            if (loadingSection) loadingSection.style.display = 'none';
            
            // Check if there's an error in the response
            if (data.error) {
                showError('Error: ' + data.error);
                if (jobMatchingForm) jobMatchingForm.style.display = 'block';
                return;
            }
            
            // Display the results
            displayMatchResults(data);
        })
        .catch(error => {
            console.error('Error:', error);
            if (loadingSection) loadingSection.style.display = 'none';
            if (jobMatchingForm) jobMatchingForm.style.display = 'block';
            showError('Error: ' + error.message);
        });
    }
    
    /**
     * Display the job matching results
     * @param {Object} data - The job matching results
     */
    function displayMatchResults(data) {
        if (!matchingResultsSection) return;
        
        // Show the results section
        matchingResultsSection.style.display = 'block';
        
        // Display match percentage
        const matchPercentageElement = document.getElementById('match-percentage');
        if (matchPercentageElement) {
            matchPercentageElement.textContent = data.match_percentage + '%';
            
            // Set color based on match percentage
            if (data.match_percentage >= 80) {
                matchPercentageElement.className = 'text-success';
            } else if (data.match_percentage >= 60) {
                matchPercentageElement.className = 'text-warning';
            } else {
                matchPercentageElement.className = 'text-danger';
            }
        }
        
        // Display matching skills
        const matchingSkillsList = document.getElementById('matching-skills');
        if (matchingSkillsList && data.matching_skills) {
            matchingSkillsList.innerHTML = '';
            data.matching_skills.forEach(skill => {
                const li = document.createElement('li');
                li.className = 'list-group-item';
                li.textContent = skill;
                matchingSkillsList.appendChild(li);
            });
        }
        
        // Display missing skills
        const missingSkillsList = document.getElementById('missing-skills');
        if (missingSkillsList && data.missing_skills) {
            missingSkillsList.innerHTML = '';
            data.missing_skills.forEach(skill => {
                const li = document.createElement('li');
                li.className = 'list-group-item';
                li.textContent = skill;
                missingSkillsList.appendChild(li);
            });
        }
        
        // Display recommendations
        const recommendationsList = document.getElementById('recommendations');
        if (recommendationsList && data.recommendations) {
            recommendationsList.innerHTML = '';
            data.recommendations.forEach(recommendation => {
                const li = document.createElement('li');
                li.className = 'list-group-item';
                li.textContent = recommendation;
                recommendationsList.appendChild(li);
            });
        }
        
        // Display overall assessment
        const overallAssessmentElement = document.getElementById('overall-assessment');
        if (overallAssessmentElement && data.overall_assessment) {
            overallAssessmentElement.textContent = data.overall_assessment;
        }
    }
    
    /**
     * Show an error message
     * @param {string} message - The error message to display
     */
    function showError(message) {
        if (window.utils && window.utils.showNotification) {
            window.utils.showNotification('error', message);
        } else {
            alert('Error: ' + message);
        }
    }
    
    /**
     * Show a success message
     * @param {string} message - The success message to display
     */
    function showSuccess(message) {
        if (window.utils && window.utils.showNotification) {
            window.utils.showNotification('success', message);
        } else {
            alert('Success: ' + message);
        }
    }
};