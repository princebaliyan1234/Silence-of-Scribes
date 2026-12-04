// npm run lint:selftest
// Proves the Stylelint rules do what the build plan says: every bad-*.css fixture must be
// rejected, and good.css must pass. Needs stylelint installed (npm install).
import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'scripts/fixtures';
const files = readdirSync(dir).filter((f) => f.endsWith('.css')).sort();
let failed = 0;

for (const file of files) {
  const expectReject = file.startsWith('bad-');
  const res = spawnSync('npx', ['stylelint', '--config', '.stylelintrc.json', join(dir, file)], {
    encoding: 'utf8',
    shell: true,
  });

    if (res.status === null) { console.error('could not run stylelint:', res.error); process.exit(1); }
  const rejected = res.status !== 0;
  const ok = rejected === expectReject;
  if (!ok) failed += 1;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${file}: ${rejected ? 'rejected' : 'passed'} (expected ${expectReject ? 'rejected' : 'passed'})`);
}

if (failed > 0) {
  console.error(`${failed} fixture(s) behaved wrongly`);
  process.exit(1);
}
console.log('Stylelint rules behave as specified.');
