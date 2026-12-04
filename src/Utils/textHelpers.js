export const convertToUppercase = (text) => text.toUpperCase();

export const convertToLowercase = (text) => text.toLowerCase();

export const capitalizeFirstLetter = (text) =>
  text.replace(/\p{L}/u, (letter) => letter.toUpperCase());

export const removeExtraSpaces = (text) =>
  text.replace(/[^\S\r\n]+/g, " ").replace(/^[ \t]+|[ \t]+$/gm, "");

export const reverseText = (text) => Array.from(text).reverse().join("");

export const removeDuplicateLines = (text) => {
  const seen = new Set();

  return text
    .split(/\r?\n/)
    .filter((line) => {
      const normalized = line.trim();

      if (!normalized || seen.has(normalized)) {
        return false;
      }

      seen.add(normalized);
      return true;
    })
    .join("\n");
};

export const separateText = (text) => text.trim().replace(/\s+/g, "\n");

export const getTextStatistics = (text = "") => {
  const words = text.trim() ? text.trim().split(/\s+/u).length : 0;

  const sentences = text.trim()
    ? (text.match(/[.!?]+(?=\s|$)/g) || []).length
    : 0;

  const paragraphs = text.trim()
    ? text
        .trim()
        .split(/\n\s*\n/u)
        .filter(Boolean).length
    : 0;
  return {
    words,
    characters: text.length,
    charactersWithoutSpaces: text.replace(/\s/g, "").length,
    sentences,
    paragraphs,
    readingTime: words === 0 ? 0 : Math.ceil(words / 200),
  };
};
