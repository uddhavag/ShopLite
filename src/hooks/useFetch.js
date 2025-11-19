import { useEffect, useState, useRef } from "react";

export default function useFetch(url, options = {}) {
  const { auto = true } = options; // auto-fetch on mount or not

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(auto);
  const [error, setError] = useState(null);

  // Cache result so the same call doesn't fetch again (per session)
  const cacheRef = useRef({});

  const fetchData = async () => {
    if (!url) return;

    setLoading(true);
    setError(null);

    try {
      // If cached → return from cache
      if (cacheRef.current[url]) {
        setData(cacheRef.current[url]);
        setLoading(false);
        return;
      }

      const res = await fetch(url);

      if (!res.ok) {
        throw new Error("Failed to fetch data");
      }

      const json = await res.json();

      // Save in cache
      cacheRef.current[url] = json;

      setData(json);
      setLoading(false);
    } catch (err) {
      setError(err.message || "Something went wrong");
      setLoading(false);
    }
  };

  useEffect(() => {
    if (auto) {
      fetchData();
    }
  }, [url]);

  return { data, loading, error, refetch: fetchData };
}
