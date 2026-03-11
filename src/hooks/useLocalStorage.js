// useLocalStorage.js — Custom Hook #2
// Works exactly like useState, but also saves the value in localStorage
// So data is not lost when you refresh the page

import { useState } from "react";

export function useLocalStorage(key, initialValue) {
    // Try to get existing value from localStorage first
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            // If there's something saved, parse and return it; otherwise use initialValue
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.error("Error reading localStorage:", error);
            return initialValue;
        }
    });

    // This function works like setState but ALSO saves to localStorage
    function setValue(value) {
        try {
            setStoredValue(value);
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error("Error saving to localStorage:", error);
        }
    }

    return [storedValue, setValue];
}
