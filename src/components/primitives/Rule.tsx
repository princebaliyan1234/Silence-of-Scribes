// Stub from Part 1, owned by Part 2. Renders a plain box showing its name and props.
// Part 2 replaces the body. The export name and the props below stay.
import { StubBox } from './StubBox';

export interface RuleProps {
  orientation?: 'horizontal' | 'vertical';
  weight?: 1 | 2;
  color?: 'white' | 'black' | 'green' | 'blue';
}

export function Rule(props: RuleProps) {
  return <StubBox name="Rule" props={props} />;
}
