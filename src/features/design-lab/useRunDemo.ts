import { useEffect, useState } from 'react';

export type RunStatus = 'running' | 'done';

/** Fakes running code: "running" for a moment, then "done". Starts as done so results are visible. */
export function useRunDemo(durationMs = 700) {
  const [status, setStatus] = useState<RunStatus>('done');

  useEffect(() => {
    if (status !== 'running') return;
    const id = window.setTimeout(() => {
      setStatus('done');
    }, durationMs);
    return () => {
      window.clearTimeout(id);
    };
  }, [status, durationMs]);

  return {
    status,
    run: () => {
      setStatus('running');
    },
  };
}
