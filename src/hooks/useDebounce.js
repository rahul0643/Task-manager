// useDebounce.js — Custom Hook #3
// Debouncing means: wait until the user STOPS typing before doing something
// For example, if user types "React", we only search after they stop typing
// This avoids calling the filter function on every single keystroke

import { useState, useEffect } from "react";

export function useDebounce(value, delay = 400) {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        // Set a timer: after `delay` milliseconds, update the debounced value
        const timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // Cleanup: if user types again before the timer fires, cancel the old timer
        return () => clearTimeout(timer);
    }, [value, delay]);

    // Returns the "stable" value that only updates after the user stops
    return debouncedValue;
}
