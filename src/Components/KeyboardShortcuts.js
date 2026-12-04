import "./KeyboardShortcuts.css";
import React, { useState } from "react";
import { FaKeyboard, FaTimes } from "react-icons/fa";

export default function KeyboardShortcuts({ mode }) {
  const [isOpen, setIsOpen] = useState(false);

  const shortcuts = [
    { action: "Undo", keys: ["Ctrl", "Z"] },
    { action: "Redo", keys: ["Ctrl", "Y"] },
    { action: "Copy text", keys: ["Ctrl", "C"] },
    { action: "Select all", keys: ["Ctrl", "A"] },
    { action: "Cut selected text", keys: ["Ctrl", "X"] },
    { action: "Paste text", keys: ["Ctrl", "V"] },
    { action: "Find text", keys: ["Ctrl", "F"] },
    { action: "Save text", keys: ["Ctrl", "S"] },
  ];

  return (
    <div
      className={`keyboard-shortcuts ${mode === "dark" ? "dark-theme" : "light-theme"}`}
    >
      <button
        className="shortcuts-toggle"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <FaKeyboard />
        Keyboard Shortcuts
      </button>
      {isOpen && (
        <div className="shortcuts-panel">
          <div className="shortcuts-header">
            <h5>Keyboard Shortcuts</h5>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close shortcuts"
            >
              <FaTimes />
            </button>
          </div>
          <div className="shortcuts-list">
            {shortcuts.map((shortcut) => (
              <div className="shortcut-row" key={shortcut.action}>
                <span>{shortcut.action}</span>
                <div className="shortcut-keys">
                  {shortcut.keys.map((key) => (
                    <kbd key={key}>{key}</kbd>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="shortcuts-note">On Mac, use Command instead of Ctrl.</p>
        </div>
      )}
    </div>
  );
}
