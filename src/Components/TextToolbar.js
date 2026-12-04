import React from "react";
import {
  FaArrowUp,
  FaArrowDown,
  FaFont,
  FaAlignLeft,
  FaExchangeAlt,
  FaCopy,
  FaTrashAlt,
} from "react-icons/fa";

import "./TextToolbar.css";

export default function TextToolbar({ text, updateText, showAlert }) {
  const notify = (message, type = "success") => {
    showAlert?.(message, type);
  };

  const transform = (callback, message) => {
    if (!text.trim()) {
      notify("Please enter some text!", "warning");
      return;
    }

    updateText(callback(text));
    notify(message);
  };

  const uppercase = () =>
    transform((value) => value.toUpperCase(), "Uppercase applied!");

  const lowercase = () =>
    transform((value) => value.toLowerCase(), "Lowercase applied!");

  const capitalizeFirst = () =>
    transform(
      (value) => value.replace(/\p{L}/u, (letter) => letter.toUpperCase()),
      "First letter capitalized!",
    );

  const reverse = () =>
    transform(
      (value) => Array.from(value).reverse().join(""),
      "Text reversed!",
    );

  const removeSpaces = () =>
    transform(
      (value) =>
        value
          .replace(/[ \t]+/g, " ")
          .replace(/\n{3,}/g, "\n\n")
          .trim(),
      "Extra spaces removed!",
    );

  const removeDuplicates = () =>
    transform((value) => {
      const seen = new Set();

      return value
        .split("\n")
        .filter((line) => {
          const key = line.trim();

          if (!key || seen.has(key)) return false;

          seen.add(key);
          return true;
        })
        .join("\n");
    }, "Duplicate lines removed!");

  const copyText = async () => {
    if (!text.trim()) {
      notify("Nothing to copy!", "warning");
      return;
    }

    try {
      await navigator.clipboard.writeText(text);
      notify("Text copied successfully!");
    } catch {
      notify("Unable to copy text!", "danger");
    }
  };

  return (
    <section className="text-toolbar-section">
      <h4>Quick Text Tools</h4>

      <div className="text-toolbar-grid">
        <button type="button" onClick={uppercase}>
          <FaArrowUp />
          UPPERCASE
        </button>

        <button type="button" onClick={lowercase}>
          <FaArrowDown />
          lowercase
        </button>

        <button type="button" onClick={capitalizeFirst}>
          <FaFont />
          Capitalize First Letter
        </button>

        <button type="button" onClick={reverse}>
          <FaExchangeAlt />
          Reverse Text
        </button>

        <button type="button" onClick={removeSpaces}>
          <FaAlignLeft />
          Remove Extra Spaces
        </button>

        <button type="button" onClick={removeDuplicates}>
          <FaTrashAlt />
          Remove Duplicate Lines
        </button>

        <button type="button" onClick={copyText}>
          <FaCopy />
          Copy Text
        </button>
      </div>
    </section>
  );
}
