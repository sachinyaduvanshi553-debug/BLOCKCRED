import spacy
import re

# Load small model
nlp = spacy.load("en_core_web_sm")

SKILL_KEYWORDS = [
    # Programming
    "Python", "JavaScript", "Solidity", "TypeScript", "Java", "C++", "C#", "Rust", "Go", "PHP", "Ruby",
    # Web / Frontend / Backend
    "React", "Node.js", "Express", "Next.js", "Tailwind", "CSS", "HTML", "Vue", "Angular", "Django", "Flask",
    # Blockchain / Web3
    "Blockchain", "Ethereum", "Polygon", "Smart Contracts", "Web3", "Hardhat", "Truffle", "Cryptography", "NFT", "DeFi",
    # AI / ML
    "Machine Learning", "AI", "NLP", "Deep Learning", "Computer Vision", "TensorFlow", "PyTorch", "Data Science",
    # DevOps / Infrastructure
    "AWS", "Azure", "Cloud Computing", "Docker", "Kubernetes", "CI/CD", "Linux", "GCP", "Microservices",
    # Databases
    "SQL", "MongoDB", "PostgreSQL", "Redis", "Firebase", "Oracle",
    # Cyber / Security
    "Cybersecurity", "Ethical Hacking", "Security Auditing", "Zero Knowledge",
    # Soft Skills / Misc
    "Project Management", "Agile", "Scrum", "Communication", "Teamwork"
]

def extract_skills_and_info(text: str):
    doc = nlp(text)
    
    extracted_skills = []
    organizations = []
    
    # 1. Enhanced keyword matching (Case Insensitive)
    text_lower = text.lower()
    for skill in SKILL_KEYWORDS:
        if skill.lower() in text_lower:
            # Avoid partial matches like 'Go' in 'Good' or 'Django' in 'Agile Django'
            # Using simple word boundary check
            if re.search(r'\b' + re.escape(skill) + r'\b', text, re.IGNORECASE):
                extracted_skills.append(skill)
    
    # 2. Pattern Matching with Regex
    # Date extraction (Standard formats like DD/MM/YYYY, Month YYYY)
    date_patterns = [
        r'\d{1,2}[/-]\d{1,2}[/-]\d{2,4}', # 12/05/2023
        r'(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d{4}', # May 2023
        r'\d{4}' # Year only
    ]
    dates = []
    for pattern in date_patterns:
        matches = re.findall(pattern, text)
        dates.extend(matches)

    # Certificate ID patterns (Mock patterns like ID: ABC-123)
    id_match = re.search(r'(?:ID|No|Certificate Number|Hash)[:\s]+([A-Za-z0-9\-]+)', text, re.IGNORECASE)
    cert_id = id_match.group(1) if id_match else None

    # Grade / GPA patterns
    grade_match = re.search(r'(?:Grade|GPA|Score)[:\s]+([A-Z\d\.\/\%]+)', text, re.IGNORECASE)
    grade = grade_match.group(1) if grade_match else None
    
    # 3. NER for Organizations
    for ent in doc.ents:
        if ent.label_ == "ORG":
            organizations.append(ent.text)
            
    return {
        "skills": list(set(extracted_skills)),
        "organizations": list(set(organizations)),
        "dates": list(set(dates)),
        "certificate_id": cert_id,
        "grade": grade,
        "domain": "Technology" if any(s in SKILL_KEYWORDS[:40] for s in extracted_skills) else "General"
    }
