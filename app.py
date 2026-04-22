from flask import Flask, render_template, request, jsonify, session, redirect, url_for
from flask_cors import CORS
import google.generativeai as genai
import os
from werkzeug.utils import secure_filename
import PyPDF2
from docx import Document
import spacy
import json
import re
from datetime import datetime
# Removed Firebase imports as per previous instructions
# import firebase_admin
# from firebase_admin import credentials, auth, firestore
from dotenv import load_dotenv

# Import custom prompt templates
# Assuming gemini_prompts.py exists with these defined strings
try:
    from gemini_prompts import RESUME_ANALYSIS_PROMPT, CAREER_GUIDANCE_PROMPT, AI_SCREENING_PROMPT, JOB_MATCHING_PROMPT
except ImportError:
    print("Warning: gemini_prompts.py not found. Using default prompt strings.")
    RESUME_ANALYSIS_PROMPT = """
    Analyze this resume text: {resume_text}
    Extracted Skills: {skills}
    Provide:
    1. Overall rating (1-10)
    2. Strengths
    3. Areas for improvement
    4. Missing skills
    5. Career path suggestions
    6. Specific recommendations
    Format as JSON with keys: rating, strengths, improvements, missing_skills, career_suggestions, recommendations
    """
    CAREER_GUIDANCE_PROMPT = """
    Provide personalized career guidance based on:
    Skills: {skills}
    Interests: {interests}
    Experience: {experience}
    Education: {education}
    Work Environment Preference: {work_environment}
    Career Goals: {career_goals}
    Additional Info: {additional_info}
    Provide:
    1. Recommended career paths
    2. Skills to develop
    3. Courses or certifications to pursue
    4. Job roles to target
    5. Industry trends and opportunities
    6. Action plan for the next 6 months
    Format as JSON with keys: career_paths, skills_to_develop, courses, target_roles, industry_trends, action_plan
    """
    AI_SCREENING_PROMPT = """
    Generate general AI screening criteria for a typical tech role.
    Provide:
    1. skills (list of strings)
    2. experience (string)
    3. education (string)
    4. red_flags (list of strings)
    5. bonus_qualifications (list of strings)
    Format as JSON.
    """
    JOB_MATCHING_PROMPT = """
    Compare the following Resume Text with the Job Description.
    Resume Text: {resume_text}
    Job Description: {job_description}
    Provide:
    1. match_percentage (integer)
    2. matching_skills (list of strings)
    3. missing_skills (list of strings from job description not in resume)
    4. recommendations (list of strings for resume improvement for this job)
    5. overall_assessment (string summary)
    Format as JSON.
    """


# Load environment variables
load_dotenv()

app = Flask(__name__)
app.secret_key = os.getenv('SECRET_KEY', 'your-secret-key-here')
CORS(app)

# Initialize Google Gemini AI with safety settings
print("Starting Gemini API initialization...")

gemini_api_available = False
model = None

