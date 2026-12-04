import {
  capitalizeFirstLetter,
  convertToLowercase,
  convertToUppercase,
  getTextStatistics,
  removeDuplicateLines,
  removeExtraSpaces,
  reverseText,
  separateText,
} from "./textHelpers";

describe("text transformations", () => {
  test("converts text case", () => {
    expect(convertToUppercase("Hello")).toBe("HELLO");
    expect(convertToLowercase("HeLLo")).toBe("hello");
  });

  test("capitalizes the first Unicode letter", () => {
    expect(capitalizeFirstLetter("  hello world")).toBe("  Hello world");
    expect(capitalizeFirstLetter("123 hello")).toBe("123 Hello");
  });

  test("removes repeated horizontal spaces without joining lines", () => {
    expect(removeExtraSpaces("  hello   world  \nnext   line ")).toBe("hello world\nnext line");
  });

  test("reverses Unicode code points", () => {
    expect(reverseText("A😀B")).toBe("B😀A");
  });

  test("removes duplicate and blank lines while preserving first occurrence", () => {
    expect(removeDuplicateLines("one\ntwo\none\n  ")).toBe("one\ntwo");
  });

  test("separates words and handles empty input", () => {
    expect(separateText(" one  two\nthree ")).toBe("one\ntwo\nthree");
    expect(separateText("   ")).toBe("");
  });
});

describe("getTextStatistics", () => {
  test("returns consistent statistics for populated text", () => {
    expect(getTextStatistics("Hello world.\n\nReact is great!")).toEqual({
      words: 5,
      characters: 29,
      charactersWithoutSpaces: 24,
      sentences: 2,
      paragraphs: 2,
      readingTime: 1,
    });
  });

  test("returns zero counts for whitespace-only input", () => {
    expect(getTextStatistics("  \n ")).toEqual({
      words: 0,
      characters: 4,
      charactersWithoutSpaces: 0,
      sentences: 0,
      paragraphs: 0,
      readingTime: 0,
    });
  });
});
