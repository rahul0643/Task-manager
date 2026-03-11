// useFetch.js — Custom Hook #4
// Fetches data from a URL and returns { data, loading, error }
// This avoids writing the same fetch + loading + error code in every component

import { useState, useEffect } from "react";

export function useFetch(url) {
    const [data, setData] = useState(null);      // The fetched data
    const [loading, setLoading] = useState(true); // Is it still loading?
    const [error, setError] = useState(null);    // Did something go wrong?

    useEffect(() => {
        // Don't do anything if no URL was provided
        if (!url) return;

        setLoading(true);
        setError(null);

        fetch(url)
            .then((response) => {
                // Check if the response was successful (status 200-299)
                if (!response.ok) {
                    throw new Error("Failed to fetch data from server");
                }
                return response.json(); // Convert response to JavaScript object
            })
            .then((jsonData) => {
                setData(jsonData);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, [url]); // Re-run only if URL changes

    return { data, loading, error };
}