try:
    # Primary source: Load API key from gemini_config.json
    gemini_api_key = None
    model_name = 'gemini-1.5-pro'
    max_tokens = 2048
    temperature = 0.7

    try:
        with open('gemini_config.json', 'r') as config_file:
            gemini_config = json.load(config_file)
            gemini_api_key = gemini_config.get('api_key')
            model_name = gemini_config.get('model', 'gemini-1.5-pro')
            max_tokens = gemini_config.get('max_tokens', 2048)
            temperature = gemini_config.get('temperature', 0.7)
            print(f"Config file loaded. API Key present from config: {bool(gemini_api_key)}")
    except Exception as config_error:
        print(f"Error loading gemini_config.json: {str(config_error)}")
    
    # Fallback to environment variables if config file doesn't have API key
    if not gemini_api_key:
        print("Warning: API key not found in config file, trying environment variable 'GEMINI_API_KEY'...")
        gemini_api_key = os.getenv('GEMINI_API_KEY') # Corrected: Use the variable name
        print(f"API Key present from environment: {bool(gemini_api_key)}")
        
        if not gemini_api_key:
            print("Warning: GEMINI_API_KEY not found, trying fallback 'GOOGLE_API_KEY_FALLBACK'...")
            gemini_api_key = os.getenv('GOOGLE_API_KEY_FALLBACK')
            print(f"Fallback API Key present: {bool(gemini_api_key)}")
            
            # Last resort fallback to hardcoded key (only for development)
            if not gemini_api_key:
                gemini_api_key = 'YOUR_HARDCODED_FALLBACK_GEMINI_API_KEY' # Replace with a generic placeholder
                print("Using hardcoded API key for development only. Please set GEMINI_API_KEY in your .env or gemini_config.json.")
    
    if gemini_api_key and gemini_api_key != 'YOUR_HARDCODED_FALLBACK_GEMINI_API_KEY': # Check against placeholder
        print("Configuring Gemini with API key...")
        genai.configure(api_key=gemini_api_key)
        
        # Set generation config
        generation_config = {
            "temperature": temperature,
            "top_p": 1,
            "top_k": 1,
            "max_output_tokens": max_tokens,
        }
        
        # Configure safety settings
        safety_settings = [
            {"category": "HARM_CATEGORY_HARASSMENT", "threshold": "BLOCK_MEDIUM_AND_ABOVE"},
            {"category": "HARM_CATEGORY_HATE_SPEECH", "threshold": "BLOCK_MEDIUM_AND_ABOVE"},
            {"category": "HARM_CATEGORY_SEXUALLY_EXPLICIT", "threshold": "BLOCK_MEDIUM_AND_ABOVE"},
            {"category": "HARM_CATEGORY_DANGEROUS_CONTENT", "threshold": "BLOCK_MEDIUM_AND_ABOVE"},
        ]
        
        # Initialize the model with configuration
        model = genai.GenerativeModel(
            model_name,
            generation_config=generation_config,
            safety_settings=safety_settings
        )
        print(f"Gemini API configured successfully with key: {gemini_api_key[:5]}...")
        gemini_api_available = True
    else:
        print("Failed to obtain a valid Gemini API key from any source. Gemini API will be unavailable.")
        gemini_api_available = False
        model = None # Ensure model is None if API is not available
except Exception as e:
    print(f"Error during Gemini API configuration: {str(e)}")
    # Set a flag to indicate API is not available
    gemini_api_available = False
    model = None

# Create uploads directory if it doesn't exist (assuming 'uploads' is relative to app.py)
uploads_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'uploads')
os.makedirs(uploads_dir, exist_ok=True)

# Load spaCy model for NLP
try:
    nlp = spacy.load("en_core_web_sm")
except OSError:
    print("spaCy 'en_core_web_sm' model not found. Attempting to download...")
    try:
        # Import subprocess and sys to run the download command
        import subprocess
        import sys
        subprocess.run([sys.executable, '-m', 'spacy', 'download', 'en_core_web_sm'], check=True)
        nlp = spacy.load("en_core_web_sm")
        print("spaCy 'en_core_web_sm' model downloaded and loaded successfully.")
    except Exception as e:
        print(f"Failed to download spaCy model: {e}")
        print("NLP functionalities requiring spaCy will be limited.")
        nlp = None # Set nlp to None if loading/downloading fails

# Sample job data (in production, this would come from a database)
jobs = [
    {
        'id': 1,
        'title': 'Software Engineer',
        'company': 'Tech Corp',
        'location': 'Remote',
        'salary': '$80,000 - $120,000',
        'description': 'We are looking for a skilled software engineer with experience in Python, JavaScript, and cloud technologies.',
        'requirements': ['Python', 'JavaScript', 'AWS', 'Docker', 'Git'],
        'posted_date': '2024-01-15'
    },
    {
        'id': 2,
        'title': 'Data Scientist',
        'company': 'AI Solutions',
        'location': 'New York, NY',
        'salary': '$90,000 - $140,000',
        'description': 'Join our AI team to develop machine learning models and data analysis solutions.',
        'requirements': ['Python', 'Machine Learning', 'SQL', 'Statistics', 'TensorFlow'],
        'posted_date': '2024-01-14'
    },
    {
        'id': 3,
        'title': 'Frontend Developer',
        'company': 'WebTech',
        'location': 'San Francisco, CA',
        'salary': '$70,000 - $110,000',
        'description': 'Create beautiful and responsive user interfaces using modern web technologies.',
        'requirements': ['HTML', 'CSS', 'JavaScript', 'React', 'Bootstrap'],
        'posted_date': '2024-01-13'
    }
]

