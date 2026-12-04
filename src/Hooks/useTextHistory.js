import { useState, useCallback, useRef, useEffect } from "react";

const MAX_HISTORY = 50;
const HISTORY_DELAY = 500;

export default function useTextHistory(initialText = "") {
  const [text, setText] = useState(initialText);
  const [historyIndex, setHistoryIndex] = useState(0);

  const historyRef = useRef([initialText]);
  const indexRef = useRef(0);
  const pendingTextRef = useRef(null);
  const timerRef = useRef(null);

  const saveSnapshot = useCallback((newText) => {
    const currentHistory = historyRef.current;
    const currentIndex = indexRef.current;

    if (newText === currentHistory[currentIndex]) {
      return;
    }

    let updatedHistory = [
      ...currentHistory.slice(0, currentIndex + 1),
      newText,
    ];

    if (updatedHistory.length > MAX_HISTORY) {
      updatedHistory = updatedHistory.slice(-MAX_HISTORY);
    }

    const newIndex = updatedHistory.length - 1;

    historyRef.current = updatedHistory;
    indexRef.current = newIndex;

    setHistoryIndex(newIndex);
  }, []);

  const cancelPending = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    pendingTextRef.current = null;
  }, []);

  const flushPending = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    const pendingText = pendingTextRef.current;
    pendingTextRef.current = null;

    if (pendingText !== null) {
      saveSnapshot(pendingText);
    }
  }, [saveSnapshot]);

  const updateText = useCallback(
    (newText, options = {}) => {
      if (typeof newText !== "string") {
        return;
      }

      setText(newText);

      if (options.immediate) {
        cancelPending();
        saveSnapshot(newText);
        return;
      }

      pendingTextRef.current = newText;

      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }

      timerRef.current = setTimeout(() => {
        const pendingText = pendingTextRef.current;

        pendingTextRef.current = null;
        timerRef.current = null;

        if (pendingText !== null) {
          saveSnapshot(pendingText);
        }
      }, HISTORY_DELAY);
    },
    [cancelPending, saveSnapshot],
  );

  const undo = useCallback(() => {
    flushPending();

    if (indexRef.current <= 0) {
      return;
    }

    const newIndex = indexRef.current - 1;

    indexRef.current = newIndex;

    setHistoryIndex(newIndex);
    setText(historyRef.current[newIndex]);
  }, [flushPending]);

  const redo = useCallback(() => {
    flushPending();

    if (indexRef.current >= historyRef.current.length - 1) {
      return;
    }

    const newIndex = indexRef.current + 1;

    indexRef.current = newIndex;

    setHistoryIndex(newIndex);
    setText(historyRef.current[newIndex]);
  }, [flushPending]);

  const resetHistory = useCallback(
    (newText = "") => {
      if (typeof newText !== "string") {
        return;
      }

      cancelPending();

      historyRef.current = [newText];
      indexRef.current = 0;

      setText(newText);
      setHistoryIndex(0);
    },
    [cancelPending],
  );

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const hasPendingChange =
    pendingTextRef.current !== null &&
    pendingTextRef.current !== historyRef.current[indexRef.current];

  return {
    text,
    updateText,
    undo,
    redo,
    resetHistory,
    canUndo: historyIndex > 0 || hasPendingChange,
    canRedo: historyIndex < historyRef.current.length - 1 && !hasPendingChange,
    historyIndex,
    historyLength: historyRef.current.length,
  };
}
