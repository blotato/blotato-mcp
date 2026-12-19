import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  memorySkillFiles,
  SkillsExtension,
} from '@modelcontextprotocol/server/ext/skills';

const outputPath = process.argv[2];
if (!outputPath) {
  console.error('Usage: node scripts/bundle-skills.mjs <output file>');
  process.exit(1);
}

const paths = execFileSync(
  'git',
  ['ls-files', '-z', '--cached', '--others', '--exclude-standard', 'skills/'],
  { encoding: 'utf8' }
)
  .split('\0')
  .filter(Boolean);
const files = Object.fromEntries(
  paths.map((path) => [path.slice('skills/'.length), readFileSync(path)])
);

const warnings = [];
const catalog = await SkillsExtension.load(memorySkillFiles(files), {
  onWarning: (warning) => warnings.push(warning),
});
if (warnings.length > 0) {
  for (const warning of warnings) {
    console.error(`${join('skills', warning.path)}: ${warning.message}`);
  }
  process.exit(1);
}

const commit = execFileSync('git', ['rev-parse', 'HEAD'], {
  encoding: 'utf8',
}).trim();
writeFileSync(
  outputPath,
  JSON.stringify({
    version: 1,
    commit,
    files: Object.fromEntries(
      Object.entries(files).map(([path, bytes]) => [
        path,
        bytes.toString('base64'),
      ])
    ),
  })
);
console.log(
  `Bundled ${catalog.entries.length} skills from ${commit} into ${outputPath}`
);