# Sample applications data
applications = [
    {
        'id': 1,
        'job_id': 1,
        'job_title': 'Software Engineer',
        'user_id': 'user123',
        'user_name': 'John Smith',
        'user_email': 'john.smith@example.com',
        'resume_url': '/static/uploads/sample_resume1.pdf',
        'cover_letter': 'I am excited to apply for the Software Engineer position at Tech Corp...',
        'status': 'Pending',
        'applied_date': '2024-01-20',
        'ai_score': 85,
        'skills_match': ['Python', 'JavaScript', 'Git'],
        'missing_skills': ['AWS', 'Docker']
    },
    {
        'id': 2,
        'job_id': 1,
        'job_title': 'Software Engineer',
        'user_id': 'user456',
        'user_name': 'Emily Johnson',
        'user_email': 'emily.johnson@example.com',
        'resume_url': '/static/uploads/sample_resume2.pdf',
        'cover_letter': 'With 5 years of experience in software development...',
        'status': 'Reviewed',
        'applied_date': '2024-01-19',
        'ai_score': 92,
        'skills_match': ['Python', 'JavaScript', 'AWS', 'Docker'],
        'missing_skills': ['Git']
    },
    {
        'id': 3,
        'job_id': 2,
        'job_title': 'Data Scientist',
        'user_id': 'user789',
        'user_name': 'Michael Chen',
        'user_email': 'michael.chen@example.com',
        'resume_url': '/static/uploads/sample_resume3.pdf',
        'cover_letter': 'As a recent graduate with a Master\'s in Data Science...',
        'status': 'Approved',
        'applied_date': '2024-01-18',
        'ai_score': 88,
        'skills_match': ['Python', 'Machine Learning', 'Statistics'],
        'missing_skills': ['SQL', 'TensorFlow']
    },
    {
        'id': 4,
        'job_id': 3,
        'job_title': 'Frontend Developer',
        'user_id': 'user101',
        'user_name': 'Sarah Williams',
        'user_email': 'sarah.williams@example.com',
        'resume_url': '/static/uploads/sample_resume4.pdf',
        'cover_letter': 'I have been developing web applications for over 3 years...',
        'status': 'Rejected',
        'applied_date': '2024-01-17',
        'ai_score': 75,
        'skills_match': ['HTML', 'CSS', 'JavaScript'],
        'missing_skills': ['React', 'Bootstrap']
    },
    {
        'id': 5,
        'job_id': 2,
        'job_title': 'Data Scientist',
        'user_id': 'user202',
        'user_name': 'David Rodriguez',
        'user_email': 'david.rodriguez@example.com',
        'resume_url': '/static/uploads/sample_resume5.pdf',
        'cover_letter': 'With a PhD in Computer Science and specialization in AI...',
        'status': 'Pending',
        'applied_date': '2024-01-16',
        'ai_score': 95,
        'skills_match': ['Python', 'Machine Learning', 'SQL', 'TensorFlow'],
        'missing_skills': ['Statistics']
    }
]

def extract_text_from_pdf(pdf_file):
    """Extract text from PDF file"""
    try:
        # Reset file pointer to the beginning
        pdf_file.seek(0)
        pdf_reader = PyPDF2.PdfReader(pdf_file)
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text() or "" # Ensure extract_text doesn't return None
        return text
    except Exception as e:
        print(f"Error reading PDF: {str(e)}")
        return f"Error reading PDF: {str(e)}"

def extract_text_from_docx(docx_file):
    """Extract text from DOCX file"""
    try:
        # Reset file pointer to the beginning
        docx_file.seek(0)
        doc = Document(docx_file)
        text = ""
        for paragraph in doc.paragraphs:
            text += paragraph.text + "\n"
        return text
    except Exception as e:
        print(f"Error reading DOCX: {str(e)}")
        return f"Error reading DOCX: {str(e)}"

