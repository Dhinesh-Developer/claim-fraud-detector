# ai-service/app.py
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, Optional
import google.generativeai as genai
import pickle
import numpy as np
from datetime import datetime
import re

app = FastAPI()

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:8080"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# AIzaSyAUP1a2HvvpDHRWZEfFSCEMeiPM9RxrjpQ
# Configure Gemini API
genai.configure(api_key="AIzaSyAUP1a2HvvpDHRWZEfFSCEMeiPM9RxrjpQ")  # Get from https://makersuite.google.com/app/apikey
gemini_model = genai.GenerativeModel('gemini-pro')

# Simple ML Model (Random Forest)
class SimpleFraudDetector:
    def __init__(self):
        self.load_model()
    
    def load_model(self):
        # Create a simple rule-based model
        # In production, you would train and load a real model
        pass
    
    def predict(self, features):
        # Simple scoring logic
        score = 0
        
        # Feature 1: High claim amount (>50,000)
        if features.get('claim_amount', 0) > 50000:
            score += 30
        
        # Feature 2: FIR mismatch
        if features.get('fir_mismatch', False):
            score += 25
        
        # Feature 3: Duplicate claim
        if features.get('duplicate_claim', False):
            score += 20
        
        # Feature 4: Suspicious garage
        if features.get('suspicious_garage', False):
            score += 25
        
        return min(score, 100)

fraud_detector = SimpleFraudDetector()

class ClaimRequest(BaseModel):
    claim_amount: float
    vehicle_number: str
    accident_description: str
    documents: Dict[str, str]

class FraudResponse(BaseModel):
    fraud_score: int
    reasoning: str
    extracted_data: Dict

@app.post("/detect-fraud", response_model=FraudResponse)
async def detect_fraud(claim: ClaimRequest):
    try:
        # Extract text from documents using Gemini
        extracted_data = await extract_document_data(claim.documents)
        
        # Perform fraud checks
        fraud_score, reasoning = perform_fraud_checks(claim, extracted_data)
        
        return FraudResponse(
            fraud_score=fraud_score,
            reasoning=reasoning,
            extracted_data=extracted_data
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

async def extract_document_data(documents: Dict[str, str]) -> Dict:
    extracted = {}
    
    for doc_type, text in documents.items():
        prompt = f"""
        Extract the following information from this {doc_type} document:
        
        Document text: {text}
        
        Please extract:
        1. Repair amount (if garage bill)
        2. Garage name and GST number (if garage bill)
        3. FIR date and incident description (if FIR)
        4. Any suspicious patterns or inconsistencies
        
        Return as JSON format.
        """
        
        try:
            response = gemini_model.generate_content(prompt)
            extracted[doc_type] = response.text
        except:
            extracted[doc_type] = "Extraction failed"
    
    return extracted

def perform_fraud_checks(claim: ClaimRequest, extracted_data: Dict) -> tuple:
    score = 0
    reasoning = []
    
    # Check 1: High claim amount
    if claim.claim_amount > 50000:
        score += 30
        reasoning.append(f"High claim amount: ₹{claim.claim_amount}")
    elif claim.claim_amount > 25000:
        score += 15
        reasoning.append(f"Moderate claim amount: ₹{claim.claim_amount}")
    
    # Check 2: Duplicate vehicle
    if check_duplicate_vehicle(claim.vehicle_number):
        score += 20
        reasoning.append("Duplicate vehicle number found in previous claims")
    
    # Check 3: Suspicious patterns in description
    suspicious_keywords = ['fake', 'staged', 'intentional', 'deliberate']
    desc_lower = claim.accident_description.lower()
    if any(keyword in desc_lower for keyword in suspicious_keywords):
        score += 15
        reasoning.append("Suspicious keywords detected in accident description")
    
    # Check 4: Extract and analyze with Gemini
    analysis_prompt = f"""
    Analyze this insurance claim for fraud indicators:
    
    Claim Amount: ₹{claim.claim_amount}
    Vehicle: {claim.vehicle_number}
    Description: {claim.accident_description}
    Extracted Data: {extracted_data}
    
    Return:
    1. Fraud score (0-100)
    2. Top 3 reasons for suspicion
    3. Recommended action
    """
    
    try:
        response = gemini_model.generate_content(analysis_prompt)
        reasoning.append("AI Analysis: " + response.text[:200])
    except:
        pass
    
    # Use ML model prediction
    features = {
        'claim_amount': claim.claim_amount,
        'fir_mismatch': check_fir_mismatch(extracted_data),
        'duplicate_claim': score > 0,
        'suspicious_garage': check_garage_validity(extracted_data)
    }
    
    ml_score = fraud_detector.predict(features)
    final_score = max(score, ml_score)
    
    return min(final_score, 100), " | ".join(reasoning)

async def check_duplicate_vehicle(vehicle_number: str) -> bool:
    # In real implementation, check database
    return False

def check_fir_mismatch(extracted_data: Dict) -> bool:
    # Check for date mismatches
    return False

def check_garage_validity(extracted_data: Dict) -> bool:
    # Check GST number validity
    return False

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)