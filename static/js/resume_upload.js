// Resume Upload and Analysis JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Redirect to Streamlit app
    window.location.href = 'https://resume-h6f6bhl8fyzthhwgoazt4u.streamlit.app/';
    
    // The code below will only run if the redirect fails
    initializeResumeUpload();
    initializeDragAndDrop();
    initializeButtons();
});

let currentFile = null;
let resumeText = '';

// Initialize resume upload functionality
function initializeResumeUpload() {
    const fileInput = document.getElementById('resumeFile');
    const uploadArea = document.getElementById('uploadArea');
    
    if (fileInput) {
        fileInput.addEventListener('change', handleFileSelect);
    }
    
    if (uploadArea) {
        uploadArea.addEventListener('click', () => fileInput.click());
    }
}

// Initialize drag and drop functionality
function initializeDragAndDrop() {
    const uploadArea = document.getElementById('uploadArea');
    
    if (uploadArea) {
        uploadArea.addEventListener('dragover', handleDragOver);
        uploadArea.addEventListener('dragleave', handleDragLeave);
        uploadArea.addEventListener('drop', handleDrop);
    }
}

// Initialize button event listeners
function initializeButtons() {
    const analyzeBtn = document.getElementById('analyzeBtn');
    const saveBtn = document.getElementById('saveBtn');
    const uploadNewBtn = document.getElementById('uploadNewBtn');
    
    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', analyzeResume);
    }
    
    if (saveBtn) {
        saveBtn.addEventListener('click', saveAnalysis);
    }
    
    if (uploadNewBtn) {
        uploadNewBtn.addEventListener('click', uploadNewResume);
    }
}

// Handle file selection
function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        processFile(file);
    }
}

// Handle drag over
function handleDragOver(event) {
    event.preventDefault();
    event.stopPropagation();
    const uploadArea = document.getElementById('uploadArea');
    uploadArea.classList.add('dragover');
}

// Handle drag leave
function handleDragLeave(event) {
    event.preventDefault();
    event.stopPropagation();
    const uploadArea = document.getElementById('uploadArea');
    uploadArea.classList.remove('dragover');
}

// Handle file drop
function handleDrop(event) {
    event.preventDefault();
    event.stopPropagation();
    
    const uploadArea = document.getElementById('uploadArea');
    uploadArea.classList.remove('dragover');
    
    const files = event.dataTransfer.files;
    if (files.length > 0) {
        processFile(files[0]);
    }
}

// Process uploaded file
async function processFile(file) {
    // Validate file type
    const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
        showError('Please upload a PDF or DOCX file');
        return;
    }
    
    // Validate file size (5MB limit)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
        showError('File size must be less than 5MB');
        return;
    }
    
    currentFile = file;
    
    try {
        showLoading('Processing file...');
        
        // Extract text from file
        resumeText = await extractTextFromFile(file);
        
        // Display file information
        displayFileInfo(file);
        
        // Display resume preview
        displayResumePreview(resumeText);
        
        // Show analysis section
        showAnalysisSection();
        
        hideLoading();
        
    } catch (error) {
        console.error('Error processing file:', error);
        showError('Error processing file. Please try again.');
        hideLoading();
    }
}

// Extract text from file
async function extractTextFromFile(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        
        reader.onload = function(event) {
            try {
                if (file.type === 'application/pdf') {
                    // For PDF files, we'll send to backend for processing
                    resolve('PDF content will be processed by AI...');
                } else {
                    // For DOCX files, we can extract some basic text
                    const content = event.target.result;
                    resolve(extractTextFromDocx(content));
                }
            } catch (error) {
                reject(error);
            }
        };
        
        reader.onerror = function() {
            reject(new Error('Error reading file'));
        };
        
        if (file.type === 'application/pdf') {
            reader.readAsArrayBuffer(file);
        } else {
            reader.readAsText(file);
        }
    });
}

// Extract text from DOCX (basic implementation)
function extractTextFromDocx(content) {
    // This is a simplified version. In a real implementation,
    // you would use a library like mammoth.js or send to backend
    return content.substring(0, 1000) + '...';
}

// Display file information
function displayFileInfo(file) {
    const fileInfo = document.getElementById('fileInfo');
    if (fileInfo) {
        const fileSize = (file.size / 1024 / 1024).toFixed(2);
        const fileType = file.type === 'application/pdf' ? 'PDF' : 'DOCX';
        
        fileInfo.innerHTML = `
            <div class="mb-2">
                <strong>File Name:</strong> ${file.name}
            </div>
            <div class="mb-2">
                <strong>File Type:</strong> ${fileType}
            </div>
            <div class="mb-2">
                <strong>File Size:</strong> ${fileSize} MB
            </div>
            <div class="mb-2">
                <strong>Upload Date:</strong> ${new Date().toLocaleDateString()}
            </div>
        `;
    }
}

// Display resume preview
function displayResumePreview(text) {
    const preview = document.getElementById('resumePreview');
    if (preview) {
        preview.innerHTML = `
            <div class="resume-preview-content">
                <h6 class="fw-bold mb-3">Resume Content Preview:</h6>
                <div class="resume-text" style="max-height: 300px; overflow-y: auto;">
                    ${text.replace(/\n/g, '<br>')}
                </div>
            </div>
        `;
    }
}

// Show analysis section
function showAnalysisSection() {
    const uploadSection = document.getElementById('uploadSection');
    const analysisSection = document.getElementById('analysisSection');
    
    if (uploadSection && analysisSection) {
        uploadSection.classList.add('d-none');
        analysisSection.classList.remove('d-none');
    }
}