def extract_skills_from_text(text):
    """Extract skills from resume text using NLP"""
    if 'nlp' not in globals() or nlp is None:
        print("spaCy NLP model not loaded. Skipping skill extraction.")
        return []
    
    # Common technical skills (can be expanded)
    technical_skills = [
        'python', 'javascript', 'java', 'c++', 'c#', 'php', 'ruby', 'go', 'rust',
        'html', 'css', 'react', 'angular', 'vue', 'node.js', 'express', 'django',
        'flask', 'spring', 'laravel', 'sql', 'mongodb', 'postgresql', 'mysql',
        'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'git', 'jenkins',
        'machine learning', 'ai', 'data science', 'statistics', 'tensorflow',
        'pytorch', 'scikit-learn', 'pandas', 'numpy', 'matplotlib', 'seaborn',
        'api', 'rest', 'graphql', 'agile', 'scrum', 'kanban', 'project management',
        'linux', 'unix', 'windows', 'cybersecurity', 'network security', 'cloud security',
        'data analysis', 'business intelligence', 'tableau', 'power bi', 'excel',
        'communication', 'teamwork', 'problem-solving', 'leadership', 'critical thinking'
    ]
    
    doc = nlp(text.lower())
    found_skills = set() # Use a set to avoid duplicates
    
    for skill in technical_skills:
        # Check if the skill (or a close variant) is present in the text
        if skill in text.lower():
            found_skills.add(skill.capitalize()) # Capitalize for display
    
    # You can also use spaCy's entity recognition or rule-based matching for more advanced extraction
    # Example for entities (might need custom patterns for specific skills)
    # for ent in doc.ents:
    #     if ent.label_ == "ORG" or ent.label_ == "PRODUCT": # Example, refine as needed
    #         if ent.text.lower() in technical_skills:
    #             found_skills.add(ent.text.capitalize())

    return sorted(list(found_skills)) # Return sorted list

@app.route('/')
def index():
    """Homepage"""
    return render_template('index.html')

@app.route('/login')
def login():
    """Login page"""
    return render_template('login.html')

@app.route('/register')
def register():
    """Registration page"""
    return render_template('register.html')

@app.route('/dashboard')
def dashboard():
    """User dashboard"""
    return render_template('dashboard.html')

@app.route('/resume_upload')
def resume_upload():
    """Resume upload and analysis page - Redirects to Streamlit app"""
    return redirect('https://resume-h6f6bhl8fyzthhwgoazt4u.streamlit.app/')

@app.route('/career_counseling')
def career_counseling():
    """Career counseling page"""
    return render_template('career_counseling.html')

@app.route('/job_matching')
def job_matching_page():
    """Render the job matching page"""
    # In a real app, this might show a form to input job description and select resume
    return render_template('job_matching.html') # Assuming you will create this template

@app.route('/job_listings')
def job_listings():
    """Job listings page"""
    return render_template('job_listings.html', jobs=jobs)

@app.route('/employer_dashboard')
def employer_dashboard():
    """Employer dashboard"""
    return render_template('employer_dashboard.html', applications=applications)

@app.route('/job_post')
def job_post():
    """Job posting form"""
    return render_template('job_post.html')

@app.route('/post_job')
def post_job_page():
    """Job posting form (alternative route)"""
    return render_template('job_post.html')

@app.route('/upload_resume')
def upload_resume():
    """Resume upload page (alternative route) - Redirects to Streamlit app"""
    return redirect('https://resume-h6f6bhl8fyzthhwgoazt4u.streamlit.app/')

@app.route('/analysis_result')
def analysis_result():
    """Analysis result page"""
    return render_template('analysis_result.html')

# Removed Firebase test page routes
# @app.route('/test_firebase')
# def test_firebase():
#     """Test Firebase authentication"""
#     return render_template('test_firebase_auth.html')

# @app.route('/debug_registration')
# def debug_registration():
#     """Debug registration page"""
#     return render_template('debug_registration.html')

@app.route('/jobs')
def jobs_page(): # Renamed to avoid conflict with 'jobs' variable
    """Jobs page (alternative route)"""
    return render_template('job_listings.html', jobs=jobs)

@app.route('/resume_analysis')
def resume_analysis_page(): # Renamed to avoid conflict with existing route name
    """Resume analysis page (alternative route)"""
    return render_template('resume_upload.html')

@app.route('/career_insights')
def career_insights():
    """Career insights page"""
    return render_template('career_counseling.html')

@app.route('/profile')
def profile():
    """User profile page"""
    return render_template('dashboard.html')

@app.route('/company_profile')
def company_profile():
    """Company profile page"""
    return render_template('employer_dashboard.html')

@app.route('/applications')
def applications_page(): # Renamed to avoid conflict
    """Applications page"""
    return render_template('applications.html')

