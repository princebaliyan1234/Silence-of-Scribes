// /_dev/tokens: the test page the owner uses to decide the four colors and the font pair.
// Everything here is a TEST. The test buttons below are local to this page; Part 2 builds the real Button.
import type { CSSProperties, ReactNode } from 'react';
import { Computed } from './Computed';
import { ContrastTable } from './ContrastTable';
import styles from './tokens.module.css';

const SPACE_STEPS = ['--s1', '--s2', '--s3', '--s4', '--s5', '--s6', '--s7', '--s8'] as const;

const NAMED_SPACE = [
  ['--space-group', 'inside a group, icon to text'],
  ['--space-label', 'label to headline'],
  ['--space-paragraph', 'paragraph to paragraph, list item to list item'],
  ['--space-cell', 'inside a card or cell'],
  ['--space-heading', 'headline to its content'],
  ['--space-block-tight', 'block to block inside a section'],
  ['--space-block-open', 'block to block inside a section, open'],
  ['--space-section-tight', 'section to section, tight'],
  ['--space-section-open', 'section to section, open'],
  ['--space-focal', 'the open side of a focal point'],
  ['--space-entry', 'the opening space on entry and hero screens'],
] as const;

const TYPE_STEPS = [
  { name: 'S2 body, labels, captions', size: '--t-body', lh: '--lh-body', sample: 'Silence of Scribes' },
  { name: 'S3 lead, card headings', size: '--t-lead', lh: '--lh-lead', sample: 'Silence of Scribes' },
  { name: 'S4 third-level heading', size: '--t-h3', lh: '--lh-h3', sample: 'Silence of Scribes' },
  { name: 'S5 second-level heading', size: '--t-h2', lh: '--lh-h2', sample: 'Silence of Scribes' },
  { name: 'S6 first-level heading', size: '--t-h1', lh: '--lh-h1', sample: 'Silence' },
  { name: 'S7 display headline', size: '--t-display', lh: '--lh-display', sample: 'Scribes' },
  { name: 'S8 mega: giant numerals and one-word screens only', size: '--t-mega', lh: '--lh-mega', sample: '01' },
] as const;

const COLORS = [
  { name: 'black', variable: '--black' },
  { name: 'white', variable: '--white' },
  { name: 'green', variable: '--green' },
  { name: 'blue A', variable: '--blue-test-a' },
  { name: 'blue B', variable: '--blue-test-b' },
] as const;

const PAIRS = [
  { name: 'Pair 1', display: 'Archivo', text: 'Familjen Grotesk', displayVar: '--font-archivo', textVar: '--font-familjen', weight: 800, stretch: '125%' },
  { name: 'Pair 2', display: 'Big Shoulders Display', text: 'Archivo', displayVar: '--font-big-shoulders', textVar: '--font-archivo', weight: 800, stretch: '100%' },
  { name: 'Pair 3', display: 'Fraunces', text: 'Familjen Grotesk', displayVar: '--font-fraunces', textVar: '--font-familjen', weight: 700, stretch: '100%' },
  { name: 'Pair 4', display: 'Archivo', text: 'Fraunces', displayVar: '--font-archivo', textVar: '--font-fraunces', weight: 800, stretch: '100%' },
] as const;

function Section({ ground, title, children }: { ground: 'black' | 'white'; title: string; children: ReactNode }) {
  return (
    <section className={styles.section} data-ground={ground}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {children}
    </section>
  );
}

function TestButtons() {
  return (
    <div className={styles.buttons}>
      <span className={`${styles.button} ${styles.buttonMain}`}>main</span>
      <span className={`${styles.button} ${styles.buttonBlack}`}>black</span>
      <span className={`${styles.button} ${styles.buttonWhite}`}>white</span>
    </div>
  );
}

