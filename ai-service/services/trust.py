import math

def calculate_trust_score(issuer_rep, verification_count, age_in_days, endorsements=0, anomalies_score=0):
    """
    Advanced Trust Score Formula:
    - Base: Issuer Reputation (40%)
    - Global Verification Volume (20%) - Logarithmic scale
    - Certificate Maturity/Age (15%)
    - Peer Endorsements (10%)
    - AI Authenticity Verification (15%) - Penalty based
    
    Scaled to 0-100
    """
    
    # 1. Issuer Reputation (0-100)
    rep_contribution = min(issuer_rep, 100) * 0.40
    
    # 2. Verification Count (Logarithmic to handle high volume without skewing)
    # log10(100) = 2, so map 100+ verifications to 20 points
    count_contribution = min(math.log10(verification_count + 1) * 10, 20)
    
    # 3. Age Maturity (Max points at 1 year / 365 days)
    age_contribution = min((age_in_days / 365) * 15, 15)
    
    # 4. Peer Endorsements (10 points max, 1 point per endorsement up to 10)
    end_contribution = min(endorsements * 1, 10)
    
    # 5. AI Authenticity deduction (anomalies_score is 0-100, where 100 is highly suspicious)
    # We add 15 points if 0 anomalies, and deduct as it increases
    auth_contribution = max(0, 15 - (anomalies_score * 0.15))
    
    final_score = rep_contribution + count_contribution + age_contribution + end_contribution + auth_contribution
    
    # Hard cap at 100, floor at 0
    return round(max(0, min(final_score, 100)), 2)
