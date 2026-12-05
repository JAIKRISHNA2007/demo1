# ML Backend - Change Detection

## Setup

```bash
cd ml-backend
pip install -r requirements.txt
python app.py
```

Server runs on http://localhost:5001

## API Endpoints

- `GET /api/health` - Check status
- `GET /api/locations` - Get all locations with analysis
- `GET /api/analyze/<location_id>` - Analyze specific location
- `GET /api/image/<location_id>/<type>` - Get images (before/after/analysis/mask)

## Algorithm

Uses **Structural Similarity Index (SSIM)** + **Contour Detection**:
1. Convert images to grayscale
2. Apply Gaussian blur
3. Compute SSIM difference
4. Threshold and detect contours
5. Calculate confidence score
