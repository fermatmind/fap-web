import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

type TransitionDirection = "forward" | "backward" | "none";
export type LastSelectionContext = {
  questionId: string;
  code: string;
};

export function useAutoAdvanceFlow({
  currentIndex,
  total,
  onMove,
  onLast,
  confirmDelayMs = 200,
  enterDurationMs = 280,
  lockDuringTransition = false,
}: {
  currentIndex: number;
  total: number;
  onMove: (index: number) => void;
  onLast: (selection?: LastSelectionContext) => Promise<void> | void;
  confirmDelayMs?: number;
  enterDurationMs?: number;
  lockDuringTransition?: boolean;
}) {
  const [transitionDirection, setTransitionDirection] = useState<TransitionDirection>("none");
  const [isTransitioning, setIsTransitioning] = useState(false);

  const indexRef = useRef(currentIndex);
  const totalRef = useRef(total);
  const onLastRef = useRef(onLast);
  const confirmTimerRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);
  const transitionLockRef = useRef(false);

  // A restored question can receive navigation before passive effects run.
  useLayoutEffect(() => {
    indexRef.current = currentIndex;
  }, [currentIndex]);

  useEffect(() => {
    totalRef.current = total;
  }, [total]);

  useEffect(() => {
    onLastRef.current = onLast;
  }, [onLast]);

  const clearConfirmTimer = () => {
    if (confirmTimerRef.current) {
      window.clearTimeout(confirmTimerRef.current);
      confirmTimerRef.current = null;
    }
  };

  const clearSettleTimer = () => {
    if (settleTimerRef.current) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
  };

  const settleToIdle = useCallback(() => {
    clearSettleTimer();
    settleTimerRef.current = window.setTimeout(() => {
      setTransitionDirection("none");
    }, enterDurationMs);
  }, [enterDurationMs]);

  const cancelPending = useCallback(() => {
    clearConfirmTimer();
    transitionLockRef.current = false;
    setIsTransitioning(false);
  }, []);

  const selectAndAdvance = useCallback(
    (onSelect: () => void, selection?: LastSelectionContext) => {
      if (lockDuringTransition && transitionLockRef.current) {
        return false;
      }

      transitionLockRef.current = lockDuringTransition;
      try {
        onSelect();
      } catch (error) {
        transitionLockRef.current = false;
        throw error;
      }

      clearConfirmTimer();
      setIsTransitioning(false);
      clearSettleTimer();
      setTransitionDirection("forward");
      setIsTransitioning(true);

      confirmTimerRef.current = window.setTimeout(() => {
        const idx = indexRef.current;
        const safeTotal = totalRef.current;
        transitionLockRef.current = false;
        setIsTransitioning(false);

        if (safeTotal <= 0) {
          setTransitionDirection("none");
          return;
        }

        if (idx >= safeTotal - 1) {
          void onLastRef.current(selection);
          setTransitionDirection("none");
          return;
        }

        onMove(Math.min(safeTotal - 1, idx + 1));
        settleToIdle();
      }, confirmDelayMs);

      return true;
    },
    [confirmDelayMs, lockDuringTransition, onMove, settleToIdle]
  );

  const goPrevious = useCallback(() => {
    cancelPending();
    clearSettleTimer();
    const idx = indexRef.current;
    if (idx <= 0) {
      setTransitionDirection("none");
      return;
    }

    setTransitionDirection("backward");
    onMove(idx - 1);
    settleToIdle();
  }, [cancelPending, onMove, settleToIdle]);

  const goNext = useCallback(() => {
    cancelPending();
    clearSettleTimer();
    const idx = indexRef.current;
    const safeTotal = totalRef.current;

    if (safeTotal <= 0 || idx >= safeTotal - 1) {
      setTransitionDirection("none");
      return;
    }

    setTransitionDirection("forward");
    onMove(Math.min(safeTotal - 1, idx + 1));
    settleToIdle();
  }, [cancelPending, onMove, settleToIdle]);

  useEffect(() => {
    return () => {
      clearConfirmTimer();
      clearSettleTimer();
      transitionLockRef.current = false;
    };
  }, []);

  return {
    transitionDirection,
    isTransitioning,
    selectAndAdvance,
    goPrevious,
    goNext,
    cancelPending,
  };
}
