import { act, renderHook } from "@testing-library/react";
import { useLayoutEffect } from "react";
import { expect, it, vi } from "vitest";
import { useAutoAdvanceFlow } from "@/components/quiz/immersive/useAutoAdvanceFlow";

it("uses the restored position when Previous runs immediately after the new question mounts", () => {
  const onMove = vi.fn();
  const { rerender, unmount } = renderHook((index: number) => {
    const { goPrevious } = useAutoAdvanceFlow({ currentIndex: index, total: 60, onMove, onLast: vi.fn() });
    useLayoutEffect(() => {
      if (index === 2) goPrevious();
    }, [goPrevious, index]);
  }, { initialProps: 0 });
  act(() => rerender(2));
  expect(onMove).toHaveBeenCalledWith(1);
  unmount();
});
