import { act, renderHook } from "@testing-library/react";
import useTextHistory from "./useTextHistory";

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.runOnlyPendingTimers();
  jest.useRealTimers();
});

test("groups rapid edits into a single undo step", () => {
  const { result } = renderHook(() => useTextHistory(""));

  act(() => {
    result.current.updateText("H");
    result.current.updateText("He");
    result.current.updateText("Hello");
    jest.advanceTimersByTime(500);
  });

  expect(result.current.text).toBe("Hello");
  expect(result.current.canUndo).toBe(true);

  act(() => result.current.undo());
  expect(result.current.text).toBe("");
  expect(result.current.canRedo).toBe(true);
});

test("supports immediate changes and redo", () => {
  const { result } = renderHook(() => useTextHistory("before"));

  act(() => result.current.updateText("after", { immediate: true }));
  act(() => result.current.undo());
  expect(result.current.text).toBe("before");

  act(() => result.current.redo());
  expect(result.current.text).toBe("after");
});

test("reset clears previous undo history", () => {
  const { result } = renderHook(() => useTextHistory("start"));

  act(() => result.current.updateText("changed", { immediate: true }));
  act(() => result.current.resetHistory("fresh"));

  expect(result.current.text).toBe("fresh");
  expect(result.current.canUndo).toBe(false);
  expect(result.current.canRedo).toBe(false);
});
