// Part 1 only. Each real screen (Parts 5, 7, 8, 9) stops importing this and is built from primitives.
// Shows the screen id, its job, ground and layout, and every text slot as its visible marker.
import { Screen } from '@/components/primitives/Screen';
import type { ScreenMeta, ScreenProps } from '@/types';
import styles from './ScreenStub.module.css';

interface ScreenStubProps extends ScreenProps {
  meta: ScreenMeta;
  content: Readonly<Record<string, string>>;
}

export function ScreenStub({ meta, ground, content }: ScreenStubProps) {
  return (
    <Screen id={meta.id} ground={ground}>
      <div className={styles.stub}>
        <h2 className={styles.id}>{meta.id}</h2>
        <dl className={styles.facts}>
          <dt>Page</dt>
          <dd>{meta.page}</dd>
          <dt>Ground</dt>
          <dd>{ground}</dd>
          <dt>Job</dt>
          <dd>{meta.job}</dd>
          <dt>Focal point</dt>
          <dd>{meta.focal}</dd>
          <dt>Exit</dt>
          <dd>{meta.exit}</dd>
          <dt>Layout</dt>
          <dd>research {meta.layout}</dd>
        </dl>
        <ul className={styles.slots}>
          {Object.values(content).map((marker) => (
            <li key={marker}>{marker}</li>
          ))}
        </ul>
      </div>
    </Screen>
  );
}
