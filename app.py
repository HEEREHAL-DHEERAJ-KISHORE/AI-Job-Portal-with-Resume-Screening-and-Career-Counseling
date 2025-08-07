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
import firebase_admin
from firebase_admin import credentials, auth, firestore
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)
app.secret_key = os.getenv('SECRET_KEY', 'your-secret-key-here')
CORS(app)

# Configure Gemini API
genai.configure(api_key=os.getenv('GEMINI_API_KEY'))
model = genai.GenerativeModel('gemini-1.5-pro')

# Initialize Firebase Admin SDK
try:
    cred = credentials.Certificate("firebase-service-account.json")
    firebase_admin.initialize_app(cred)
    db = firestore.client()
except:
    print("Firebase credentials not found. Running without Firebase integration.")

# Load spaCy model for NLP
try:
    nlp = spacy.load("en_core_web_sm")
except:
    print("spaCy model not found. Install with: python -m spacy download en_core_web_sm")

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
applications = []

def extract_text_from_pdf(pdf_file):
    """Extract text from PDF file"""
    try:
        pdf_reader = PyPDF2.PdfReader(pdf_file)
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text()
        return text
    except Exception as e:
        return f"Error reading PDF: {str(e)}"

def extract_text_from_docx(docx_file):
    """Extract text from DOCX file"""
    try:
        doc = Document(docx_file)
        text = ""
        for paragraph in doc.paragraphs:
            text += paragraph.text + "\n"
        return text
    except Exception as e:
        return f"Error reading DOCX: {str(e)}"

def extract_skills_from_text(text):
    """Extract skills from resume text using NLP"""
    if 'nlp' not in globals():
        return []
    
    # Common technical skills
    technical_skills = [
        'python', 'javascript', 'java', 'c++', 'c#', 'php', 'ruby', 'go', 'rust',
        'html', 'css', 'react', 'angular', 'vue', 'node.js', 'express', 'django',
        'flask', 'spring', 'laravel', 'sql', 'mongodb', 'postgresql', 'mysql',
        'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'git', 'jenkins',
        'machine learning', 'ai', 'data science', 'statistics', 'tensorflow',
        'pytorch', 'scikit-learn', 'pandas', 'numpy', 'matplotlib', 'seaborn'
    ]
    
    doc = nlp(text.lower())
    found_skills = []
    
    for skill in technical_skills:
        if skill in text.lower():
            found_skills.append(skill)
    
    return found_skills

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
    """Resume upload and analysis page"""
    return render_template('resume_upload.html')

@app.route('/career_counseling')
def career_counseling():
    """Career counseling page"""
    return render_template('career_counseling.html')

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
    """Resume upload page (alternative route)"""
    return render_template('resume_upload.html')

@app.route('/analysis_result')
def analysis_result():
    """Analysis result page"""
    return render_template('analysis_result.html')

@app.route('/test_firebase')
def test_firebase():
    """Test Firebase authentication"""
    return render_template('test_firebase_auth.html')

@app.route('/debug_registration')
def debug_registration():
    """Debug registration page"""
    return render_template('debug_registration.html')

@app.route('/jobs')
def jobs():
    """Jobs page (alternative route)"""
    return render_template('job_listings.html', jobs=jobs)

@app.route('/resume_analysis')
def resume_analysis():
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
def applications():
    """Applications page"""
    return render_template('employer_dashboard.html')

@app.route('/analytics')
def analytics():
    """Analytics page"""
    return render_template('employer_dashboard.html')

