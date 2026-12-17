import { execSync } from 'node:child_process';

const msg = process.argv.slice(2).join(' ') || `chore: update jichangshijie.blog (${new Date().toISOString().slice(0, 16).replace('T', ' ')})`;
const env = { ...process.env, GIT_TERMINAL_PROMPT: '0' };

function run(cmd) {
  return execSync(cmd, { stdio: 'inherit', env, timeout: 60000 });
}

try {
  run('git add -A');
  const status = execSync('git status --porcelain', { encoding: 'utf8', env }).trim();
  if (!status) {
    console.log('No working tree changes to commit.');
  } else {
    run(`git commit -m "${msg.replace(/"/g, "'")}"`);
  }
  run('git push -u origin main');
  console.log('Auto-push to origin/main succeeded.');
} catch (err) {
  console.error('Auto-push failed:', err.message);
  process.exit(1);
}
