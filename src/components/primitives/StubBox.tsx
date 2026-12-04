// Shared by every Part 1 stub: a plain visible box that shows the component name and its props.
// Do not delete before Part 11. A part that replaces a stub simply stops importing this.
import type { ReactNode } from 'react';
import styles from './StubBox.module.css';

export function describeValue(value: unknown): string {
  if (value === null) return 'null';
  switch (typeof value) {
    case 'string':
      return JSON.stringify(value);
    case 'number':
    case 'boolean':
      return String(value);
    case 'function':
      return 'fn';
    case 'object': {
      if (Array.isArray(value)) return `[${value.length} items]`;
      const obj = value as Record<string, unknown>;
      if ('$$typeof' in obj) return 'node';
      if ('src' in obj && 'kind' in obj && 'id' in obj) return `Piece(${String(obj.id)})`;
      return '{ ... }';
    }
    default:
      return String(value);
  }
}

export interface StubBoxProps {
  name: string;
  props?: object;
  children?: ReactNode;
}

export function StubBox({ name, props, children }: StubBoxProps) {
  const entries = Object.entries(props ?? {}).filter(([, v]) => v !== undefined);
  return (
    <div className={styles.box} data-stub={name}>
      <strong className={styles.name}>{`<${name} />`}</strong>
      {entries.length > 0 && (
        <ul className={styles.props}>
          {entries.map(([key, value]) => (
            <li key={key}>
              {key}: {describeValue(value)}
            </li>
          ))}
        </ul>
      )}
      {children !== undefined && children !== null && <div className={styles.children}>{children}</div>}
    </div>
  );
}
