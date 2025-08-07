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
| **Authentication** | Firebase Authentication |
| **AI/ML** | Google Gemini API, spaCy NLP |
| **Document Processing** | PyPDF2, python-docx |
| **Database** | Firebase Firestore (optional) |
| **Styling** | Custom CSS, Font Awesome Icons |

## 📁 Project Structure

```
AI JOB PORTAL/
├── app.py                          # Main Flask application
├── requirements.txt                 # Python dependencies
├── Readme.ini                      # Project specifications
├── README.md                       # This file
├── templates/                      # HTML templates
│   ├── index.html                  # Homepage
│   ├── login.html                  # User login
│   ├── register.html               # User registration
│   ├── dashboard.html              # User dashboard
│   ├── resume_upload.html          # Resume analysis page
│   ├── career_counseling.html      # Career guidance
│   ├── job_listings.html          # Job search
│   ├── employer_dashboard.html     # Employer dashboard
│   ├── job_post.html              # Job posting form
│   └── analysis_result.html       # Analysis results
└── static/                        # Static assets
    ├── css/
    │   └── style.css              # Custom styles
    └── js/
        ├── firebase_config.js     # Firebase configuration
        ├── auth.js                # Authentication logic
        ├── main.js                # General utilities
        ├── dashboard.js           # Dashboard functionality
        ├── resume_upload.js       # Resume upload logic
        ├── career_counseling.js   # Career counseling
        ├── job_listings.js        # Job search logic
        ├── employer_dashboard.js  # Employer dashboard
        ├── job_post.js            # Job posting
        └── analysis_result.js     # Analysis display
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

### 🔍 Smart Job Search
- Browse comprehensive job listings
- AI-powered job matching
- One-click application system
- Application tracking dashboard
- Job alerts and notifications

### 🏢 Employer Portal
- Post job listings with detailed requirements
- AI-powered resume screening
- Candidate matching and ranking
- Application management system
- Analytics and insights

### 🔐 Secure Authentication
- Firebase Authentication integration
- Email/password authentication
- Session management
- Role-based access (Job Seeker/Employer)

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

### 5. Environment Variables
Create a `.env` file in the root directory:
```env
SECRET_KEY=your-secret-key-here
GEMINI_API_KEY=your-gemini-api-key
FIREBASE_API_KEY=your-firebase-api-key
FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your-sender-id
FIREBASE_APP_ID=your-app-id
```

### 6. Firebase Setup
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication → Email/Password
4. Add your web app and get the configuration
5. Update `static/js/firebase_config.js` with your Firebase config
6. Download service account key and save as `firebase-service-account.json`

### 7. Gemini API Setup
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create an API key
3. Add it to your `.env` file

### 8. Run the Application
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

4. **Job Search**
   - Browse available job listings
   - Use filters to find relevant positions
   - Apply directly through the portal

### For Employers

1. **Registration/Login**
   - Create an account or login
   - Choose "Employer" role during registration

2. **Post Jobs**
   - Use the job posting form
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

### Job Management
- `GET /api/jobs` - Get all job listings
- `POST /api/post_job` - Post new job listing
- `POST /api/apply_job` - Apply for a job
- `GET /api/applications` - Get applications (employer)

## 🎨 UI/UX Features

- **Responsive Design**: Works on all devices
- **Modern Interface**: Clean, professional Bootstrap 5 design
- **Interactive Elements**: Smooth animations and transitions
- **User-Friendly**: Intuitive navigation and clear call-to-actions
- **Accessibility**: WCAG compliant design

## 🔒 Security Features

- **Firebase Authentication**: Secure user authentication
- **Input Validation**: Both client and server-side validation
- **CORS Protection**: Cross-origin request handling
- **Environment Variables**: Secure configuration management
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
3. Set up Firebase project for production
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

---

**Note**: This project demonstrates the integration of modern web technologies with AI/ML capabilities to create a comprehensive job portal solution. The code is well-structured, documented, and ready for further development and deployment. 