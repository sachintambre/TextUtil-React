import React from "react";
import { FaHistory, FaClock, FaUndo } from "react-icons/fa";

import "./TextHistory.css";

export default function TextHistory({ history = [], onRestore, mode }) {
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <section
      className={`text-history-section ${mode === "dark" ? "dark-theme" : "light-theme"}`}
    >
      <div className="text-history-header">
        <h4>
          <FaHistory />
          Text History
        </h4>

        <span>{history.length} versions</span>
      </div>

      {history.length === 0 ? (
        <div className="history-empty">
          <FaHistory />
          <p>No editing history available yet.</p>
        </div>
      ) : (
        <div className="text-history-list">
          {[...history]
            .slice(-10)
            .reverse()
            .map((item, index) => (
              <div
                className="text-history-item"
                key={`${item.timestamp}-${index}`}
              >
                <div className="history-item-content">
                  <div className="history-item-title">
                    Version {history.length - index}
                  </div>

                  <p>
                    {item.text ? item.text.slice(0, 100) : "Empty text"}
                    {item.text?.length > 100 ? "..." : ""}
                  </p>

                  <small>
                    <FaClock />
                    {formatTime(item.timestamp)}
                  </small>
                </div>

                <button
                  type="button"
                  className="history-restore-btn"
                  onClick={() => onRestore(item.text)}
                  aria-label={`Restore version ${history.length - index}`}
                >
                  <FaUndo />
                  Restore
                </button>
              </div>
            ))}
        </div>
      )}
    </section>
  );
}
