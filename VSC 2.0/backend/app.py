# backend/app.py
import io
import json
import os
from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import numpy as np
from PIL import Image

# Prefer keras import for TF >=2.16
try:
    from keras.models import load_model
    from keras.applications.efficientnet import preprocess_input as efficientnet_preprocess
except Exception:
    from tensorflow.keras.models import load_model
    try:
        from tensorflow.keras.applications.efficientnet import preprocess_input as efficientnet_preprocess
    except Exception:
        efficientnet_preprocess = None  # may not be available

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # in production set to your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---- CONFIG ----
MODEL_PATH = os.getenv("MODEL_PATH", "plant_disease_model.h5")  # change if using another file
CLASS_JSON = os.path.join(os.path.dirname(__file__), "class_names.json")  # Fixed: __file__
IMG_SIZE = (224, 224)
TOP_K = 3   # return top-3 predictions

# ---- LOAD MODEL ----
print("Loading model from:", MODEL_PATH)
model = load_model(MODEL_PATH, compile=False)  # compile=False avoids some TF/Keras version issues
print("Loaded model. Summary:")
try:
    model.summary()
except Exception as e:
    print("Could not show model summary:", e)

# ---- CLASS NAMES: try JSON, else fallback to PlantVillage ordering ----
if os.path.exists(CLASS_JSON):
    with open(CLASS_JSON, "r") as f:
        CLASS_NAMES = json.load(f)
    print("Loaded class names from", CLASS_JSON)
else:
    # fallback: exact folder names from PlantVillage (use this if you did not save class_names.json)
    CLASS_NAMES = [
        "Pepper__bell___Bacterial_spot",  # Fixed: Corrected underscores
        "Pepper__bell___healthy",
        "Potato___Early_blight",
        "Potato___Late_blight",
        "Potato___healthy",
        "Tomato_Bacterial_spot",
        "Tomato_Early_blight",
        "Tomato_Late_blight",
        "Tomato_Leaf_Mold",
        "Tomato_Septoria_leaf_spot",
        "Tomato_Spider_mites_Two_spotted_spider_mite",
        "Tomato_Target_Spot",
        "Tomato_Yellow_Leaf_Curl_Virus",  # Fixed: Correct name
        "Tomato_mosaic_virus",
        "Tomato_healthy"
    ]
    print("Using fallback CLASS_NAMES (PlantVillage style). If labels are wrong, create class_names.json from your training notebook.")

# ---- IMAGE PREPROCESSING ----
def preprocess_image_bytes(file_bytes: bytes):
    """
    Returns a batch tensor shaped (1, H, W, 3) ready for model.predict
    This tries to match common training pipelines:
      - convert to RGB
      - resize to IMG_SIZE
      - if EfficientNet preprocess is available, use it (scales to -1..1)
      - otherwise scale /255.0
    """
    img = Image.open(io.BytesIO(file_bytes)).convert("RGB")
    img = img.resize(IMG_SIZE)
    arr = np.array(img).astype(np.float32)
    # Try EfficientNet preprocess if available and likely used in training
    if 'efficientnet' in getattr(model, 'name', '').lower() or efficientnet_preprocess is not None:
        try:
            # efficientnet_preprocess expects float images in range 0-255
            x = efficientnet_preprocess(arr.copy())
            x = np.expand_dims(x, axis=0)
            return x
        except Exception:
            pass
    # fallback normalization to 0-1
    arr = arr / 255.0
    arr = np.expand_dims(arr, axis=0)
    return arr

# ---- PREDICT ENDPOINT ----
@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    # Validate file type
    if not file.content_type.startswith('image/'):
        return {"error": "File must be an image"}
    
    # read bytes
    contents = await file.read()
    
    # Validate file size (max 10MB)
    if len(contents) > 10 * 1024 * 1024:
        return {"error": "Image too large (max 10MB)"}
    
    try:
        x = preprocess_image_bytes(contents)
        preds = model.predict(x, verbose=0)
        preds = preds[0]  # shape (num_classes,)
        
        # safety: softmax may already applied; ensure non-negative
        if np.any(preds < 0):
            # if logits, apply softmax
            from scipy.special import softmax
            probs = softmax(preds)
        else:
            probs = preds / (np.sum(preds) + 1e-12)

        # top-k
        top_idx = probs.argsort()[-TOP_K:][::-1]
        top = [{"class": CLASS_NAMES[int(i)], "confidence": float(round(100.0 * float(probs[int(i)]), 2))} for i in top_idx]

        # debug print (will appear in backend logs)
        print("Top preds:", top)

        return {"predictions": top}
    
    except Exception as e:
        print(f"Prediction error: {e}")
        return {"error": f"Prediction failed: {str(e)}"}

# ---- simple health check ----
@app.get("/ping")
def ping():
    return {"status": "ok"}

@app.get("/")
def root():
    return {"message": "Plant Disease Detection API is running!"}

if __name__ == "__main__":  # Fixed: Corrected __name__
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)