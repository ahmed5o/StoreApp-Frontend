import { useCallback, useEffect, useRef, useState } from 'react';
import type { DependencyList } from 'react';

interface AsyncDataResult<T> {
    data: T | null;
    loading: boolean;
    error: string | null;
    refetch: () => void;
}

/**
 * Runs an async fetcher and exposes { data, loading, error, refetch } with
 * cancellation on dependency change/unmount. Replaces the repeated
 * loading/error/cancelled boilerplate in feature hooks and pages.
 *
 * The fetcher is read from a ref, so it may close over changing values
 * without re-triggering the effect; pass those values through `deps`.
 */
function areDependencyListsEqual(previous: DependencyList, next: DependencyList): boolean {
    return previous.length === next.length &&
        previous.every((dependency, index) => Object.is(dependency, next[index]));
}

export function useAsyncData<T>(
    fetcher: () => Promise<T>,
    deps: DependencyList,
): AsyncDataResult<T> {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetcherRef = useRef(fetcher);
    fetcherRef.current = fetcher;

    const dependencySnapshotRef = useRef<DependencyList>([...deps]);
    if (!areDependencyListsEqual(dependencySnapshotRef.current, deps)) {
        dependencySnapshotRef.current = [...deps];
    }

    const run = useCallback(() => {
        let cancelled = false;
        setLoading(true);
        setError(null);

        fetcherRef
            .current()
            .then((result) => {
                if (cancelled) return;
                setData(result);
                setError(null);
            })
            .catch((e: unknown) => {
                if (cancelled) return;
                const message = e instanceof Error ? e.message : 'Something went wrong';
                setError(message);
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, []);

    const dependencySnapshot = dependencySnapshotRef.current;
    useEffect(() => run(), [run, dependencySnapshot]);

    return { data, loading, error, refetch: run };
}
