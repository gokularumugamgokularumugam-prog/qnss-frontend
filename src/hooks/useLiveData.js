import { useState, useEffect, useCallback, useRef } from 'react';

const useLiveData = (fetchFunc, interval = 15000) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isUpdating, setIsUpdating] = useState(false);

    const fetchFuncRef = useRef(fetchFunc);
    fetchFuncRef.current = fetchFunc;

    const refresh = useCallback(async (showIndicator = true) => {
        if (showIndicator) setIsUpdating(true);
        try {
            const result = await fetchFuncRef.current();
            setData(result);
            setError(null);
        } catch (err) {
            console.error('Polling error:', err);
            setError(err.message || 'Failed to fetch data');
        } finally {
            setLoading(false);
            setIsUpdating(false);
        }
    }, []);

    useEffect(() => {
        refresh(false); // Initial fetch without updating indicator

        const timer = setInterval(() => {
            refresh(true);
        }, interval);

        return () => clearInterval(timer);
    }, [refresh, interval]);

    return { data, loading, error, isUpdating, refresh };
};

export default useLiveData;
