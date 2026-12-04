import { FaEye, FaFileAlt } from "react-icons/fa";

function TextPreview({ text }) {
  const hasContent = Boolean(text);

  return (
    <section className="preview-section">
      <div className="section-title">
        <div>
          <h4>
            <FaEye aria-hidden="true" /> Live Preview
          </h4>
          <p>See how your text looks after transformations</p>
        </div>

        <span className="preview-status">Live</span>
      </div>

      <div
        className={`preview-box ${
          hasContent ? "has-content" : "empty-preview"
        }`}
      >
        {hasContent ? (
          <div className="preview-content" aria-live="polite">
            {text}
          </div>
        ) : (
          <div className="preview-placeholder">
            <FaFileAlt aria-hidden="true" />

            <p>Your text preview will appear here...</p>

            <span>Start typing in the editor to see your content.</span>
          </div>
        )}
      </div>
    </section>
  );
}

export default TextPreview;
