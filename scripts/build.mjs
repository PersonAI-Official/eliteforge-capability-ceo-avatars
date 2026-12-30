// Build the pure-declarative `tron.tech-ceo-avatars` pack: mirror the
// Framework manifest rules and Tron `host_avatars.rs` contract statically,
// reject any native binary artifact, then emit a deterministic checksummed ZIP.
// Node.js >= 22, zero dependencies.
import fs from 'node:fs';
import path from 'node:path';
import { archive } from './archive.mjs';

export const PACK_ID = 'tron.tech-ceo-avatars';
export const EXPECTED_PLATFORM = 'any';
export const EXPECTED_RUNTIME = 'declarative';
export const BUILD_INFO = 'build-info.json';
export const AVATARS_RESOURCE = 'tron/avatars.json';
export const RESERVED_PATHS = ['manifest.json', 'checksums.json', 'signature.json', 'receipt.json'];
const DECLARATION_ONLY_KEYS = ['implementations', 'plugins', 'extension_points', 'pages', 'tools', 'http_tools', 'mcp'];
const FORBIDDEN_ENTRY_SUFFIXES = ['.exe', '.dll', '.dylib', '.so'];
const MACH_O_MAGICS = ['feedface', 'cefaedfe', 'feedfacf', 'cffaedfe', 'cafebabe', 'bebafeca', 'cafebabf'];
const SEMVER = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;
const AVATAR_ID_RE = /^[a-z0-9][a-z0-9_-]{0,31}$/;
const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.ico']);
const MAX_AVATARS = 64;
const MAX_AVATARS_JSON_BYTES = 256 * 1024;
const MAX_AVATAR_IMAGE_BYTES = 2 * 1024 * 1024;
const MAX_LOCALE_KEY_LEN = 32;
const MAX_LABEL_LEN = 60;

const readJson = (root, name) => JSON.parse(fs.readFileSync(path.join(root, name), 'utf8'));

export function validateId(id) {
  if (typeof id !== 'string' || id === '' || id.startsWith('.') || id.length > 128 || !/^[A-Za-z0-9._-]+$/.test(id)) {
    throw new Error(`Invalid pack id: ${JSON.stringify(id)}`);
  }
}

export function safeRelative(relative) {
  if (typeof relative !== 'string' || relative === '' || /[\\:\x00-\x1f]/.test(relative)) {
    throw new Error(`Invalid relative path: ${relative}`);
  }
  for (const part of relative.split('/')) {
    if (!part || part === '.' || part === '..' || /[. ]$/.test(part) || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(part)) {
      throw new Error(`Invalid relative path: ${relative}`);
    }
  }
  return relative;
}

export function caretMinimum(range) {
  const match = typeof range === 'string' ? /^\^(\d+)\.(\d+)\.(\d+)$/.exec(range.trim()) : null;
  return match ? match.slice(1).map(Number) : null;
}

const atLeast = (version, minimum) => {
  for (let index = 0; index < 3; index += 1) {
    if (version[index] !== minimum[index]) return version[index] > minimum[index];
  }
  return true;
};

export function nativeMagic(head) {
  if (head.length >= 4 && head.subarray(0, 4).equals(Buffer.from([0x7f, 0x45, 0x4c, 0x46]))) return 'ELF';
  if (head.length >= 4 && MACH_O_MAGICS.includes(head.subarray(0, 4).toString('hex'))) return 'Mach-O';
  if (head.length >= 0x40 && head[0] === 0x4d && head[1] === 0x5a) {
    const offset = head.readUInt32LE(0x3c);
    if (offset + 4 <= head.length && head.subarray(offset, offset + 4).toString('latin1') === 'PE\0\0') return 'PE';
  }
  return null;
}

function assertNoNative(relative, data) {
  const lower = relative.toLowerCase();
  if (FORBIDDEN_ENTRY_SUFFIXES.some((suffix) => lower.endsWith(suffix))) {
    throw new Error(`Declarative pack must not contain native binaries: ${relative}`);
  }
  const format = nativeMagic(data.subarray(0, 4096));
  if (format) throw new Error(`Declarative pack must not contain native binaries (${format}): ${relative}`);
}

function assertNoControl(text, label) {
  if (/[\u0000-\u001f\u007f-\u009f]/.test(text)) {
    throw new Error(`${label} must not contain control characters`);
  }
}