// Show loading section
function showLoading(message = 'Processing...') {
    const loadingSection = document.getElementById('loadingSection');
    const analysisSection = document.getElementById('analysisSection');
    
    if (loadingSection && analysisSection) {
        analysisSection.classList.add('d-none');
        loadingSection.classList.remove('d-none');
    }
}

// Hide loading section
function hideLoading() {
    const loadingSection = document.getElementById('loadingSection');
    const analysisSection = document.getElementById('analysisSection');
    
    if (loadingSection && analysisSection) {
        loadingSection.classList.add('d-none');
        analysisSection.classList.remove('d-none');
    }
}

// Analyze resume using AI
async function analyzeResume() {
    if (!currentFile) {
        showError('Please upload a resume first');
        return;
    }
    
    try {
        showLoading('Analyzing resume with AI using Gemini...');
        
        const formData = new FormData();
        formData.append('resume', currentFile);
        
        const response = await fetch('/api/analyze_resume', {
            method: 'POST',
            body: formData
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const analysis = await response.json();
        
        if (analysis.error) {
            throw new Error(analysis.error);
        }
        
        // Display analysis results
        displayAnalysisResults(analysis);
        
        hideLoading();
        
    } catch (error) {
        console.error('Error analyzing resume:', error);
        showError('Error analyzing resume: ' + error.message);
        hideLoading();
    }
}

// Display analysis results
function displayAnalysisResults(analysis) {
    const resultsContainer = document.getElementById('analysisResults');
    const extractedSkills = document.getElementById('extractedSkills');
    
    if (resultsContainer) {
        resultsContainer.innerHTML = `
            <div class="row">
                <div class="col-md-6 mb-3">
                    <h6 class="fw-bold text-success">Overall Rating: ${analysis.rating}/10</h6>
                    <div class="progress mb-2">
                        <div class="progress-bar bg-success" style="width: ${analysis.rating * 10}%"></div>
                    </div>
                </div>
            </div>
            
            <div class="row">
                <div class="col-md-6 mb-3">
                    <h6 class="fw-bold text-success">Strengths:</h6>
                    <ul class="list-unstyled">
                        ${analysis.strengths.map(strength => `<li><i class="fas fa-check text-success me-2"></i>${strength}</li>`).join('')}
                    </ul>
                </div>
                <div class="col-md-6 mb-3">
                    <h6 class="fw-bold text-warning">Areas for Improvement:</h6>
                    <ul class="list-unstyled">
                        ${analysis.improvements.map(improvement => `<li><i class="fas fa-exclamation-triangle text-warning me-2"></i>${improvement}</li>`).join('')}
                    </ul>
                </div>
            </div>
            
            <div class="row">
                <div class="col-md-6 mb-3">
                    <h6 class="fw-bold text-danger">Missing Skills:</h6>
                    <ul class="list-unstyled">
                        ${analysis.missing_skills.map(skill => `<li><i class="fas fa-plus text-danger me-2"></i>${skill}</li>`).join('')}
                    </ul>
                </div>
                <div class="col-md-6 mb-3">
                    <h6 class="fw-bold text-primary">Career Suggestions:</h6>
                    <ul class="list-unstyled">
                        ${analysis.career_suggestions.map(suggestion => `<li><i class="fas fa-road text-primary me-2"></i>${suggestion}</li>`).join('')}
                    </ul>
                </div>
            </div>
            
            <div class="row">
                <div class="col-12">
                    <h6 class="fw-bold">Recommendations:</h6>
                    <div class="alert alert-info">
                        ${analysis.recommendations}
                    </div>
                </div>
            </div>
        `;
    }
    
    if (extractedSkills && analysis.extracted_skills) {
        extractedSkills.innerHTML = `
            <div class="skills-container">
                ${analysis.extracted_skills.map(skill => 
                    `<span class="badge bg-info me-1 mb-1">${skill}</span>`
                ).join('')}
            </div>
        `;
    }
}

// Save analysis
function saveAnalysis() {
    // Save analysis to localStorage or send to backend
    const analysisData = {
        timestamp: new Date().toISOString(),
        fileName: currentFile ? currentFile.name : 'Unknown',
        resumeText: resumeText
    };
    
    try {
        const savedAnalyses = JSON.parse(localStorage.getItem('resumeAnalyses') || '[]');
        savedAnalyses.push(analysisData);
        localStorage.setItem('resumeAnalyses', JSON.stringify(savedAnalyses));
        
        showSuccess('Analysis saved successfully!');
    } catch (error) {
        console.error('Error saving analysis:', error);
        showError('Error saving analysis');
    }
}

// Upload new resume
function uploadNewResume() {
    // Reset form and show upload section
    const uploadSection = document.getElementById('uploadSection');
    const analysisSection = document.getElementById('analysisSection');
    const fileInput = document.getElementById('resumeFile');
    
    if (uploadSection && analysisSection) {
        analysisSection.classList.add('d-none');
        uploadSection.classList.remove('d-none');
    }
    
    if (fileInput) {
        fileInput.value = '';
    }
    
    currentFile = null;
    resumeText = '';
    
    // Clear previous results
    const resultsContainer = document.getElementById('analysisResults');
    const extractedSkills = document.getElementById('extractedSkills');
    const fileInfo = document.getElementById('fileInfo');
    const resumePreview = document.getElementById('resumePreview');
    
    if (resultsContainer) resultsContainer.innerHTML = '';
    if (extractedSkills) extractedSkills.innerHTML = '';
    if (fileInfo) fileInfo.innerHTML = '';
    if (resumePreview) resumePreview.innerHTML = '';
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