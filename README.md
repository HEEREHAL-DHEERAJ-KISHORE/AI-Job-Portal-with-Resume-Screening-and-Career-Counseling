# AI Job Portal - Smart Career Solutions

A comprehensive AI-powered job portal that provides intelligent resume analysis, career counseling, and job matching using modern AI/ML technologies.

## 🚀 Project Overview

This project is a submission for the IBM Hackathon (Problem Code: P-005) that creates a smart job portal with the following key features:

- **AI-powered resume analysis and feedback**
- **Personalized career counseling using AI**
- **Intelligent job matching and application tracking**
- **Employer dashboard for posting jobs and screening candidates**
- **Modern, responsive UI with Bootstrap 5**

## 🛠 Tech Stack

| Component | Technology |
|-----------|------------|
| **Frontend** | HTML5, Bootstrap 5, JavaScript (ES6+) |
| **Backend** | Python Flask |
| **Authentication** | Local storage (demo mode) |
| **AI/ML** | Google Gemini API, spaCy NLP |
| **Document Processing** | PyPDF2, python-docx |
| **Database** | In-memory data structures (demo mode) |
| **Styling** | Custom CSS, Font Awesome Icons |

## 📁 Project Structure

```
AI JOB PORTAL/
├── app.py                          # Main Flask application
├── environment_config.py           # Environment configuration
├── gemini_config.json              # Gemini API configuration
├── gemini_prompts.py              # Centralized AI prompts
├── requirements.txt                # Python dependencies
├── Readme.ini                      # Project specifications
├── README.md                       # This file
├── templates/                      # HTML templates
│   ├── index.html                  # Homepage
│   ├── login.html                  # User login
│   ├── register.html               # User registration
│   ├── dashboard.html              # User dashboard
│   ├── resume_upload.html          # Resume analysis page
│   ├── career_counseling.html      # Career guidance
│   ├── job_matching.html           # Job matching page
│   ├── job_listings.html           # Job search
│   ├── employer_dashboard.html     # Employer dashboard
│   ├── job_post.html               # Job posting form
│   └── analysis_result.html        # Analysis results
└── static/                         # Static assets
    ├── css/
    │   └── style.css               # Custom styles
    └── js/
        ├── auth.js                 # Authentication logic (localStorage)
        ├── main.js                 # General utilities
        ├── dashboard.js            # Dashboard functionality
        ├── resume_upload.js        # Resume upload logic
        ├── career_counseling.js    # Career counseling
        ├── job_matching.js         # Job matching functionality
        ├── job_listings.js         # Job search logic
        ├── employer_dashboard.js   # Employer dashboard
        ├── job_post.js             # Job posting
        └── analysis_result.js      # Analysis display
```

## 🔑 Key Features

### 🤖 AI-Powered Resume Analysis
- Upload resumes in PDF or DOCX format
- AI-driven analysis using Gemini API and spaCy NLP
- Detailed feedback on formatting, skills, and improvements
- Skill extraction and gap analysis
- Career path suggestions

### 🧠 Intelligent Career Counseling
- Personalized career guidance based on skills and interests
- AI-powered recommendations for career paths
- Skill development suggestions
- Industry trend analysis
- 6-month action plans

### 🔍 Smart Job Search & Matching
- Browse comprehensive job listings
- AI-powered job matching with Gemini API
- Resume-to-job description compatibility analysis
- Skill gap identification
- Personalized improvement recommendations
- One-click application system
- Application tracking dashboard

### 🏢 Employer Portal
- Post job listings with detailed requirements
- AI-powered resume screening
- Candidate matching and ranking
- Application management system
- Analytics and insights

### 🔐 Authentication (Demo Mode)
- Simple localStorage-based authentication
- Email/password authentication simulation
- Session management
- Role-based access (Job Seeker/Employer)
- Easy to replace with a production authentication system

## ⚙️ Setup Instructions

### Prerequisites
- Python 3.8 or higher
- Node.js (for Firebase CLI, optional)
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd "AI JOB PORTAL"
```

### 2. Create Virtual Environment
```bash
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Install spaCy Model
```bash
python -m spacy download en_core_web_sm
```

### 5. Environment Configuration
Create a `gemini_config.json` file in the root directory:
```json
{
  "api_key": "your-gemini-api-key-here"
}
```

### 6. Gemini API Setup
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create an API key
3. Add it to your `gemini_config.json` file

### 7. Run the Application
```bash
python app.py
```

