// This project is managed by pnpm only. Refuse installs started by another
// package manager so an accidental `npm install` cannot rewrite the dependency
// tree and drift from pnpm-lock.yaml.
const agent = process.env.npm_config_user_agent ?? '';
const execPath = process.env.npm_execpath ?? '';
const invokedBy = agent
  ? agent.split(' ')[0].split('/')[0]
  : /^pnpm$|^pnpm\.c?js$|[\\/]pnpm(\.c?js|\.exe)?$|[\\/]@pnpm[\\/]/.test(execPath)
    ? 'pnpm'
    : 'another package manager';

if (invokedBy !== 'pnpm') {
  console.error(
    `This repository uses pnpm only. Run \`pnpm install\`, not ${invokedBy}.`,
  );
  process.exit(1);
}
