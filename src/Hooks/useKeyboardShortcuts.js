import { useEffect } from "react";

export default function useKeyboardShortcuts({ undo, redo, copy, clear }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      const isMac = navigator.platform.toUpperCase().includes("MAC");
      const modifier = isMac ? event.metaKey : event.ctrlKey;

      if (!modifier) return;

      const target = event.target;

      const isTyping =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if (isTyping) {
        return;
      }

      if (event.key.toLowerCase() === "z") {
        event.preventDefault();

        if (event.shiftKey) {
          redo();
        } else {
          undo();
        }

        return;
      }

      if (event.key.toLowerCase() === "y") {
        event.preventDefault();
        redo();
        return;
      }

      if (event.key === "Enter") {
        event.preventDefault();
        copy();
        return;
      }

      if (event.key === "Backspace" && event.shiftKey) {
        event.preventDefault();
        clear();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [undo, redo, copy, clear]);
}


import { useEffect } from "react";

export default function useKeyboardShortcuts({
  undo,
  redo,
  download,
  openFind,
  closeFind,
}) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      const isMac = navigator.platform.toUpperCase().includes("MAC");
      const modifier = isMac ? event.metaKey : event.ctrlKey;

      if (!modifier) {
        if (event.key === "Escape") {
          closeFind?.();
        }
        return;
      }

      const key = event.key.toLowerCase();

      if (key === "z" && !event.shiftKey) {
        event.preventDefault();
        undo?.();
      }

      if (key === "y" || (key === "z" && event.shiftKey)) {
        event.preventDefault();
        redo?.();
      }

      if (key === "s") {
        event.preventDefault();
        download?.();
      }

      if (key === "f") {
        event.preventDefault();
        openFind?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [undo, redo, download, openFind, closeFind]);
}
