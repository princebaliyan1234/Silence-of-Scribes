'use client';

// Shows the live resolved value of a CSS variable, so the test page never repeats a number
// that tokens.css already holds. Updates when the window is resized (small-screen steps).
import { useEffect, useState } from 'react';

export function Computed({ name }: { name: string }) {
  const [value, setValue] = useState('');

  useEffect(() => {
    const read = () =>
      setValue(getComputedStyle(document.documentElement).getPropertyValue(name).trim());
    read();
    window.addEventListener('resize', read);
    return () => window.removeEventListener('resize', read);
  }, [name]);

  return <span>{value || '...'}</span>;
}
