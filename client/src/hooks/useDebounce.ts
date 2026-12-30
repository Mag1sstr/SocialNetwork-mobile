import { useEffect, useState } from "react";

export const useDebounce = (v: string, delay = 1500) => {
  const [debValue, setDebValue] = useState(v);

  useEffect(() => {
    const timer = setTimeout(() => setDebValue(v), delay);

    return () => clearTimeout(timer);
  }, [v]);

  return debValue;
};
