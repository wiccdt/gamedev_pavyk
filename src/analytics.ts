export const METRIKA_COUNTER_ID = 114661699;

declare global {
  interface Window {
    ym?: (
      counterId: number,
      operation: string,
      ...args: Array<string | Record<string, string | number | boolean>>
    ) => void;
  }
}

export function reachGoal(goal: string, params?: Record<string, string | number | boolean>): void {
  if (typeof window.ym !== 'function') return;
  if (params) {
    window.ym(METRIKA_COUNTER_ID, 'reachGoal', goal, params);
    return;
  }
  window.ym(METRIKA_COUNTER_ID, 'reachGoal', goal);
}
