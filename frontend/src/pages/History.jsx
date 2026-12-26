
import { useEffect, useState } from "react";
import { History as HistoryIcon, Search } from "lucide-react";
import API from "../services/api";

function History() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await API.get("/history");
        setRecords(response.data);
      } catch (err) {
        setError("Unable to load news history.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  return (
    <div className="page-container">

      <div className="page-heading">
        <div>
          <h1>News History</h1>
          <p>View your previously analysed news articles.</p>
        </div>
      </div>

      <div className="checker-card">

        <div className="history-header">
          <HistoryIcon size={25} />
          <h2>Previous Checks</h2>
        </div>

        {loading && <p>Loading history...</p>}

        {error && <p style={{ color: "red" }}>{error}</p>}

        {!loading && !error && records.length === 0 && (
          <div className="empty-state">
            <Search size={35} />
            <h3>No History Available</h3>
            <p>
              Your news verification records will appear here
              after you analyse news.
            </p>
          </div>
        )}

        {!loading && records.map((record) => (
          <div className="history-item" key={record.id}>

            <h3>
              {record.result === "Suspicious"
                ? "Potentially Fake"
                : "No Warning Detected"}
            </h3>

            <p>{record.news_text}</p>

            <h4>
              Credibility Score: {record.credibility_score}%
            </h4>

            <small>Record ID: {record.id}</small>

          </div>
        ))}

      </div>

    </div>
  );
}

export default History;