@app.route('/analytics')
def analytics_page(): # Renamed to avoid conflict
    """Analytics page"""
    return render_template('analytics.html')

@app.route('/api/analyze_resume', methods=['POST'])
def analyze_resume_api():
    """API endpoint for resume analysis using Gemini AI"""
    try:
        # Check if Gemini API is available
        if not gemini_api_available or model is None:
            print("Gemini API not available for resume analysis.")
            return jsonify({
                'error': 'Gemini API is not available. Please check your API key configuration.',
                'rating': 5,
                'strengths': ['Basic resume detected', 'Unable to analyze with AI - API unavailable'],
                'improvements': ['API configuration required for detailed feedback'],
                'missing_skills': [],
                'career_suggestions': [],
                'recommendations': ['Configure Gemini API to get AI-powered analysis']
            }), 200  # Return 200 with fallback data instead of 500
            
        if 'resume' not in request.files:
            return jsonify({'error': 'No file uploaded'}), 400
        
        file = request.files['resume']
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        # Extract text from uploaded file
        if file.filename.endswith('.pdf'):
            text = extract_text_from_pdf(file)
        elif file.filename.endswith('.docx'):
            text = extract_text_from_docx(file)
        else:
            return jsonify({'error': 'Unsupported file format. Please upload PDF or DOCX.'}), 400
        
        if "Error reading" in text: # Check if text extraction failed
            return jsonify({
                'error': text,
                'rating': 0,
                'strengths': [], 'improvements': [text], 'missing_skills': [],
                'career_suggestions': [], 'recommendations': ["Please ensure your resume file is not corrupted or password protected."]
            }), 500

        # Extract skills using NLP
        skills = extract_skills_from_text(text)
        
        # Use Gemini AI for analysis with imported prompt template
        prompt = RESUME_ANALYSIS_PROMPT.format(
            resume_text=text[:4000],  # Limit text length for API to avoid exceeding token limits
            skills=', '.join(skills)
        )
        
        try:
            response = model.generate_content(prompt)
            
            # Try to parse JSON response, fallback to text if needed
            try:
                analysis = json.loads(response.text)
                # Ensure all expected keys are present, even if empty from API
                analysis_keys = ['rating', 'strengths', 'improvements', 'missing_skills', 'career_suggestions', 'recommendations']
                for key in analysis_keys:
                    if key not in analysis:
                        analysis[key] = [] if key in ['strengths', 'improvements', 'missing_skills', 'career_suggestions', 'recommendations'] else 0
            except json.JSONDecodeError:
                print(f"Gemini response not JSON for resume analysis: {response.text[:200]}...")
                # If response is not valid JSON, create a structured fallback
                analysis = {
                    'rating': 6, # Default to a moderate score if AI response is malformed
                    'strengths': ['Detected skills: ' + (', '.join(skills) if skills else 'None specified')],
                    'improvements': ['AI response format error. Consider re-uploading or refining resume text.', 'Review basic formatting and content clarity.'],
                    'missing_skills': ['More specific skills needed for target roles'],
                    'career_suggestions': ['General career paths related to your skills'],
                    'recommendations': [f"AI provided unstructured response. Partial analysis: {response.text[:500]}"]
                }
        except Exception as api_error:
            print(f"Gemini API error during resume analysis: {str(api_error)}")
            # Fallback if API call fails
            analysis = {
                'rating': 3,
                'strengths': ['File processed successfully'],
                'improvements': ['AI analysis failed due to API error. Try again.', 'Check your internet connection and API key.'],
                'missing_skills': [],
                'career_suggestions': [],
                'recommendations': [f'AI analysis failed: {str(api_error)[:100]}. Please contact support if the issue persists.']
            }
        
        analysis['extracted_skills'] = skills # Always include extracted skills
        
        return jsonify(analysis)
        
    except Exception as e:
        print(f"Server error during resume analysis: {str(e)}")
        return jsonify({
            'error': f'Analysis failed: {str(e)}',
            'rating': 0,
            'strengths': [],
            'improvements': ['An unexpected server error occurred during analysis.'],
            'missing_skills': [],
            'career_suggestions': [],
            'recommendations': [f'Server Error: {str(e)}']
        }), 500

