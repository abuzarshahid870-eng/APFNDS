import os
from dotenv import load_dotenv
from transformers import pipeline
from bs4 import BeautifulSoup
from urllib.parse import urlparse
import requests
from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
import re
load_dotenv()

HF_TOKEN = os.getenv("HF_TOKEN")
news_classifier = pipeline(
    "text-classification",
    model="zodumair/sifta-fake-news-detector",
    truncation=True,
    max_length=256
)
app = Flask(__name__)
CORS(app)

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///apfnds.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)


# Database Model
class NewsCheck(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    news_text = db.Column(db.Text, nullable=False)
    result = db.Column(db.String(20), nullable=False)
    credibility_score = db.Column(db.Integer, nullable=False)
    explanation = db.Column(db.Text)


# Rule-Based Fake News Detection
def detect_news(text):

    score = 50
    triggered_rules = []

    suspicious_words = [
        "shocking", "breaking", "secret",
        "miracle", "unbelievable", "urgent",
        "exposed", "share immediately"
    ]

    for word in suspicious_words:
        if word in text.lower():
            score -= 8
            triggered_rules.append(
                f"Suspicious phrase detected: {word}"
            )

    if text.isupper() and len(text) > 20:
        score -= 15
        triggered_rules.append(
            "Excessive capital letters detected"
        )

    if text.count("!") >= 3:
        score -= 10
        triggered_rules.append(
            "Excessive exclamation marks detected"
        )

    if len(text.split()) < 5:
        score -= 10
        triggered_rules.append(
            "News content is too short"
        )

    score = max(0, min(100, score))

    if score >= 50:
        result = "Likely Real"
    else:
        result = "Suspicious"

    if not triggered_rules:
        triggered_rules.append(
            "No suspicious patterns detected"
        )

    return result, score, triggered_rules


# Home Route
@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "APFNDS Backend is Running!"
    })


# Check News API
@app.route("/api/check-news", methods=["POST"])
def check_news():

    data = request.get_json(silent=True) or {}
    news_text = data.get("news_text", "").strip()

    if not news_text:
        return jsonify({
            "error": "Please enter news text"
        }), 400

    result, score, rules = detect_news(news_text)

    new_check = NewsCheck(
        news_text=news_text,
        result=result,
        credibility_score=score,
        explanation=", ".join(rules)
    )

    db.session.add(new_check)
    db.session.commit()

    return jsonify({
        "result": result,
        "credibility_score": score,
        "triggered_rules": rules
    })


# News History API
@app.route("/api/history", methods=["GET"])
def history():

    records = NewsCheck.query.order_by(
        NewsCheck.id.desc()
    ).all()

    return jsonify([
        {
            "id": record.id,
            "news_text": record.news_text,
            "result": record.result,
            "credibility_score": record.credibility_score
        }
        for record in records
    ])

@app.route("/api/check-url", methods=["POST"])
def check_url():

    data = request.get_json(silent=True) or {}
    url = data.get("url", "").strip()

    parsed_url = urlparse(url)

    if parsed_url.scheme not in ("http", "https") or not parsed_url.hostname:
        return jsonify({
            "error": "Please enter a valid HTTP or HTTPS URL"
        }), 400

    if parsed_url.username or parsed_url.password:
        return jsonify({
            "error": "URLs containing login credentials are not allowed"
        }), 400

    try:
        response = requests.get(
            url,
            timeout=10,
            headers={"User-Agent": "APFNDS/1.0"},
            allow_redirects=False
        )

        if response.is_redirect:
            return jsonify({
                "error": "Redirected URLs are not supported. Enter the final article URL."
            }), 400

        response.raise_for_status()

        if "text/html" not in response.headers.get("Content-Type", "").lower():
            return jsonify({
                "error": "The URL must point to an HTML article"
            }), 400

        soup = BeautifulSoup(response.text, "html.parser")

        for element in soup(["script", "style", "nav", "footer", "header"]):
            element.decompose()

        article = soup.find("article") or soup.find("main") or soup.body

        if article is None:
            return jsonify({
                "error": "Could not extract article content"
            }), 400

        news_text = article.get_text(" ", strip=True)

        if len(news_text.split()) < 5:
            return jsonify({
                "error": "Not enough article text found"
            }), 400

        result, score, rules = detect_news(news_text)

        new_check = NewsCheck(
            news_text=news_text,
            result=result,
            credibility_score=score,
            explanation=", ".join(rules)
        )

        db.session.add(new_check)
        db.session.commit()

        return jsonify({
            "url": url,
            "result": result,
            "credibility_score": score,
            "triggered_rules": rules,
            "extracted_text": news_text[:1000]
        })

    except requests.RequestException:
        return jsonify({
            "error": "Unable to fetch this article. Check the URL and try again."
        }), 400


@app.route("/api/ai-check", methods=["POST"])
def ai_check():
    data = request.get_json(silent=True) or {}
    news_text = data.get("news_text", "").strip()

    if not news_text:
        return jsonify({"error": "Please enter news text"}), 400

    try:
        prediction = news_classifier(news_text)[0]

        label = prediction["label"].upper()
        confidence = round(prediction["score"] * 100, 2)

        verdict = (
            "Potentially Fake" if label == "FAKE"
            else "Likely Real"
        )

        return jsonify({
            "result": verdict,
            "label": label,
            "confidence": confidence,
            "message": (
                "AI prediction based on learned text patterns. "
                "This is not independent fact verification."
            )
        })

    except Exception:
        app.logger.exception("Local AI analysis failed")
        return jsonify({
            "error": "AI model analysis failed."
        }), 500

# Start Server
if __name__ == "__main__":
    with app.app_context():
        db.create_all()

    app.run(debug=True, port=5000)
