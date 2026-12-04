import { useCallback, useMemo, useState } from "react";

import {
  FaArrowUp,
  FaArrowDown,
  FaHeading,
  FaCompress,
  FaCopy,
  FaUndo,
  FaRedo,
  FaExchangeAlt,
  FaTextHeight,
} from "react-icons/fa";

import "./TextForm.css";

import useTextHistory from "../Hooks/useTextHistory";

import {
  convertToUppercase,
  convertToLowercase,
  capitalizeFirstLetter,
  removeExtraSpaces,
  reverseText,
  removeDuplicateLines,
  separateText,
} from "../Utils/textHelpers";

import TextStats from "./TextStats";
import FindReplace from "./FindReplace";
import TextActions from "./TextActions";
import TextPreview from "./TextPreview";
import Footer from "./Footer";

const MAX_CHARACTERS = 100000;

export default function TextForm({ mode, heading, showAlert }) {
  const [showFindReplace, setShowFindReplace] = useState(false);

  const { text, updateText, undo, redo, canUndo, canRedo } = useTextHistory("");

  const dark = mode === "dark";

  // Stable notification function
  const notify = useCallback(
    (message, type = "success") => {
      showAlert?.(message, type);
    },
    [showAlert],
  );

  // Calculate word count only when text changes
  const wordCount = useMemo(() => {
    const trimmedText = text.trim();

    return trimmedText ? trimmedText.split(/\s+/u).length : 0;
  }, [text]);

  // Common transformation handler
  const applyTransformation = useCallback(
    (callback, successMessage) => {
      if (!text.trim()) {
        notify("Please enter some text!", "warning");
        return;
      }

      const result = callback(text);

      if (typeof result !== "string") {
        notify("Something went wrong while transforming text.", "error");
        return;
      }

      if (result !== text) {
        updateText(result);
        notify(successMessage, "success");
      } else {
        notify("No changes were needed!", "info");
      }
    },
    [text, notify, updateText],
  );

  // Text transformations
  const handleUppercase = useCallback(() => {
    applyTransformation(convertToUppercase, "Text converted to uppercase!");
  }, [applyTransformation]);

  const handleLowercase = useCallback(() => {
    applyTransformation(convertToLowercase, "Text converted to lowercase!");
  }, [applyTransformation]);

  const handleCapitalizeFirstLetter = useCallback(() => {
    applyTransformation(capitalizeFirstLetter, "First letter capitalized!");
  }, [applyTransformation]);

  const handleRemoveSpaces = useCallback(() => {
    applyTransformation(removeExtraSpaces, "Extra spaces removed!");
  }, [applyTransformation]);

  const handleRemoveDuplicates = useCallback(() => {
    applyTransformation(
      removeDuplicateLines,
      "Duplicate and empty lines removed!",
    );
  }, [applyTransformation]);

  const handleReverse = useCallback(() => {
    applyTransformation(reverseText, "Text reversed successfully!");
  }, [applyTransformation]);

  const handleSeparate = useCallback(() => {
    applyTransformation(separateText, "Text successfully separated!");
  }, [applyTransformation]);

  // Undo and redo
  const handleUndo = useCallback(() => {
    if (!canUndo) return;

    undo();
    notify("Last change undone!", "info");
  }, [canUndo, undo, notify]);

  const handleRedo = useCallback(() => {
    if (!canRedo) return;

    redo();
    notify("Change restored!", "info");
  }, [canRedo, redo, notify]);

  // Toggle Find and Replace
  const toggleFindReplace = useCallback(() => {
    setShowFindReplace((previous) => !previous);
  }, []);

  return (
    <div className={`textutils-app ${dark ? "dark-theme" : "light-theme"}`}>
      <div className="textutils-header">
        <div>
          <h2>{heading || "Your Smart Text Workspace"}</h2>
          <p>Transform, analyze and manage your text easily.</p>
        </div>
        <span className="editor-status">
          <span className="status-dot" aria-hidden="true"></span>
          Ready to edit
        </span>
      </div>
      {/* Text Editor */}
      <section className="editor-card">
        <div className="section-heading">
          <div>
            <h4>Text Editor</h4>
            <p>Enter or paste your content below</p>
          </div>
          <div className="history-buttons">
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={handleUndo}
              disabled={!canUndo}
              type="button"
              aria-label="Undo"
            >
              <FaUndo aria-hidden="true" /> Undo
            </button>
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={handleRedo}
              disabled={!canRedo}
              type="button"
              aria-label="Redo"
            >
              <FaRedo aria-hidden="true" /> Redo
            </button>
          </div>
        </div>
        <textarea
          className="form-control textutils-textarea"
          placeholder="Start typing or paste your text here..."
          rows={10}
          value={text}
          maxLength={MAX_CHARACTERS}
          onChange={(event) => updateText(event.target.value)}
          aria-label="Text editor"
        />
        <div className="editor-footer" aria-live="polite">
          <span>
            {text.length.toLocaleString()} / {MAX_CHARACTERS.toLocaleString()}{" "}
            characters
          </span>
          <span>{wordCount.toLocaleString()} words</span>
        </div>
      </section>
      {/* Text Statistics */}
      <TextStats text={text} />
      {/* Transformations */}
      <section className="tools-section">
        <div className="section-title">
          <div>
            <h4>Text Transformations</h4>
            <p>Choose a tool to transform your content</p>
          </div>
        </div>
        <div className="textform-buttons">
          <button
            className="btn action-uppercase"
            onClick={handleUppercase}
            type="button"
          >
            <FaArrowUp aria-hidden="true" /> UPPERCASE
          </button>
          <button
            className="btn action-lowercase"
            onClick={handleLowercase}
            type="button"
          >
            <FaArrowDown aria-hidden="true" /> lowercase
          </button>
          <button
            className="btn action-capitalize"
            onClick={handleCapitalizeFirstLetter}
            type="button"
          >
            <FaHeading aria-hidden="true" /> Capitalize First Letter
          </button>
          <button
            className="btn action-spaces"
            onClick={handleRemoveSpaces}
            type="button"
          >
            <FaCompress aria-hidden="true" /> Remove Extra Spaces
          </button>
          <button
            className="btn action-duplicates"
            onClick={handleRemoveDuplicates}
            type="button"
          >
            <FaCopy aria-hidden="true" /> Remove Duplicate Lines
          </button>
          <button
            className="btn action-reverse"
            onClick={handleReverse}
            type="button"
          >
            <FaExchangeAlt aria-hidden="true" /> Reverse Text
          </button>
          <button
            className="btn action-separate"
            onClick={handleSeparate}
            type="button"
          >
            <FaTextHeight aria-hidden="true" /> Separate Text
          </button>
        </div>
      </section>
      {/* Find and Replace */}
      <section className="tools-section find-replace-section">
        <div className="section-title">
          <div>
            <h4>Find & Replace</h4>
            <p>Find specific words and replace them easily</p>
          </div>
          <button
            className="btn find-toggle-button"
            onClick={toggleFindReplace}
            type="button"
            aria-expanded={showFindReplace}
          >
            {showFindReplace ? "Close Search" : "Open Find & Replace"}
          </button>
        </div>
        {showFindReplace && (
          <FindReplace text={text} updateText={updateText} showAlert={notify} />
        )}
      </section>
      {/* Additional Actions */}
      <TextActions text={text} updateText={updateText} showAlert={notify} />
      {/* Preview */}
      <TextPreview text={text} />
      <Footer />
    </div>
  );
}
