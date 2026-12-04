import { useState, useMemo, useCallback, useEffect } from "react";

import {
  FaSearch,
  FaExchangeAlt,
  FaArrowUp,
  FaArrowDown,
  FaTimes,
} from "react-icons/fa";

function FindReplace({ text, updateText, showAlert }) {
  const [searchText, setSearchText] = useState("");
  const [replaceText, setReplaceText] = useState("");
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [currentMatch, setCurrentMatch] = useState(0);

  const matches = useMemo(() => {
    if (!searchText) return [];

    const source = caseSensitive ? text : text.toLowerCase();
    const query = caseSensitive ? searchText : searchText.toLowerCase();

    const results = [];
    let position = 0;

    while ((position = source.indexOf(query, position)) !== -1) {
      results.push(position);
      position += query.length;
    }

    return results;
  }, [text, searchText, caseSensitive]);

  useEffect(() => {
    setCurrentMatch((previous) =>
      matches.length ? Math.min(previous, matches.length - 1) : 0,
    );
  }, [matches.length]);

  const notify = useCallback(
    (message, type = "success") => {
      showAlert?.(message, type);
    },
    [showAlert],
  );

  const findNext = useCallback(() => {
    if (!matches.length) return;

    setCurrentMatch((previous) => (previous + 1) % matches.length);
  }, [matches.length]);

  const findPrevious = useCallback(() => {
    if (!matches.length) return;

    setCurrentMatch(
      (previous) => (previous - 1 + matches.length) % matches.length,
    );
  }, [matches.length]);

  const handleReplaceCurrent = useCallback(() => {
    if (!searchText) {
      notify("Enter text to find!", "warning");
      return;
    }

    if (!matches.length) {
      notify("Search text not found!", "warning");
      return;
    }

    const position = matches[currentMatch] ?? matches[0];

    const result =
      text.slice(0, position) +
      replaceText +
      text.slice(position + searchText.length);

    if (result === text) {
      notify("No changes were needed!", "info");
      return;
    }

    updateText(result, { immediate: true });
    setCurrentMatch(0);

    notify("Current match replaced successfully!", "success");
  }, [
    searchText,
    matches,
    currentMatch,
    text,
    replaceText,
    updateText,
    notify,
  ]);

  const handleReplaceAll = useCallback(() => {
    if (!searchText) {
      notify("Enter text to find!", "warning");
      return;
    }

    if (!matches.length) {
      notify("Search text not found!", "warning");
      return;
    }

    const query = caseSensitive ? searchText : searchText.toLowerCase();

    let result = "";
    let lastPosition = 0;

    matches.forEach((position) => {
      result += text.slice(lastPosition, position) + replaceText;
      lastPosition = position + query.length;
    });

    result += text.slice(lastPosition);

    if (result === text) {
      notify("No changes were needed!", "info");
      return;
    }

    updateText(result, { immediate: true });
    setCurrentMatch(0);

    notify(`${matches.length} matches replaced!`, "success");
  }, [
    searchText,
    matches,
    text,
    replaceText,
    caseSensitive,
    updateText,
    notify,
  ]);

  const clearSearch = useCallback(() => {
    setSearchText("");
    setReplaceText("");
    setCurrentMatch(0);
  }, []);

  return (
    <div className="find-replace-box">
      <div className="find-replace-heading">
        <div>
          <h5>Find & Replace</h5>
          <p>Search and replace text easily</p>
        </div>

        <button
          type="button"
          className="find-clear-button"
          onClick={clearSearch}
          aria-label="Clear search"
        >
          <FaTimes aria-hidden="true" />
        </button>
      </div>

      <div className="find-input-group">
        <FaSearch aria-hidden="true" />

        <input
          type="text"
          className="form-control"
          placeholder="Find text..."
          value={searchText}
          onChange={(event) => {
            setSearchText(event.target.value);
            setCurrentMatch(0);
          }}
          aria-label="Find text"
        />
      </div>

      <input
        type="text"
        className="form-control"
        placeholder="Replace with..."
        value={replaceText}
        onChange={(event) => setReplaceText(event.target.value)}
        aria-label="Replace with"
      />

      <div className="find-options">
        <label className="case-option">
          <input
            type="checkbox"
            checked={caseSensitive}
            onChange={(event) => {
              setCaseSensitive(event.target.checked);
              setCurrentMatch(0);
            }}
          />
          Case sensitive
        </label>

        <span className="match-count" aria-live="polite">
          {searchText
            ? `${matches.length ? currentMatch + 1 : 0} of ${matches.length} matches`
            : "Enter text to search"}
        </span>
      </div>

      <div className="find-navigation">
        <button
          type="button"
          className="btn btn-outline-primary"
          onClick={findPrevious}
          disabled={!matches.length}
        >
          <FaArrowUp aria-hidden="true" /> Previous
        </button>

        <button
          type="button"
          className="btn btn-outline-primary"
          onClick={findNext}
          disabled={!matches.length}
        >
          <FaArrowDown aria-hidden="true" /> Next
        </button>

        <button
          type="button"
          className="btn btn-primary"
          onClick={handleReplaceCurrent}
          disabled={!matches.length}
        >
          Replace
        </button>

        <button
          type="button"
          className="btn btn-success"
          onClick={handleReplaceAll}
          disabled={!matches.length}
        >
          <FaExchangeAlt aria-hidden="true" /> Replace All
        </button>
      </div>
    </div>
  );
}

export default FindReplace;
