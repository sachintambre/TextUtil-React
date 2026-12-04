import { useCallback } from "react";
import { FaCopy, FaDownload, FaTrash } from "react-icons/fa";

function TextActions({ text, updateText, showAlert }) {
  const notify = useCallback(
    (message, type = "success") => {
      showAlert?.(message, type);
    },
    [showAlert],
  );

  const handleCopy = useCallback(async () => {
    if (!text.trim()) {
      notify("Nothing to copy!", "warning");
      return;
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");

        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";

        document.body.appendChild(textarea);
        textarea.select();

        const copied = document.execCommand("copy");
        textarea.remove();

        if (!copied) {
          throw new Error("Copy failed");
        }
      }

      notify("Text copied successfully!", "success");
    } catch {
      notify("Unable to copy text!", "danger");
    }
  }, [text, notify]);

  const handleDownload = useCallback(() => {
    if (!text.trim()) {
      notify("Nothing to download!", "warning");
      return;
    }

    const blob = new Blob([text], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "TextUtils.txt";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);

    notify("Text downloaded successfully!", "success");
  }, [text, notify]);

  const handleClear = useCallback(() => {
    if (!text) {
      notify("Text is already empty!", "warning");
      return;
    }

    updateText("", { immediate: true });
    notify("Text cleared successfully!", "success");
  }, [text, updateText, notify]);

  return (
    <section className="tools-section">
      <div className="section-title">
        <div>
          <h4>Text Actions</h4>
          <p>Copy, download or clear your content</p>
        </div>
      </div>

      <div className="textform-buttons">
        <button className="btn action-copy" onClick={handleCopy} type="button">
          <FaCopy aria-hidden="true" /> Copy Text
        </button>

        <button
          className="btn action-download"
          onClick={handleDownload}
          type="button"
        >
          <FaDownload aria-hidden="true" /> Download TXT
        </button>

        <button
          className="btn action-clear"
          onClick={handleClear}
          type="button"
        >
          <FaTrash aria-hidden="true" /> Clear Text
        </button>
      </div>
    </section>
  );
}

export default TextActions;
