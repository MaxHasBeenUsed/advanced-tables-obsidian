// This project is managed by pnpm only. Refuse installs started by another
// package manager so the dependency tree cannot drift from pnpm-lock.yaml.
// npm runs `preinstall` after it reifies, so this fails the install rather than
// preventing it; `node_modules` and `package-lock.json` are gitignored for that
// reason, and `pnpm install` restores the pnpm layout.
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
