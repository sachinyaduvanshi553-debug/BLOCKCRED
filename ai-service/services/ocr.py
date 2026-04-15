import easyocr
import io
import cv2
from PIL import Image
import numpy as np

# Initialize the reader (CPU by default)
# Using 'en' and 'hi' (Hindi) if needed, but 'en' is primary for skills
reader = easyocr.Reader(['en'], gpu=False)

def preprocess_image(image_np):
    """
    Apply image processing to improve OCR quality.
    """
    # Convert to grayscale
    gray = cv2.cvtColor(image_np, cv2.COLOR_RGB2GRAY)
    
    # Increase contrast / Denoise
    denoised = cv2.fastNlMeansDenoising(gray, h=10)
    
    # Adaptive thresholding to handle uneven lighting
    thresh = cv2.adaptiveThreshold(
        denoised, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, 
        cv2.THRESH_BINARY, 11, 2
    )
    
    return thresh

def extract_text_from_image(image_bytes: bytes):
    # Convert bytes to PIL Image
    image = Image.open(io.BytesIO(image_bytes)).convert('RGB')
    image_np = np.array(image)
    
    # Pre-process for better OCR
    processed_image = preprocess_image(image_np)
    
    # Run OCR on both raw and processed for maximum recall? 
    # Usually processed is better for noisy scans.
    results = reader.readtext(processed_image)
    
    # Fallback to raw if results are very sparse (sometimes thresholding kills light text)
    if len(results) < 3:
        results = reader.readtext(image_np)
        
    full_text = " ".join([res[1] for res in results])
    return full_text, results