export function validateAvatars(root, manifest) {
  if (!manifest.resources.includes(AVATARS_RESOURCE)) {
    throw new Error(`manifest.resources must include ${AVATARS_RESOURCE}`);
  }
  const avatarsPath = path.join(root, AVATARS_RESOURCE);
  const raw = fs.readFileSync(avatarsPath);
  if (raw.length > MAX_AVATARS_JSON_BYTES) {
    throw new Error(`${AVATARS_RESOURCE} exceeds ${MAX_AVATARS_JSON_BYTES} bytes`);
  }
  const data = JSON.parse(raw.toString('utf8'));
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error(`${AVATARS_RESOURCE} must be a JSON object`);
  }
  for (const key of Object.keys(data)) {
    if (!['version', 'avatars'].includes(key)) {
      throw new Error(`${AVATARS_RESOURCE} has unknown field: ${key}`);
    }
  }
  if (data.version !== 1) throw new Error(`${AVATARS_RESOURCE} version must be 1`);
  if (!Array.isArray(data.avatars) || data.avatars.length === 0) {
    throw new Error(`${AVATARS_RESOURCE} must declare at least one avatar`);
  }
  if (data.avatars.length > MAX_AVATARS) {
    throw new Error(`${AVATARS_RESOURCE} may declare at most ${MAX_AVATARS} avatars`);
  }
  const seen = new Set();
  for (const avatar of data.avatars) {
    if (!avatar || typeof avatar !== 'object' || Array.isArray(avatar)) {
      throw new Error('Each avatar entry must be an object');
    }
    for (const key of Object.keys(avatar)) {
      if (!['id', 'label', 'file', 'pixelated'].includes(key)) {
        throw new Error(`Avatar entry has unknown field: ${key}`);
      }
    }
    if (typeof avatar.id !== 'string' || !AVATAR_ID_RE.test(avatar.id)) {
      throw new Error(`Invalid avatar id: ${JSON.stringify(avatar.id)}`);
    }
    if (seen.has(avatar.id)) throw new Error(`Duplicate avatar id: ${avatar.id}`);
    seen.add(avatar.id);
    if (!avatar.label || typeof avatar.label !== 'object' || Array.isArray(avatar.label)) {
      throw new Error(`Avatar ${avatar.id} label must be an object`);
    }
    for (const [locale, text] of Object.entries(avatar.label)) {
      if (!locale.trim() || locale.trim() !== locale || [...locale].length > MAX_LOCALE_KEY_LEN) {
        throw new Error(`Avatar ${avatar.id} has invalid locale key: ${locale}`);
      }
      assertNoControl(locale, `Avatar ${avatar.id} locale`);
      if (typeof text !== 'string' || !text.trim() || [...text.trim()].length > MAX_LABEL_LEN) {
        throw new Error(`Avatar ${avatar.id} ${locale} label must be 1-${MAX_LABEL_LEN} characters`);
      }
      assertNoControl(text, `Avatar ${avatar.id} ${locale} label`);
    }
    for (const required of ['zh-CN', 'en-US']) {
      if (!avatar.label[required]?.trim()) {
        throw new Error(`Avatar ${avatar.id} is missing required ${required} label`);
      }
    }
    safeRelative(avatar.file);
    const ext = path.extname(avatar.file).toLowerCase();
    if (!IMAGE_EXTS.has(ext)) {
      throw new Error(`Avatar ${avatar.id} has unsupported image extension: ${avatar.file}`);
    }
    if (!manifest.resources.includes(avatar.file)) {
      throw new Error(`Avatar ${avatar.id} file ${avatar.file} must be listed in manifest.resources`);
    }
    const target = path.join(root, avatar.file);
    const stat = fs.lstatSync(target);
    if (stat.isSymbolicLink() || !stat.isFile()) {
      throw new Error(`Avatar ${avatar.id} file must be a regular non-symlink file: ${avatar.file}`);
    }
    if (stat.size <= 0 || stat.size > MAX_AVATAR_IMAGE_BYTES) {
      throw new Error(`Avatar ${avatar.id} file size out of range (1..=${MAX_AVATAR_IMAGE_BYTES}): ${avatar.file}`);
    }
    if (avatar.pixelated !== undefined && typeof avatar.pixelated !== 'boolean') {
      throw new Error(`Avatar ${avatar.id} pixelated must be a boolean`);
    }
  }
  return data.avatars;
}

