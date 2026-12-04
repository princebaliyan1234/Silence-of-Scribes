'use client';

// Live WCAG contrast ratios, read from the color variables, so the owner can judge the
// colors from numbers as well as by eye. The ratio of a color AGAINST each ground.
import { useEffect, useState } from 'react';
import styles from './tokens.module.css';

const COLORS = [
  { label: 'white', variable: '--white' },
  { label: 'black', variable: '--black' },
  { label: 'green', variable: '--green' },
  { label: 'blue A', variable: '--blue-test-a' },
  { label: 'blue B', variable: '--blue-test-b' },
] as const;

function parseHex(hex: string): [number, number, number] | null {
  const m = /^#([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m || !m[1]) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function luminance([r, g, b]: [number, number, number]): number {
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function ratio(a: [number, number, number], b: [number, number, number]): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function note(r: number): string {
  if (r >= 7) return 'AAA';
  if (r >= 4.5) return 'AA';
  if (r >= 3) return 'large text only';
  return 'fails';
}

export function ContrastTable() {
  const [values, setValues] = useState<Record<string, [number, number, number] | null>>({});

  useEffect(() => {
    const style = getComputedStyle(document.documentElement);
    const next: Record<string, [number, number, number] | null> = {};
    for (const c of COLORS) next[c.variable] = parseHex(style.getPropertyValue(c.variable));
    next['--ground-black'] = parseHex(style.getPropertyValue('--black'));
    next['--ground-white'] = parseHex(style.getPropertyValue('--white'));
    setValues(next);
  }, []);

  const black = values['--ground-black'];
  const white = values['--ground-white'];

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Color, as text or a mark</th>
          <th>On black</th>
          <th>On white</th>
        </tr>
      </thead>
      <tbody>
        {COLORS.map((c) => {
          const v = values[c.variable];
          const onBlack = v && black ? ratio(v, black) : null;
          const onWhite = v && white ? ratio(v, white) : null;
          return (
            <tr key={c.variable}>
              <td>{c.label}</td>
              <td>{onBlack === null ? '...' : `${onBlack.toFixed(2)}:1 (${note(onBlack)})`}</td>
              <td>{onWhite === null ? '...' : `${onWhite.toFixed(2)}:1 (${note(onWhite)})`}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