@app.route('/api/career_guidance', methods=['POST'])
def career_guidance_api():
    """API endpoint for career counseling using Gemini AI"""
    try:
        # Check if Gemini API is available
        if not gemini_api_available or model is None:
            print("Gemini API not available for career guidance.")
            return jsonify({
                'error': 'Gemini API is not available. Please check your API key configuration.',
                'career_paths': ['Unable to generate - API unavailable'],
                'skills_to_develop': ['Configure Gemini API to get AI-powered guidance'],
                'courses': ['API configuration required'],
                'target_roles': ['API configuration required'],
                'industry_trends': ['API configuration required'],
                'action_plan': 'Please configure the Gemini API to get personalized career guidance.'
            }), 200  # Return 200 with fallback data instead of 500
            
        data = request.json
        skills = data.get('skills', [])
        interests = data.get('interests', [])
        experience = data.get('experience', '')
        education = data.get('education', '')
        location = data.get('location', '')
        salary = data.get('salary', '')
        experience_desc = data.get('experience_desc', '')
        
        # Use the imported prompt template
        prompt = CAREER_GUIDANCE_PROMPT.format(
            skills=', '.join(skills) if isinstance(skills, list) else skills,
            interests=', '.join(interests) if isinstance(interests, list) else interests,
            experience=experience,
            education=education,
            location=location,
            salary=salary,
            experience_desc=experience_desc,
            # Placeholder for future use, not currently in form:
            work_environment="Not specified", 
            career_goals="Not specified",
            additional_info="None"
        )
        
        try:
            response = model.generate_content(prompt)
            
            try:
                guidance = json.loads(response.text)
                # Ensure all expected keys are present, even if empty from API
                guidance_keys = ['career_paths', 'skills_to_develop', 'courses', 'target_roles', 'industry_trends', 'action_plan']
                for key in guidance_keys:
                    if key not in guidance:
                        guidance[key] = [] if key != 'action_plan' else ''
            except json.JSONDecodeError:
                print(f"Gemini response not JSON for career guidance: {response.text[:200]}...")
                # If response is not valid JSON, create a structured fallback
                guidance = {
                    'career_paths': ['General career paths based on input'],
                    'skills_to_develop': ['Key skills in your chosen field'],
                    'courses': ['Relevant online courses'],
                    'target_roles': ['Entry-level positions'],
                    'industry_trends': ['General industry growth'],
                    'action_plan': f"AI provided unstructured response. Partial guidance: {response.text[:500]}"
                }
        except Exception as api_error:
            print(f"Gemini API error in career guidance: {str(api_error)}")
            # Fallback if API call fails
            guidance = {
                'career_paths': ['Based on provided data: Technology-related roles'],
                'skills_to_develop': ['Relevant technical skills (API error prevented specifics)'],
                'courses': ['Online courses for foundational skills'],
                'target_roles': ['Junior roles in software/data'],
                'industry_trends': ['General tech growth (API error prevented specifics)'],
                'action_plan': f'AI guidance failed: {str(api_error)[:100]}. Please try again later.'
            }
        
        return jsonify(guidance)
        
    except Exception as e:
        print(f"Server error during career guidance: {str(e)}")
        return jsonify({
            'error': f'Guidance generation failed: {str(e)}',
            'career_paths': [],
            'skills_to_develop': [],
            'courses': [],
            'target_roles': [],
            'industry_trends': [],
            'action_plan': f'Server Error: {str(e)}'
        }), 500

@app.route('/api/apply_job', methods=['POST'])
def apply_job_api():
    """API endpoint for job application"""
    try:
        # Check if request contains JSON data
        if not request.is_json:
            print("Error in apply_job: Request does not contain JSON data")
            return jsonify({
                'error': 'Invalid request format. JSON expected.',
                'message': 'Please provide job application data in JSON format.'
            }), 400
            
        data = request.json
        job_id = data.get('job_id')
        
        # Validate required fields
        if not job_id:
            print("Error in apply_job: Missing job_id")
            return jsonify({
                'error': 'Missing required field: job_id',
                'message': 'Job ID is required to submit an application.'
            }), 400
            
        user_id = data.get('user_id', 'anonymous')
        resume_text = data.get('resume_text', '') # This might be the user's actual resume or cover letter
        
        # Find the job
        job = next((j for j in jobs if j['id'] == job_id), None)
        if not job:
            print(f"Error in apply_job: Job not found with ID {job_id}")
            return jsonify({
                'error': 'Job not found',
                'message': f'No job found with ID: {job_id}'
            }), 404
        
        # Create application
        application = {
            'id': len(applications) + 1,
            'job_id': job_id,
            'user_id': user_id,
            'job_title': job['title'],
            'company': job['company'],
            'resume_text': resume_text, # Store the text for potential AI screening later
            'status': 'Applied',
            'applied_date': datetime.now().isoformat()
        }
        
        applications.append(application)
        
        # Optionally, you could trigger AI screening here if enabled
        # For simplicity, AI screening is a separate endpoint
        
        return jsonify({
            'message': 'Application submitted successfully', 
            'application': application,
            'success': True
        })
        
    except Exception as e:
        print(f"Error in apply_job: {str(e)}")
        return jsonify({
            'error': f'Application failed: {str(e)}',
            'message': 'An error occurred while processing your application. Please try again.',
            'success': False
        }), 500

