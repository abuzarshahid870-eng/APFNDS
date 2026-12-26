
import { useState } from "react";
import { Settings, Plus, Trash2 } from "lucide-react";

function Admin() {
  const [keywords, setKeywords] = useState([
    "shocking",
    "miracle",
    "secret"
  ]);

  const [newKeyword, setNewKeyword] = useState("");

  const addKeyword = () => {
    if (!newKeyword.trim()) return;

    setKeywords([...keywords, newKeyword.trim()]);
    setNewKeyword("");
  };

  const removeKeyword = (keyword) => {
    setKeywords(keywords.filter((item) => item !== keyword));
  };

  return (
    <div className="page-container">

      <h1>Admin Panel</h1>
      <p>Manage suspicious keywords used by the detection engine.</p>

      <div className="checker-card">

        <div className="history-header">
          <Settings size={25} />
          <h2>Keyword Management</h2>
        </div>

        <div className="keyword-input">
          <input
            type="text"
            placeholder="Enter new suspicious keyword"
            value={newKeyword}
            onChange={(e) => setNewKeyword(e.target.value)}
          />

          <button className="primary-btn" onClick={addKeyword}>
            <Plus size={18} />
            Add
          </button>
        </div>

        <div className="keyword-list">

          {keywords.map((keyword) => (
            <div className="keyword-item" key={keyword}>
              <span>{keyword}</span>

              <button
                className="delete-btn"
                onClick={() => removeKeyword(keyword)}
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default Admin;
