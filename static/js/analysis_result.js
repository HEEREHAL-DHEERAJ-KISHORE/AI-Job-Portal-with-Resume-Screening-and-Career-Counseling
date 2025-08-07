// Analysis Result JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeAnalysisResult();
    loadAnalysisData();
});

// Initialize analysis result page
function initializeAnalysisResult() {
    // Initialize print functionality
    initializePrint();
    
    // Initialize save functionality
    initializeSave();
}

// Load analysis data
function loadAnalysisData() {
    // Get analysis data from localStorage or URL parameters
    const analysisData = getAnalysisData();
    
    if (analysisData) {
        displayAnalysisData(analysisData);
    } else {
        showNoDataMessage();
    }
}

// Get analysis data
function getAnalysisData() {
    // Try to get from localStorage first
    const savedAnalyses = JSON.parse(localStorage.getItem('resumeAnalyses') || '[]');
    
    if (savedAnalyses.length > 0) {
        return savedAnalyses[savedAnalyses.length - 1]; // Get the latest analysis
    }
    
    // Try to get from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const analysisId = urlParams.get('analysis_id');
    
    if (analysisId) {
        return savedAnalyses.find(analysis => analysis.id === analysisId);
    }
    
    return null;
}

// Display analysis data
function displayAnalysisData(analysisData) {
    // Update overall score
    updateOverallScore(analysisData.rating || 8.5);
    
    // Update counts
    updateCounts(analysisData);
    
    // Display detailed sections
    displayStrengths(analysisData.strengths || []);
    displayImprovements(analysisData.improvements || []);
    displayExtractedSkills(analysisData.extracted_skills || []);
    displayMissingSkills(analysisData.missing_skills || []);
    displayCareerSuggestions(analysisData.career_suggestions || []);
    displayRecommendations(analysisData.recommendations || '');
    displayActionPlan(analysisData.action_plan || '');
}

// Update overall score
function updateOverallScore(score) {
    const overallScore = document.getElementById('overallScore');
    const progressBar = document.querySelector('.progress-bar');
    
    if (overallScore) {
        overallScore.textContent = score;
    }
    
    if (progressBar) {
        progressBar.style.width = `${score * 10}%`;
    }
}

// Update counts
function updateCounts(analysisData) {
    const strengthsCount = document.getElementById('strengthsCount');
    const improvementsCount = document.getElementById('improvementsCount');
    
    if (strengthsCount) {
        strengthsCount.textContent = analysisData.strengths ? analysisData.strengths.length : 0;
    }
    
    if (improvementsCount) {
        improvementsCount.textContent = analysisData.improvements ? analysisData.improvements.length : 0;
    }
}

// Display strengths
function displayStrengths(strengths) {
    const container = document.getElementById('strengthsList');
    
    if (!container) return;
    
    if (strengths.length === 0) {
        container.innerHTML = '<p class="text-muted">No specific strengths identified.</p>';
        return;
    }
    
    container.innerHTML = strengths.map(strength => `
        <div class="strength-item mb-2">
            <i class="fas fa-check-circle text-success me-2"></i>
            <span>${strength}</span>
        </div>
    `).join('');
}

// Display improvements
function displayImprovements(improvements) {
    const container = document.getElementById('improvementsList');
    
    if (!container) return;
    
    if (improvements.length === 0) {
        container.innerHTML = '<p class="text-muted">No specific improvements needed.</p>';
        return;
    }
    
    container.innerHTML = improvements.map(improvement => `
        <div class="improvement-item mb-2">
            <i class="fas fa-exclamation-triangle text-warning me-2"></i>
            <span>${improvement}</span>
        </div>
    `).join('');
}

// Display extracted skills
function displayExtractedSkills(skills) {
    const container = document.getElementById('extractedSkillsList');
    
    if (!container) return;
    
    if (skills.length === 0) {
        container.innerHTML = '<p class="text-muted">No skills identified.</p>';
        return;
    }
    
    container.innerHTML = `
        <div class="skills-container">
            ${skills.map(skill => 
                `<span class="badge bg-info me-1 mb-1">${skill}</span>`
            ).join('')}
        </div>
    `;
}

// Display missing skills
function displayMissingSkills(skills) {
    const container = document.getElementById('missingSkillsList');
    
    if (!container) return;
    
    if (skills.length === 0) {
        container.innerHTML = '<p class="text-muted">No additional skills recommended.</p>';
        return;
    }
    
    container.innerHTML = skills.map(skill => `
        <div class="skill-item mb-2">
            <i class="fas fa-plus-circle text-danger me-2"></i>
            <span>${skill}</span>
        </div>
    `).join('');
}

// Display career suggestions
function displayCareerSuggestions(suggestions) {
    const container = document.getElementById('careerSuggestionsList');
    
    if (!container) return;
    
    if (suggestions.length === 0) {
        container.innerHTML = '<p class="text-muted">No career suggestions available.</p>';
        return;
    }
    
    container.innerHTML = suggestions.map(suggestion => `
        <div class="career-item mb-2">
            <i class="fas fa-road text-primary me-2"></i>
            <span>${suggestion}</span>
        </div>
    `).join('');
}

// Display recommendations
function displayRecommendations(recommendations) {
    const container = document.getElementById('recommendationsList');
    
    if (!container) return;
    
    if (!recommendations) {
        container.innerHTML = '<p class="text-muted">No specific recommendations available.</p>';
        return;
    }
    
    container.innerHTML = `
        <div class="recommendations-content">
            <p>${recommendations}</p>
        </div>
    `;
}

// Display action plan
function displayActionPlan(actionPlan) {
    const container = document.getElementById('actionPlan');
    
    if (!container) return;
    
    if (!actionPlan) {
        container.innerHTML = '<p class="text-muted">No action plan available.</p>';
        return;
    }
    
    container.innerHTML = `
        <div class="action-plan-content">
            <p>${actionPlan}</p>
        </div>
    `;
}

// Show no data message
function showNoDataMessage() {
    const mainContent = document.querySelector('.card-body');
    
    if (mainContent) {
        mainContent.innerHTML = `
            <div class="text-center py-5">
                <i class="fas fa-file-alt fa-3x text-muted mb-3"></i>
                <h4 class="text-muted">No Analysis Data Found</h4>
                <p class="text-muted">Please upload and analyze a resume first.</p>
                <a href="/resume_upload" class="btn btn-primary">
                    <i class="fas fa-upload me-2"></i>Upload Resume
                </a>
            </div>
        `;
    }
}

// Initialize print functionality
function initializePrint() {
    // Print functionality is handled by the onclick="window.print()" in HTML
    console.log('Print functionality initialized');
}

// Initialize save functionality
function initializeSave() {
    // Save functionality is handled by the onclick="saveAnalysis()" in HTML
    console.log('Save functionality initialized');
}

// Save analysis
function saveAnalysis() {
    const analysisData = getAnalysisData();
    
    if (!analysisData) {
        showError('No analysis data to save');
        return;
    }
    
    try {
        // Create a downloadable file
        const dataStr = JSON.stringify(analysisData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `resume-analysis-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        showSuccess('Analysis saved successfully!');
        
    } catch (error) {
        console.error('Error saving analysis:', error);
        showError('Error saving analysis');
    }
}

// Export to PDF (placeholder for future implementation)
function exportToPDF() {
    showInfo('PDF export functionality coming soon!');
}

// Share analysis (placeholder for future implementation)
function shareAnalysis() {
    showInfo('Share functionality coming soon!');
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