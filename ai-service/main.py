from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import time
import logging

from services.ocr import extract_text_from_image
from services.nlp import extract_skills_and_info
from services.detection import analyze_certificate_authenticity
from services.trust import calculate_trust_score

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("ai-service")

app = FastAPI(
    title="BLOCKCRED AI Service",
    description="Market-ready AI microservice for decentralized certificate verification.",
    version="1.0.0"
)

# Enable CORS for frontend/backend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict to specific domains
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request Models
class TrustRequest(BaseModel):
    issuer_rep: float
    verification_count: int
    age_in_days: int
    endorsements: Optional[int] = 0
    anomalies_score: Optional[int] = 0

# Endpoints
@app.post("/process-certificate", tags=["Orchestration"])
async def process_certificate(file: UploadFile = File(...)):
    """
    Unified endpoint to extract text, identify skills, detect fraud, and calculate trust in one go.
    """
    start_time = time.time()
    try:
        contents = await file.read()
        
        # 1. OCR
        text, raw_results = extract_text_from_image(contents)
        
        # 2. NLP Information Extraction
        info = extract_skills_and_info(text)
        
        # 3. Fraud Detection
        detection = analyze_certificate_authenticity(contents, raw_results)
        
        # 4. Partial Trust Calculation (using detection score)
        # Full trust usually needs issuer data from the blockchain/backend
        
        processing_time = time.time() - start_time
        
        logger.info(f"Processed certificate: {file.filename} in {processing_time:.2f}s")
        
        return {
            "success": True,
            "filename": file.filename,
            "extracted_text": text,
            "data": info,
            "security": detection,
            "processing_time": f"{processing_time:.2f}s"
        }
    except Exception as e:
        logger.error(f"Error processing certificate: {str(e)}")
        raise HTTPException(status_code=500, detail=f"AI Service Error: {str(e)}")

@app.post("/trust-score", tags=["Analysis"])
async def trust_score(req: TrustRequest):
    """
    Calculate the trust score based on issuer and authenticity metadata.
    """
    score = calculate_trust_score(
        req.issuer_rep, 
        req.verification_count, 
        req.age_in_days, 
        req.endorsements,
        req.anomalies_score
    )
    return {"trust_score": score}

@app.get("/health", tags=["System"])
def health():
    return {"status": "healthy", "timestamp": time.time(), "service": "blockcred-ai"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