export default function TokensPage() {
  return (
    <div className={styles.page}>
      <Section ground="black" title="Token test page, Part 1">
        <p className={styles.note}>
          Every color and font on this page is a TEST value. The owner decides the four colors
          and the font pair here. The scale is fixed (research section 6). Values shown are read
          live from the page, so they follow the window width.
        </p>
      </Section>

      <Section ground="white" title="The scale">
        <ul className={styles.scale}>
          {SPACE_STEPS.map((step, i) => (
            <li key={step} className={styles.scaleRow}>
              <span>S{i + 1}</span>
              <span><Computed name={step} /></span>
              <span className={styles.bar} style={{ width: `var(${step})` }} />
            </li>
          ))}
        </ul>
      </Section>

      <Section ground="black" title="Named space">
        <ul className={styles.named}>
          {NAMED_SPACE.map(([name, use]) => (
            <li key={name} className={styles.namedRow}>
              <span>{name}</span>
              <span><Computed name={name} /></span>
              <span>{use}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section ground="white" title="Type steps">
        <ul className={styles.types}>
          {TYPE_STEPS.map((t) => (
            <li key={t.size} className={styles.typeRow}>
              <p className={styles.typeMeta}>
                {t.name}: <Computed name={t.size} />, line spacing <Computed name={t.lh} />
              </p>
              <p
                className={styles.typeSample}
                style={{ fontSize: `var(${t.size})`, lineHeight: `var(${t.lh})` }}
              >
                {t.sample}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section ground="black" title="Colors on black">
        <ul className={styles.swatches}>
          {COLORS.map((c) => (
            <li key={c.variable} className={styles.swatch}>
              <span className={styles.chip} style={{ background: `var(${c.variable})` }} />
              <span>{c.name}</span>
              <span><Computed name={c.variable} /></span>
              <span className={styles.sampleText} style={{ color: `var(${c.variable})` }}>Aa Silence</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section ground="white" title="Colors on white">
        <ul className={styles.swatches}>
          {COLORS.map((c) => (
            <li key={c.variable} className={styles.swatch}>
              <span className={styles.chip} style={{ background: `var(${c.variable})` }} />
              <span>{c.name}</span>
              <span><Computed name={c.variable} /></span>
              <span className={styles.sampleText} style={{ color: `var(${c.variable})` }}>Aa Silence</span>
            </li>
          ))}
        </ul>
        <p className={styles.note}>
          Rule from research 3.6: on white, green is only ever a solid block with black text on it.
          Blue must stay readable on both grounds.
        </p>
      </Section>

      <Section ground="black" title="Contrast">
        <ContrastTable />
      </Section>

      <Section ground="black" title="Button, on black">
        <TestButtons />
      </Section>

      <Section ground="white" title="Button, on white">
        <TestButtons />
      </Section>

      <Section ground="black" title="Two blue options, on black">
        <div className={styles.blues}>
          <div className={styles.blueOption} style={{ '--blue': 'var(--blue-test-a)' } as CSSProperties}>
            <p>Blue A: <Computed name="--blue-test-a" /></p>
            <TestButtons />
          </div>
          <div className={styles.blueOption} style={{ '--blue': 'var(--blue-test-b)' } as CSSProperties}>
            <p>Blue B: <Computed name="--blue-test-b" /></p>
            <TestButtons />
          </div>
        </div>
      </Section>

      <Section ground="white" title="Two blue options, on white">
        <div className={styles.blues}>
          <div className={styles.blueOption} style={{ '--blue': 'var(--blue-test-a)' } as CSSProperties}>
            <p>Blue A: <Computed name="--blue-test-a" /></p>
            <TestButtons />
          </div>
          <div className={styles.blueOption} style={{ '--blue': 'var(--blue-test-b)' } as CSSProperties}>
            <p>Blue B: <Computed name="--blue-test-b" /></p>
            <TestButtons />
          </div>
        </div>
      </Section>

      <Section ground="black" title="Font pairs, display plus text (shortlist from research section 11)">
        <ul className={styles.pairs}>
          {PAIRS.map((p) => (
            <li
              key={p.name}
              className={styles.pair}
              style={
                {
                  '--pair-display': `var(${p.displayVar})`,
                  '--pair-text': `var(${p.textVar})`,
                  '--pair-weight': p.weight,
                  '--pair-stretch': p.stretch,
                } as CSSProperties
              }
            >
              <p className={styles.pairName}>{p.name}: {p.display} for display, {p.text} for text</p>
              <p className={styles.pairDisplay}>Silence of Scribes</p>
              <p className={styles.pairText}>
                The quick brown fox jumps over the lazy dog. 0123456789. A calm text face has to stay
                readable at this size, line after line, without calling attention to itself.
              </p>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
