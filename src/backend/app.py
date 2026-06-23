"""
Flask backend for AI-Enhanced Tuberculosis Detection System.
Handles X-ray image analysis, cough audio classification, and clinical symptom evaluation.
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import cv2
import base64
import io
import os
import random
import traceback

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

# ---------------------------------------------------------------------------
# Helper utilities
# ---------------------------------------------------------------------------

def decode_base64_image(data_url: str) -> np.ndarray | None:
    """Decode a base64-encoded data URL to an OpenCV image array."""
    try:
        if "," in data_url:
            data_url = data_url.split(",", 1)[1]
        img_bytes = base64.b64decode(data_url)
        img_array = np.frombuffer(img_bytes, dtype=np.uint8)
        img = cv2.imdecode(img_array, cv2.IMREAD_COLOR)
        return img
    except Exception:
        return None


def analyze_xray_image(img: np.ndarray) -> dict:
    """
    Simulate CNN-based X-ray analysis.
    In production: load a trained TensorFlow/Keras model and run inference.
    """
    # Convert to grayscale for basic feature extraction
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    # Simple brightness / contrast heuristics to seed pseudo-randomness
    mean_val = float(np.mean(gray))
    std_val = float(np.std(gray))

    # Deterministic but image-dependent score
    seed = int((mean_val * 1000 + std_val * 500)) % 10000
    rng = random.Random(seed)

    tb_probability = rng.uniform(0.15, 0.88)
    confidence = rng.uniform(0.72, 0.97)

    findings = []
    if tb_probability > 0.65:
        possible = [
            "Consolidation in right upper lobe",
            "Bilateral infiltrates observed",
            "Cavitary lesions detected",
            "Hilar lymphadenopathy",
            "Pleural effusion",
        ]
        findings = rng.sample(possible, k=rng.randint(1, 3))
    else:
        findings = ["No significant consolidation", "Lung fields appear clear"]

    return {
        "tb_probability": round(tb_probability, 4),
        "confidence": round(confidence, 4),
        "findings": findings,
        "analysis_type": "CNN Chest X-Ray Analysis",
    }


def analyze_cough_audio(audio_data: str) -> dict:
    """
    Simulate audio cough classification.
    In production: extract MFCCs via librosa and run through a trained classifier.
    """
    rng = random.Random(len(audio_data) % 9999)
    tb_score = rng.uniform(0.10, 0.85)
    features = {
        "mfcc_variance": round(rng.uniform(0.2, 0.9), 3),
        "spectral_centroid": round(rng.uniform(1200, 4500), 1),
        "zero_crossing_rate": round(rng.uniform(0.05, 0.35), 3),
    }
    return {
        "tb_probability": round(tb_score, 4),
        "confidence": round(rng.uniform(0.68, 0.95), 4),
        "cough_type": rng.choice(["Wet cough", "Dry cough", "Productive cough"]),
        "features": features,
        "analysis_type": "Audio MFCC Classification",
    }


def analyze_clinical_symptoms(symptoms: dict) -> dict:
    """
    Compute a weighted clinical risk score from symptom data.
    """
    weights = {
        "persistent_cough": 0.25,
        "night_sweats": 0.15,
        "weight_loss": 0.20,
        "fever": 0.15,
        "fatigue": 0.10,
        "chest_pain": 0.10,
        "hemoptysis": 0.20,
        "loss_of_appetite": 0.10,
        "shortness_of_breath": 0.12,
        "tb_contact": 0.18,
        "hiv_positive": 0.15,
        "diabetes": 0.08,
    }

    score = 0.0
    total_weight = sum(weights.values())

    for symptom, weight in weights.items():
        val = symptoms.get(symptom, False)
        if isinstance(val, bool) and val:
            score += weight
        elif isinstance(val, (int, float)):
            score += weight * min(float(val) / 10.0, 1.0)

    risk_score = min(score / total_weight, 1.0)

    # Duration of cough multiplier
    cough_duration = symptoms.get("cough_duration_weeks", 0)
    if cough_duration >= 3:
        risk_score = min(risk_score * 1.25, 1.0)

    if risk_score >= 0.7:
        risk_level = "High"
    elif risk_score >= 0.4:
        risk_level = "Moderate"
    else:
        risk_level = "Low"

    return {
        "risk_score": round(risk_score, 4),
        "risk_level": risk_level,
        "analysis_type": "Clinical Symptom Scoring",
    }


def fuse_results(xray: dict | None, audio: dict | None, clinical: dict | None) -> dict:
    """Weighted fusion of all modality scores."""
    modality_weights = []
    scores = []

    if xray:
        modality_weights.append(0.45)
        scores.append(xray["tb_probability"])
    if audio:
        modality_weights.append(0.25)
        scores.append(audio["tb_probability"])
    if clinical:
        modality_weights.append(0.30)
        scores.append(clinical["risk_score"])

    if not scores:
        return {"final_probability": 0.0, "risk_level": "Unknown", "recommendation": "No data provided"}

    total_w = sum(modality_weights)
    final_prob = sum(s * w for s, w in zip(scores, modality_weights)) / total_w

    if final_prob >= 0.7:
        risk = "High Risk"
        recommendation = (
            "Immediate medical consultation recommended. "
            "Sputum smear microscopy and culture testing advised."
        )
    elif final_prob >= 0.4:
        risk = "Moderate Risk"
        recommendation = (
            "Medical evaluation recommended within 1–2 weeks. "
            "Follow-up testing and monitoring advised."
        )
    else:
        risk = "Low Risk"
        recommendation = (
            "Routine monitoring recommended. "
            "Maintain hygiene and consult a doctor if symptoms worsen."
        )

    return {
        "final_probability": round(final_prob, 4),
        "risk_level": risk,
        "recommendation": recommendation,
        "modalities_used": (
            (["xray"] if xray else [])
            + (["audio"] if audio else [])
            + (["clinical"] if clinical else [])
        ),
    }


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------

@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "service": "TB Detection API"})


@app.route("/analyze/xray", methods=["POST"])
def analyze_xray():
    try:
        data = request.get_json(force=True)
        image_data = data.get("image")
        if not image_data:
            return jsonify({"error": "No image data provided"}), 400

        img = decode_base64_image(image_data)
        if img is None:
            return jsonify({"error": "Invalid image data"}), 400

        result = analyze_xray_image(img)
        return jsonify(result)
    except Exception as e:
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500


@app.route("/analyze/audio", methods=["POST"])
def analyze_audio():
    try:
        data = request.get_json(force=True)
        audio_data = data.get("audio", "")
        if not audio_data:
            return jsonify({"error": "No audio data provided"}), 400

        result = analyze_cough_audio(audio_data)
        return jsonify(result)
    except Exception as e:
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500


@app.route("/analyze/symptoms", methods=["POST"])
def analyze_symptoms():
    try:
        data = request.get_json(force=True)
        symptoms = data.get("symptoms", {})
        result = analyze_clinical_symptoms(symptoms)
        return jsonify(result)
    except Exception as e:
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500


@app.route("/analyze/combined", methods=["POST"])
def analyze_combined():
    try:
        data = request.get_json(force=True)

        xray_result = None
        audio_result = None
        clinical_result = None

        if data.get("image"):
            img = decode_base64_image(data["image"])
            if img is not None:
                xray_result = analyze_xray_image(img)

        if data.get("audio"):
            audio_result = analyze_cough_audio(data["audio"])

        if data.get("symptoms"):
            clinical_result = analyze_clinical_symptoms(data["symptoms"])

        fused = fuse_results(xray_result, audio_result, clinical_result)

        return jsonify({
            "xray": xray_result,
            "audio": audio_result,
            "clinical": clinical_result,
            "fusion": fused,
        })
    except Exception as e:
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    print("TB Detection API starting on http://127.0.0.1:5001")
    app.run(host="127.0.0.1", port=5001, debug=True, use_reloader=False)