@app.route('/api/post_job', methods=['POST'])
def post_job_api():
    """API endpoint for posting a new job"""
    try:
        if not request.is_json:
            return jsonify({'error': 'Invalid request format. JSON expected.'}), 400

        data = request.json
        
        # Basic validation for essential job fields
        required_fields = ['title', 'company', 'location', 'description']
        for field in required_fields:
            if not data.get(field):
                return jsonify({'error': f'Missing required field: {field}'}), 400

        new_job = {
            'id': len(jobs) + 1,
            'title': data.get('title'),
            'company': data.get('company'),
            'location': data.get('location'),
            'salary': data.get('salary', 'Not specified'), # Default value
            'description': data.get('description'),
            'requirements': data.get('required_skills', []), # Map to required_skills from frontend
            'job_type': data.get('job_type', 'Full-time'),
            'experience_level': data.get('experience_level', 'Mid-level'),
            'posted_date': datetime.now().strftime('%Y-%m-%d')
        }
        
        jobs.append(new_job)
        
        return jsonify({'message': 'Job posted successfully', 'job': new_job, 'success': True})
        
    except Exception as e:
        print(f"Error in post_job: {str(e)}")
        return jsonify({'error': f'Job posting failed: {str(e)}', 'success': False}), 500

@app.route('/api/jobs')
def get_jobs_api():
    """API endpoint to get all jobs"""
    try:
        return jsonify({
            'success': True,
            'jobs': jobs,
            'count': len(jobs)
        })
    except Exception as e:
        print(f"Error in get_jobs: {str(e)}")
        return jsonify({
            'success': False,
            'error': f'Failed to retrieve jobs: {str(e)}',
            'jobs': [],
            'count': 0,
            'message': 'An error occurred while retrieving jobs. Please try again.'
        }), 500

@app.route('/api/applications')
def get_applications_api():
    """API endpoint to get all applications"""
    try:
        return jsonify({
            'success': True,
            'applications': applications,
            'count': len(applications)
        })
    except Exception as e:
        print(f"Error in get_applications: {str(e)}")
        return jsonify({
            'success': False,
            'error': f'Failed to retrieve applications: {str(e)}',
            'applications': [],
            'count': 0,
            'message': 'An error occurred while retrieving applications. Please try again.'
        }), 500

