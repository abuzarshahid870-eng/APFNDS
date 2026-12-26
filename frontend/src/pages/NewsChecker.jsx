
import { useState } from "react";
import {
  Search,
  ShieldCheck,
  AlertTriangle,
  Link as LinkIcon
} from "lucide-react";
import API, { aiCheckNews } from "../services/api";

function NewsChecker() {
  const [news, setNews] = useState("");
  const [url, setUrl] = useState("");
  const [mode, setMode] = useState("text");
  const [language, setLanguage] = useState("English");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [aiResult, setAiResult] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);

  // Basic rule-based news checking
  const checkNews = async () => {
    if (mode === "text" && !news.trim()) {
      alert("Please enter news text first.");
      return;
    }

    if (mode === "url" && !url.trim()) {
      alert("Please enter a news URL first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response =
        mode === "text"
          ? await API.post("/check-news", { news_text: news })
          : await API.post("/check-url", { url });

      setResult({
        verdict:
          response.data.result === "Suspicious"
            ? "Potentially Fake"
            : "No Warning Detected",
        score: response.data.credibility_score,
        reasons: response.data.triggered_rules,
        extractedText: response.data.extracted_text
      });

    } catch (err) {
      setError(
        err.response?.data?.error ||
        "Unable to connect to the backend."
      );
    } finally {
      setLoading(false);
    }
  };

  // AI news checking
  const handleAICheck = async () => {
    if (!news.trim()) {
      alert("Please enter news text first.");
      return;
    }

    setAiLoading(true);
    setAiResult(null);
    setError("");

    try {
      const data = await aiCheckNews(news);
      setAiResult(data);
    } catch (err) {
      setError(
        err.response?.data?.error ||
        "AI analysis failed."
      );
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h1>Check News</h1>
      <p>Enter a news article or URL to analyse its credibility.</p>

      <div className="checker-card">

        <label>Checking Method</label>

        <select
          value={mode}
          onChange={(e) => {
            setMode(e.target.value);
            setResult(null);
            setAiResult(null);
            setError("");
          }}
        >
          <option value="text">News Text</option>
          <option value="url">News URL</option>
        </select>

        <label>Select Language</label>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option>English</option>
          <option>Urdu</option>
        </select>

        {mode === "text" ? (
          <>
            <label>Enter News Content</label>

            <textarea
              rows="9"
              placeholder="Paste your news article here..."
              value={news}
              onChange={(e) => setNews(e.target.value)}
            />
          </>
        ) : (
          <>
            <label>Enter News Article URL</label>

            <input
              type="url"
              placeholder="https://example.com/news"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </>
        )}

        <button
          className="primary-btn"
          onClick={checkNews}
          disabled={loading}
        >
          {mode === "url" ? (
            <LinkIcon size={18} />
          ) : (
            <Search size={18} />
          )}

          {loading ? "Analysing..." : "Analyse News"}
        </button>

        {mode === "text" && (
          <button
            onClick={handleAICheck}
            disabled={aiLoading}
            className="check-button"
          >
            {aiLoading ? "Analysing with AI..." : "AI Check"}
          </button>
        )}

      </div>

      {error && (
        <div className="result-card">
          <p style={{ color: "red" }}>{error}</p>
        </div>
      )}

      {/* Rule-based result */}
      {result && (
        <div className="result-card">

          {result.score < 50 ? (
            <AlertTriangle size={35} color="red" />
          ) : (
            <ShieldCheck size={35} color="green" />
          )}

          <h2>{result.verdict}</h2>

          <h3>Credibility Score: {result.score}%</h3>

          <p>Language selected: {language}</p>

          {result.extractedText && (
            <>
              <h4>Extracted Article Text</h4>
              <p>{result.extractedText}</p>
            </>
          )}

          <h4>Triggered Rules</h4>

          {result.reasons.map((reason, index) => (
            <p key={index}>• {reason}</p>
          ))}

          <small>
            Basic rule-based demonstration, not a verified fact-check.
          </small>
        </div>
      )}

      {/* Professional AI result */}
      {aiResult && (
        <div
          className={`result-card ${
            aiResult.label === "FAKE" ? "ai-fake" : "ai-real"
          }`}
        >
          <h2>AI Analysis Result</h2>

          <h3>
            {aiResult.label === "FAKE" ? "⚠️" : "🛡️"}{" "}
            {aiResult.result}
          </h3>

          <p>
            <strong>Label:</strong> {aiResult.label}
          </p>

          <p>
            <strong>Confidence:</strong> {aiResult.confidence}%
          </p>

          <div className="confidence-bar">
            <div
              className="confidence-fill"
              style={{
                width: `${Math.max(0, Math.min(100, Number(aiResult.confidence) || 0))}%`
              }}
            />
          </div>

          <p>{aiResult.message}</p>

          <small>
            AI predictions are based on learned text patterns and are
            not independent fact verification.
          </small>
        </div>
      )}

    </div>
  );
}

export default NewsChecker;