@app.route('/api/analyze_resume', methods=['POST'])
def analyze_resume():
    """API endpoint for resume analysis using Gemini AI"""
    try:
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
        
        # Extract skills using NLP
        skills = extract_skills_from_text(text)
        
        # Use Gemini AI for analysis
        prompt = f"""
        Analyze this resume and provide detailed feedback:
        
        Resume Text:
        {text[:2000]}  # Limit text length for API
        
        Extracted Skills: {', '.join(skills)}
        
        Please provide:
        1. Overall assessment (1-10 rating)
        2. Strengths identified
        3. Areas for improvement
        4. Missing skills that could enhance the resume
        5. Career path suggestions based on the skills and experience
        6. Specific recommendations for improvement
        
        Format your response as JSON with these keys: rating, strengths, improvements, missing_skills, career_suggestions, recommendations
        """
        
        response = model.generate_content(prompt)
        
        # Try to parse JSON response, fallback to text if needed
        try:
            analysis = json.loads(response.text)
        except:
            analysis = {
                'rating': 7,
                'strengths': ['Good technical background', 'Clear experience'],
                'improvements': ['Could add more specific achievements', 'Consider adding certifications'],
                'missing_skills': ['Cloud computing', 'DevOps'],
                'career_suggestions': ['Software Engineer', 'Data Analyst'],
                'recommendations': response.text
            }
        
        analysis['extracted_skills'] = skills
        
        return jsonify(analysis)
        
    except Exception as e:
        return jsonify({'error': f'Analysis failed: {str(e)}'}), 500

@app.route('/api/career_guidance', methods=['POST'])
def career_guidance():
    """API endpoint for career counseling using Gemini AI"""
    try:
        data = request.json
        skills = data.get('skills', [])
        interests = data.get('interests', [])
        experience = data.get('experience', '')
        
        prompt = f"""
        Provide personalized career guidance based on:
        
        Skills: {', '.join(skills)}
        Interests: {', '.join(interests)}
        Experience: {experience}
        
        Please provide:
        1. Recommended career paths
        2. Skills to develop
        3. Courses or certifications to pursue
        4. Job roles to target
        5. Industry trends and opportunities
        6. Action plan for the next 6 months
        
        Format as JSON with keys: career_paths, skills_to_develop, courses, target_roles, industry_trends, action_plan
        """
        
        response = model.generate_content(prompt)
        
        try:
            guidance = json.loads(response.text)
        except:
            guidance = {
                'career_paths': ['Software Development', 'Data Science'],
                'skills_to_develop': ['Cloud Computing', 'Machine Learning'],
                'courses': ['AWS Certification', 'Python for Data Science'],
                'target_roles': ['Junior Developer', 'Data Analyst'],
                'industry_trends': ['AI/ML is growing rapidly', 'Remote work is becoming standard'],
                'action_plan': response.text
            }
        
        return jsonify(guidance)
        
    except Exception as e:
        return jsonify({'error': f'Guidance generation failed: {str(e)}'}), 500

@app.route('/api/apply_job', methods=['POST'])
def apply_job():
    """API endpoint for job application"""
    try:
        data = request.json
        job_id = data.get('job_id')
        user_id = data.get('user_id', 'anonymous')
        resume_text = data.get('resume_text', '')
        
        # Find the job
        job = next((j for j in jobs if j['id'] == job_id), None)
        if not job:
            return jsonify({'error': 'Job not found'}), 404
        
        # Create application
        application = {
            'id': len(applications) + 1,
            'job_id': job_id,
            'user_id': user_id,
            'job_title': job['title'],
            'company': job['company'],
            'resume_text': resume_text,
            'status': 'Applied',
            'applied_date': datetime.now().isoformat()
        }
        
        applications.append(application)
        
        return jsonify({'message': 'Application submitted successfully', 'application': application})
        
    except Exception as e:
        return jsonify({'error': f'Application failed: {str(e)}'}), 500

@app.route('/api/post_job', methods=['POST'])
def post_job():
    """API endpoint for posting a new job"""
    try:
        data = request.json
        
        new_job = {
            'id': len(jobs) + 1,
            'title': data.get('title'),
            'company': data.get('company'),
            'location': data.get('location'),
            'salary': data.get('salary'),
            'description': data.get('description'),
            'requirements': data.get('requirements', []),
            'posted_date': datetime.now().strftime('%Y-%m-%d')
        }
        
        jobs.append(new_job)
        
        return jsonify({'message': 'Job posted successfully', 'job': new_job})
        
    except Exception as e:
        return jsonify({'error': f'Job posting failed: {str(e)}'}), 500

@app.route('/api/jobs')
def get_jobs():
    """API endpoint to get all jobs"""
    return jsonify(jobs)

@app.route('/api/applications')
def get_applications():
    """API endpoint to get all applications"""
    return jsonify(applications)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000) 