@app.route('/api/job_matching', methods=['POST'])
def job_matching_api():
    """API endpoint to match a resume with a job description using Gemini AI"""
    try:
        # Check if Gemini API is available
        if not gemini_api_available or model is None:
            print("Gemini API not available for job matching.")
            return jsonify({
                'error': 'Gemini API is not available. Please check your API key configuration.',
                'match_percentage': 50,
                'matching_skills': ['Unable to analyze with AI - API unavailable'],
                'missing_skills': ['API configuration required'],
                'recommendations': ['Configure Gemini API to get AI-powered job matching'],
                'overall_assessment': 'Job matching requires Gemini API configuration.'
            }), 200  # Return 200 with fallback data instead of 500
            
        # Get data from request
        data = request.json
        resume_text = data.get('resume_text', '')
        job_description = data.get('job_description', '')
        
        if not resume_text or not job_description:
            return jsonify({'error': 'Both resume text and job description are required'}), 400
        
        # Prepare prompt for Gemini using the imported prompt template
        prompt = JOB_MATCHING_PROMPT.format(
            resume_text=resume_text[:4000],   # Limit text length for API
            job_description=job_description[:4000] # Limit text length for API
        )
        
        try:
            # Call Gemini API
            response = model.generate_content(prompt)
            
            # Parse the response
            try:
                match_result = json.loads(response.text)
                # Ensure all expected keys are present
                match_keys = ['match_percentage', 'matching_skills', 'missing_skills', 'recommendations', 'overall_assessment']
                for key in match_keys:
                    if key not in match_result:
                        match_result[key] = [] if key in ['matching_skills', 'missing_skills', 'recommendations'] else 0 if key == 'match_percentage' else 'Not provided'
            except json.JSONDecodeError:
                print(f"Failed to parse job matching response as JSON: {response.text[:200]}...")
                match_result = {
                    'match_percentage': 60,
                    'matching_skills': ['Communication', 'Problem Solving'],
                    'missing_skills': ['Specific technical skills from job description'],
                    'recommendations': ['Review the job requirements carefully', 'Highlight relevant experience'],
                    'overall_assessment': 'Basic match detected, but AI analysis failed to provide detailed results. Original response: ' + response.text[:500]
                }
        except Exception as api_error:
            print(f"Gemini API error in job matching: {str(api_error)}")
            # Fallback if API call fails
            match_result = {
                'match_percentage': 50,
                'matching_skills': ['Basic skills assessment unavailable'],
                'missing_skills': ['AI analysis unavailable'],
                'recommendations': [f'AI analysis failed: {str(api_error)[:100]}. Please try again later.'],
                'overall_assessment': 'Unable to perform detailed matching due to API error.'
            }
        
        return jsonify(match_result)
    
    except Exception as e:
        print(f"Server error in job matching: {str(e)}")
        return jsonify({
            'error': f'Failed to match resume with job: {str(e)}',
            'match_percentage': 0,
            'matching_skills': [],
            'missing_skills': [],
            'recommendations': [f'Error: {str(e)}'],
            'overall_assessment': 'An error occurred during the matching process.'
        }), 500

@app.route('/api/enable_ai_screening', methods=['POST'])
def enable_ai_screening_api():
    """API endpoint to enable AI screening for job applications"""
    try:
        data = request.json
        enabled = data.get('enabled', False)
        
        # Default fallback screening criteria
        default_screening_criteria = {
            'skills': ['Programming', 'Communication', 'Problem-solving'],
            'experience': '2+ years in relevant field',
            'education': 'Bachelor\'s degree or equivalent',
            'red_flags': ['Frequent job changes', 'Unexplained gaps'],
            'bonus_qualifications': ['Industry certifications', 'Advanced degrees']
        }
        
        if enabled:
            # Check if Gemini API is available
            if not gemini_api_available or model is None:
                print("Gemini API not available for AI screening, using default criteria.")
                return jsonify({
                    'success': True, 
                    'message': 'AI screening enabled with default criteria (Gemini API not available)',
                    'screening_criteria': default_screening_criteria
                }), 200
                
            try:
                # Use Gemini AI to generate screening criteria using the imported prompt
                response = model.generate_content(AI_SCREENING_PROMPT)
                
                try:
                    screening_criteria = json.loads(response.text)
                    # Ensure all expected keys are present
                    screen_keys = ['skills', 'experience', 'education', 'red_flags', 'bonus_qualifications']
                    for key in screen_keys:
                        if key not in screening_criteria:
                            screening_criteria[key] = [] if key in ['skills', 'red_flags', 'bonus_qualifications'] else 'Not specified'
                except json.JSONDecodeError:
                    print(f"Failed to parse AI screening response as JSON: {response.text[:200]}...")
                    screening_criteria = default_screening_criteria
            except Exception as api_error:
                print(f"Gemini API error in AI screening: {str(api_error)}")
                screening_criteria = default_screening_criteria
            
            return jsonify({
                'success': True, 
                'message': 'AI screening enabled successfully',
                'screening_criteria': screening_criteria
            })
        else:
            return jsonify({'success': True, 'message': 'AI screening disabled'})
            
    except Exception as e:
        print(f"Server error in AI screening: {str(e)}")
        return jsonify({
            'error': f'Failed to update AI screening settings: {str(e)}',
            'success': False,
            'message': f'Error: {str(e)}',
            'screening_criteria': {}
        }), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)