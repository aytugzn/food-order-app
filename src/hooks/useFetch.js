import { useEffect, useState } from "react";

export const useFetch = (fetchFn = () => {}, initialValue = []) => {
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState();
  const [fetchedData, setFetchedData] = useState(initialValue);

  const fetchData = async () => {
    setIsFetching(true);
    try {
      const data = await fetchFn();
      if (data?.error) {
        setError({ message: data.error });
      } else {
        setFetchedData(data);
      }
    } catch (error) {
      setError({ message: error.message || "Failed to fetch." });
    }
    setIsFetching(false);
  };

  useEffect(() => {
    fetchData();
  }, [fetchFn]);

  return {
    isFetching,
    error,
    fetchedData,
  };
};