The application will be available at `http://localhost:5000`

## 🚀 Usage Guide

### For Job Seekers

1. **Registration/Login**
   - Create an account or login with existing credentials
   - Choose "Job Seeker" role during registration

2. **Resume Analysis**
   - Navigate to "Resume Upload" from dashboard
   - Upload your resume (PDF/DOCX)
   - Get AI-powered feedback and suggestions

3. **Career Counseling**
   - Fill out the career guidance form
   - Receive personalized recommendations
   - Get skill development suggestions

4. **Job Matching**
   - Enter your resume text and a job description
   - Get compatibility analysis with match percentage
   - View matching skills and identify skill gaps
   - Receive personalized improvement recommendations

5. **Job Search**
   - Browse available job listings
   - Use filters to find relevant positions
   - Apply directly through the portal

### For Employers

1. **Registration/Login**
   - Create an account or login
   - Choose "Employer" role during registration

2. **Post Jobs**
   - Use the job posting form
   - Enable AI screening powered by Gemini
   - Set custom screening criteria
   - Add detailed requirements and descriptions
   - Enable AI-powered screening options

3. **Manage Applications**
   - View all applications in the employer dashboard
   - Use AI screening to rank candidates
   - Approve or reject applications

## 🔧 API Endpoints

### Resume Analysis
- `POST /api/analyze_resume` - Analyze uploaded resume

### Career Guidance
- `POST /api/career_guidance` - Get personalized career advice

### Job Matching
- `POST /api/job_matching` - Match resume with job description

### Job Management
- `GET /api/jobs` - Get all job listings
- `POST /api/post_job` - Post new job listing
- `POST /api/apply_job` - Apply for a job
- `GET /api/applications` - Get applications (employer)
- `POST /api/enable_ai_screening` - Enable/configure AI screening for jobs

## 🎨 UI/UX Features

- **Responsive Design**: Works on all devices
- **Modern Interface**: Clean, professional Bootstrap 5 design
- **Interactive Elements**: Smooth animations and transitions
- **User-Friendly**: Intuitive navigation and clear call-to-actions
- **Accessibility**: WCAG compliant design

## 🔒 Security Features

- **Demo Authentication**: Simple localStorage-based authentication (for demo purposes)
- **Input Validation**: Both client and server-side validation
- **CORS Protection**: Cross-origin request handling
- **Environment Configuration**: Secure configuration management
- **File Upload Security**: Secure file handling and validation

## 🧪 Testing

The application includes comprehensive error handling and validation:

- Form validation (client and server-side)
- File upload validation
- API error handling
- Authentication state management
- Responsive design testing

## 📊 Performance Optimizations

- **Lazy Loading**: Images and components load as needed
- **Minified Assets**: Optimized CSS and JavaScript
- **CDN Integration**: Bootstrap and Font Awesome via CDN
- **Efficient API Calls**: Debounced search and optimized requests

## 🚀 Deployment

### Local Development
```bash
python app.py
```

### Production Deployment
1. Set up a production server (Heroku, AWS, etc.)
2. Configure environment variables
3. Set up a production authentication system (if needed)
4. Deploy using your preferred platform

## 🤝 Contributing

This project is a submission for the IBM Hackathon. For contributions:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📝 License

This project is created for educational purposes and the IBM Hackathon.

## 👥 Team

**Contributors:**
- H. Dheeraj Kishore
- [Your Team Members]

**Institution:**
Department of CSE, Kalasalingam Academy of Research and Education

## 📞 Contact

For queries or support:
- Email: [your-email]
- GitHub: [your-github]

## 🔮 Future Enhancements

- **Chatbot Integration**: AI-powered customer support
- **Video Resume Feature**: Support for video resumes
- **Advanced Matching**: Vector search with embeddings
- **Notifications**: Email and SMS notifications
- **Analytics Dashboard**: Advanced analytics for employers
- **Mobile App**: Native mobile application
- **Multi-language Support**: Internationalization
- **Advanced AI Features**: More sophisticated AI algorithms
- **Interview Simulation**: AI-powered mock interviews
- **Skill Development Tracking**: AI-recommended learning paths
- **Salary Prediction**: ML-based salary estimation
- **Industry Trend Analysis**: AI-powered market insights

---

**Note**: This project demonstrates the integration of modern web technologies with AI/ML capabilities to create a comprehensive job portal solution. The code is well-structured, documented, and ready for further development and deployment.