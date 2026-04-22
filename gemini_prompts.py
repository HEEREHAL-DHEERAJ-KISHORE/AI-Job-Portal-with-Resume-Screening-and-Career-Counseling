# Gemini API Prompts for AI Job Portal

"""
This file contains the prompts used for the Gemini API in the AI Job Portal.
These prompts are used for resume analysis, career guidance, and AI screening.
"""

# Resume Analysis Prompt
RESUME_ANALYSIS_PROMPT = """
Analyze the following resume and provide a comprehensive evaluation. Include:

1. Overall Rating (1-10)
2. Key Skills Extracted (list of skills found in the resume)
3. Strengths (at least 3 points)
4. Areas for Improvement (at least 3 points)
5. Missing Skills (skills that would make the candidate more competitive)
6. Career Path Suggestions (at least 2 potential career paths based on the resume)
7. Recommendations (specific actionable advice to improve the resume)

Format the response as JSON with the following structure:
{
    "overall_rating": number,
    "skills": [list of strings],
    "strengths": [list of strings],
    "areas_for_improvement": [list of strings],
    "missing_skills": [list of strings],
    "career_suggestions": [list of strings],
    "recommendations": [list of strings]
}

Here is the resume text:
{resume_text}
"""

# Career Guidance Prompt
CAREER_GUIDANCE_PROMPT = """
Based on the following information about a job seeker, provide personalized career guidance:

Experience: {experience}
Education: {education}
Skills: {skills}
Interests: {interests}
Preferred Work Environment: {work_environment}
Career Goals: {career_goals}
Additional Information: {additional_info}

Provide a comprehensive career guidance report with the following sections:

1. Recommended Career Paths (at least 3)
2. Skills to Develop (at least 5 skills that would enhance their career prospects)
3. Recommended Courses or Certifications (at least 3)
4. Target Roles and Companies (at least 3 specific roles and types of companies)
5. Industry Trends (relevant to their background and interests)
6. Action Plan (step-by-step plan for the next 6-12 months)

Format the response as JSON with the following structure:
{
    "career_paths": [list of strings],
    "skills_to_develop": [list of strings],
    "recommended_courses": [list of strings],
    "target_roles": [list of strings],
    "industry_trends": [list of strings],
    "action_plan": [list of strings]
}
"""

# AI Screening Prompt
AI_SCREENING_PROMPT = """
Generate AI screening criteria for job applications. The criteria should include:

1. Key skills to look for in resumes
2. Experience level requirements
3. Education requirements
4. Red flags to watch for
5. Bonus qualifications

Format as JSON with keys: skills, experience, education, red_flags, bonus_qualifications
"""

# Job Matching Prompt
JOB_MATCHING_PROMPT = """
Analyze the following resume and job description to determine the match percentage and provide recommendations.

Resume:
{resume_text}

Job Description:
{job_description}

Provide a comprehensive analysis with the following sections:

1. Match Percentage (0-100%)
2. Matching Skills (skills that match between the resume and job description)
3. Missing Skills (skills in the job description that are not in the resume)
4. Recommendations (how the candidate can improve their match)
5. Overall Assessment (whether the candidate should apply for this job)

Format the response as JSON with the following structure:
{
    "match_percentage": number,
    "matching_skills": [list of strings],
    "missing_skills": [list of strings],
    "recommendations": [list of strings],
    "overall_assessment": string
}
"""

# Interview Question Generator Prompt
INTERVIEW_QUESTION_GENERATOR_PROMPT = """
Based on the following job description and candidate resume, generate a set of tailored interview questions.

Job Description:
{job_description}

Candidate Resume:
{resume_text}

Generate the following types of questions:

1. Technical Questions (specific to the skills required)
2. Behavioral Questions (to assess soft skills and cultural fit)
3. Experience-Based Questions (to verify past experience)
4. Scenario Questions (to assess problem-solving abilities)
5. Follow-up Questions (to dig deeper into initial responses)

Format the response as JSON with the following structure:
{
    "technical_questions": [list of strings],
    "behavioral_questions": [list of strings],
    "experience_questions": [list of strings],
    "scenario_questions": [list of strings],
    "followup_questions": [list of strings]
}
"""