from PIL import Image
from PIL.ExifTags import TAGS
import io

def analyze_certificate_authenticity(image_bytes, ocr_results):
    """
    Multimodal fraud detection: Metadata + OCR Layout Analysis.
    """
    anomalies = []
    suspicion_level = 0
    
    # 1. Metadata Analysis (EXIF)
    try:
        img = Image.open(io.BytesIO(image_bytes))
        exif_data = img._getexif()
        if exif_data:
            for tag_id, value in exif_data.items():
                tag = TAGS.get(tag_id, tag_id)
                # Check for editing software markers
                sofware_markers = ["photoshop", "gimp", "snapseed", "canva", "picsart"]
                if tag == "Software" and any(m in str(value).lower() for m in sofware_markers):
                    anomalies.append(f"Image edited with {value}")
                    suspicion_level += 40
    except Exception:
        pass # Some images don't have EXIF or it's stripped

    # 2. OCR Layout & Confidence Analysis
    full_text = " ".join([res[1] for res in ocr_results])
    
    # Confidence threshold
    low_confidence_count = sum(1 for res in ocr_results if res[2] < 0.5)
    if low_confidence_count > len(ocr_results) * 0.3:
        anomalies.append("Extremely low text clarity (Common in deepfakes/re-scans)")
        suspicion_level += 30
    
    # Alignment & Tilt Check
    if len(ocr_results) > 2:
        for res in ocr_results:
            bbox = res[0]
            # bbox is [[x0,y0], [x1,y1], [x2,y2], [x3,y3]]
            # Check horizontal tilt: abs(y0 - y1)
            if abs(bbox[0][1] - bbox[1][1]) > 15:
                anomalies.append("Significant text tilt (Manual manipulation indicator)")
                suspicion_level += 20
                break

    # 3. Content Integrity Check
    required_keywords = ["CERTIFICATE", "COMPLETION", "ACHIEVEMENT", "AWARD", "DIPLOMA"]
    if not any(k in full_text.upper() for k in required_keywords):
        anomalies.append("Missing standard certificate headers/titles")
        suspicion_level += 20

    # 4. Logical Inconsistencies (Example: Date in the future)
    # This would require extracting dates first, handled in nlp.py
    # For now, we use suspicion_level to determine 'is_suspicious'

    return {
        "is_suspicious": suspicion_level >= 50,
        "anomalies": anomalies,
        "suspicion_score": suspicion_level,
        "authenticity_rating": max(0, 100 - suspicion_level)
    }
