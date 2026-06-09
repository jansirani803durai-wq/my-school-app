import { useEffect, useState } from 'react';
export function useLocalData(key, initialValue) {
  const [data, setData] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) || initialValue; } catch { return initialValue; }
  });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(data)); }, [key, data]);
  return [data, setData];
}
