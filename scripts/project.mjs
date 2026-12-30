import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, checkProject, PACK_ID } from './build.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const task = process.argv[2] ?? 'help';
const version = process.env.CAP_VERSION ?? '';

function help() {
  console.log(`${PACK_ID} (platform: any, runtime: declarative)

Targets:
  make help     Show this help message
  make doctor   Verify Node.js version and project layout
  make install  No external dependencies to install
  make clean    Remove generated output archives
  make format   Check JSON formatting (manifest.json, tron/avatars.json)
  make lint     Validate manifest.json, tron/avatars.json, and avatar assets
  make test     Run pack validation checks
  make build    Build deterministic checksummed ZIP into output/
  make dev      Run lint + build
  make deploy   Build archive ready for GitHub Release / tron-market
`);
}

function doctor() {
  const [major] = process.versions.node.split('.').map(Number);
  if (major < 22) throw new Error(`Node.js >= 22 required, got ${process.versions.node}`);
  console.log(`Node.js: v${process.versions.node}`);
  const manifestPath = path.join(root, 'manifest.json');
  const avatarsPath = path.join(root, 'tron/avatars.json');
  if (!fs.existsSync(manifestPath)) throw new Error('Missing manifest.json');
  if (!fs.existsSync(avatarsPath)) throw new Error('Missing tron/avatars.json');
  console.log('Doctor OK');
}

function formatCheck() {
  for (const rel of ['manifest.json', 'tron/avatars.json']) {
    const file = path.join(root, rel);
    const raw = fs.readFileSync(file, 'utf8');
    const formatted = `${JSON.stringify(JSON.parse(raw), null, 2)}\n`;
    if (raw !== formatted) {
      fs.writeFileSync(file, formatted);
      console.log(`Formatted ${rel}`);
    }
  }
}

try {
  switch (task) {
    case 'help':
      help();
      break;
    case 'doctor':
      doctor();
      break;
    case 'install':
      console.log('Pure declarative pack: zero dependencies to install.');
      break;
    case 'clean':
      fs.rmSync(path.join(root, 'output'), { recursive: true, force: true });
      fs.mkdirSync(path.join(root, 'output'), { recursive: true });
      console.log('Cleaned output/');
      break;
    case 'format':
      formatCheck();
      break;
    case 'lint':
    case 'test': {
      const { manifest, avatars } = checkProject(root);
      console.log(`Validated ${manifest.id}@${manifest.version} (${avatars.length} avatars, platform=${manifest.platform}, runtime=${manifest.runtime})`);
      break;
    }
    case 'build':
    case 'deploy': {
      const result = build(root, { version });
      console.log(`Built ${path.relative(root, result.destination)} (${result.fileCount} files, ${result.avatarCount} avatars, ${result.bytes} bytes)`);
      break;
    }
    case 'dev': {
      const { manifest, avatars } = checkProject(root);
      console.log(`Validated ${manifest.id}@${manifest.version} (${avatars.length} avatars)`);
      const result = build(root, { version });
      console.log(`Built ${path.relative(root, result.destination)} (${result.bytes} bytes)`);
      break;
    }
    default:
      throw new Error(`Unknown target: ${task}`);
  }
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
