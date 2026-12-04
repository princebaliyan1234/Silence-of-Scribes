// How a page lists its screens. Each page file in src/app only passes its registry to <ScreenList />.
import type { ComponentType } from 'react';
import type { ScreenMeta, ScreenProps } from '@/types';

export interface ScreenEntry {
  meta: ScreenMeta;
  Component: ComponentType<ScreenProps>;
}

export function ScreenList({ screens }: { screens: ScreenEntry[] }) {
  return (
    <>
      {screens.map(({ meta, Component }) => (
        <Component key={meta.id} ground={meta.ground} />
      ))}
    </>
  );
}