export function validateManifest(manifest, { root = process.cwd() } = {}) {
  validateId(manifest.id);
  if (manifest.id !== PACK_ID) throw new Error(`Pack id must be ${PACK_ID}`);
  if (manifest.manifest_version !== 1) throw new Error('manifest_version must be 1');
  if (typeof manifest.name !== 'string' || !manifest.name.trim()) throw new Error('Missing manifest.name');
  if (!SEMVER.test(manifest.version ?? '')) throw new Error('manifest.version must be valid SemVer');
  if (manifest.platform !== EXPECTED_PLATFORM || manifest.runtime !== EXPECTED_RUNTIME) {
    throw new Error(`Pack must declare platform: "${EXPECTED_PLATFORM}" and runtime: "${EXPECTED_RUNTIME}"`);
  }
  const framework = caretMinimum(manifest.framework);
  if (!framework || !atLeast(framework, [1, 2, 0])) {
    throw new Error('manifest.framework must be a ^x.y.z range >= ^1.2.0');
  }
  if (manifest.backend !== undefined) throw new Error('Declarative pack must not declare backend');
  for (const key of DECLARATION_ONLY_KEYS) {
    if (manifest[key]?.length) throw new Error(`Declarative avatar pack must not declare ${key}`);
  }
  if (!Array.isArray(manifest.resources)) throw new Error('manifest.resources must be an array');
  const uniqueResources = new Set();
  for (const resource of manifest.resources) {
    safeRelative(resource);
    if (RESERVED_PATHS.includes(resource)) throw new Error(`Reserved path cannot be listed in resources: ${resource}`);
    if (uniqueResources.has(resource)) throw new Error(`Duplicate resource entry: ${resource}`);
    uniqueResources.add(resource);
    if (resource === BUILD_INFO) continue;
    const target = path.join(root, resource);
    if (!fs.existsSync(target) || fs.lstatSync(target).isSymbolicLink() || !fs.lstatSync(target).isFile()) {
      throw new Error(`Resource file missing, symlink, or not a regular file: ${resource}`);
    }
  }
  for (const required of ['README.md', BUILD_INFO, AVATARS_RESOURCE]) {
    if (!uniqueResources.has(required)) throw new Error(`manifest.resources must include ${required}`);
  }
  const avatars = validateAvatars(root, manifest);
  return { manifest, avatars };
}

export function checkProject(root) {
  for (const forbidden of ['native', 'packager', 'wasm-src']) {
    if (fs.existsSync(path.join(root, forbidden))) {
      throw new Error(`Declarative pack must not contain ${forbidden}/ directory`);
    }
  }
  return validateManifest(readJson(root, 'manifest.json'), { root });
}

export function collectFiles(root, manifest) {
  const files = new Map();
  for (const resource of manifest.resources) {
    if (resource === BUILD_INFO) continue;
    const target = path.join(root, resource);
    const data = fs.readFileSync(target);
    assertNoNative(resource, data);
    files.set(resource, data);
  }
  return files;
}

export function buildInfo(manifest, avatars) {
  return {
    mode: EXPECTED_RUNTIME,
    platform: EXPECTED_PLATFORM,
    runtime: EXPECTED_RUNTIME,
    platformScope: 'universal',
    targetOs: 'any',
    targetArch: 'any',
    integration: 'framework-native',
    framework: manifest.framework,
    avatarCount: avatars.length,
    avatars: avatars.map((avatar) => ({
      id: `pack:${manifest.id}/${avatar.id}`,
      file: avatar.file,
      pixelated: Boolean(avatar.pixelated),
    })),
  };
}

export function build(root, { version = '' } = {}) {
  const { manifest, avatars } = checkProject(root);
  if (version && version !== manifest.version) throw new Error('VERSION must match manifest.json');
  const files = collectFiles(root, manifest);
  files.set(BUILD_INFO, Buffer.from(`${JSON.stringify(buildInfo(manifest, avatars), null, 2)}\n`));
  files.set('manifest.json', Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`));
  for (const [relative, data] of files) assertNoNative(relative, data);
  const bytes = archive(files);
  const output = path.join(root, 'output');
  if (fs.existsSync(output) && fs.lstatSync(output).isSymbolicLink()) throw new Error('output must not be a symlink');
  fs.mkdirSync(output, { recursive: true });
  for (const name of fs.readdirSync(output)) {
    if (/^tron\.tech-ceo-avatars\..*\.zip$/.test(name)) fs.rmSync(path.join(output, name), { force: true });
  }
  const destination = path.join(output, `${manifest.id}.any-${manifest.version}.zip`);
  fs.writeFileSync(destination, bytes);
  return { destination, fileCount: files.size, bytes: bytes.length, avatarCount: avatars.length, manifest };
}
