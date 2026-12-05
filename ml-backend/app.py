from flask import Flask, jsonify, send_file
from flask_cors import CORS
import cv2
import numpy as np
from skimage.metrics import structural_similarity as ssim
from PIL import Image
import io
import os

app = Flask(__name__)
CORS(app)

# Simulate low-resolution satellite images
def create_sample_images():
    """Create realistic before/after satellite images"""
    
    # Location 1: Construction detected
    before1 = np.ones((300, 400, 3), dtype=np.uint8) * 60  # Dark green (vegetation)
    before1[:, :, 1] = 100  # Green channel
    cv2.rectangle(before1, (50, 50), (350, 250), (40, 80, 40), -1)  # Forest area
    
    after1 = before1.copy()
    cv2.rectangle(after1, (150, 100), (280, 200), (180, 180, 180), -1)  # Building (gray)
    cv2.rectangle(after1, (160, 110), (270, 190), (200, 200, 200), -1)  # Lighter building
    
    # Location 2: Deforestation
    before2 = np.ones((300, 400, 3), dtype=np.uint8) * 50
    before2[:, :, 1] = 120  # Dense green
    cv2.circle(before2, (200, 150), 100, (30, 100, 30), -1)  # Forest patch
    
    after2 = before2.copy()
    cv2.rectangle(after2, (150, 100), (250, 200), (140, 100, 60), -1)  # Brown (cleared)
    
    # Location 3: No change
    before3 = np.ones((300, 400, 3), dtype=np.uint8) * 55
    before3[:, :, 1] = 95
    after3 = before3.copy()
    
    return {
        'loc1': {'before': before1, 'after': after1},
        'loc2': {'before': before2, 'after': after2},
        'loc3': {'before': before3, 'after': after3}
    }

IMAGES = create_sample_images()

def detect_change(before, after):
    """ML-based change detection using computer vision"""
    
    # Convert to grayscale
    gray_before = cv2.cvtColor(before, cv2.COLOR_BGR2GRAY)
    gray_after = cv2.cvtColor(after, cv2.COLOR_BGR2GRAY)
    
    # Apply Gaussian blur (preprocessing)
    gray_before = cv2.GaussianBlur(gray_before, (5, 5), 0)
    gray_after = cv2.GaussianBlur(gray_after, (5, 5), 0)
    
    # Compute SSIM (Structural Similarity Index)
    score, diff = ssim(gray_before, gray_after, full=True)
    diff = (diff * 255).astype("uint8")
    
    # Threshold the difference image
    thresh = cv2.threshold(diff, 0, 255, cv2.THRESH_BINARY_INV | cv2.THRESH_OTSU)[1]
    
    # Find contours (changed regions)
    contours, _ = cv2.findContours(thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    
    # Calculate change metrics
    total_pixels = gray_before.shape[0] * gray_before.shape[1]
    changed_pixels = cv2.countNonZero(thresh)
    change_percentage = (changed_pixels / total_pixels) * 100
    
    # Create change mask visualization
    change_mask = cv2.cvtColor(thresh, cv2.COLOR_GRAY2BGR)
    change_mask[:, :, 1] = 0  # Remove green channel
    change_mask[:, :, 0] = 0  # Remove blue channel
    
    # Overlay on original image
    result = after.copy()
    result = cv2.addWeighted(result, 0.7, change_mask, 0.3, 0)
    
    # Draw bounding boxes around changes
    for contour in contours:
        if cv2.contourArea(contour) > 100:  # Filter small changes
            x, y, w, h = cv2.boundingRect(contour)
            cv2.rectangle(result, (x, y), (x + w, y + h), (0, 0, 255), 2)
    
    confidence = max(0, min(100, int((1 - score) * 150)))  # Convert SSIM to confidence
    
    return {
        'changed': change_percentage > 5,
        'change_percentage': round(change_percentage, 2),
        'changed_pixels': changed_pixels,
        'confidence': confidence,
        'ssim_score': round(score, 4),
        'result_image': result,
        'change_mask': thresh
    }

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({'status': 'ML Backend Running', 'model': 'OpenCV + SSIM'})

@app.route('/api/analyze/<location_id>', methods=['GET'])
def analyze(location_id):
    """Analyze satellite images and detect changes"""
    
    if location_id not in IMAGES:
        return jsonify({'error': 'Location not found'}), 404
    
    before = IMAGES[location_id]['before']
    after = IMAGES[location_id]['after']
    
    result = detect_change(before, after)
    
    return jsonify({
        'location': location_id,
        'changed': result['changed'],
        'change_percentage': result['change_percentage'],
        'changed_pixels': result['changed_pixels'],
        'confidence': result['confidence'],
        'ssim_score': result['ssim_score'],
        'algorithm': 'Structural Similarity Index (SSIM) + Contour Detection'
    })

@app.route('/api/image/<location_id>/<image_type>', methods=['GET'])
def get_image(location_id, image_type):
    """Return satellite images"""
    
    if location_id not in IMAGES:
        return jsonify({'error': 'Location not found'}), 404
    
    if image_type == 'before':
        img = IMAGES[location_id]['before']
    elif image_type == 'after':
        img = IMAGES[location_id]['after']
    elif image_type == 'analysis':
        before = IMAGES[location_id]['before']
        after = IMAGES[location_id]['after']
        result = detect_change(before, after)
        img = result['result_image']
    elif image_type == 'mask':
        before = IMAGES[location_id]['before']
        after = IMAGES[location_id]['after']
        result = detect_change(before, after)
        img = cv2.cvtColor(result['change_mask'], cv2.COLOR_GRAY2BGR)
    else:
        return jsonify({'error': 'Invalid image type'}), 400
    
    # Convert to PIL and return
    img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    pil_img = Image.fromarray(img_rgb)
    
    img_io = io.BytesIO()
    pil_img.save(img_io, 'PNG')
    img_io.seek(0)
    
    return send_file(img_io, mimetype='image/png')

@app.route('/api/locations', methods=['GET'])
def get_locations():
    """Get all monitored locations"""
    
    locations = []
    for loc_id in IMAGES.keys():
        before = IMAGES[loc_id]['before']
        after = IMAGES[loc_id]['after']
        result = detect_change(before, after)
        
        locations.append({
            'id': loc_id,
            'changed': result['changed'],
            'confidence': result['confidence'],
            'change_percentage': result['change_percentage'],
            'changed_pixels': result['changed_pixels']
        })
    
    return jsonify({'locations': locations})

if __name__ == '__main__':
    print("🚀 ML Backend Starting...")
    print("📊 Change Detection Model: OpenCV + SSIM")
    print("🌐 Server: http://localhost:5001")
    app.run(host='0.0.0.0', port=5001, debug=True)
