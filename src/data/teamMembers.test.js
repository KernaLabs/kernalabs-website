import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { coreTeam, advisors } from './teamMembers';
import imageManifest from '../config/imageManifest.json';

// Guards the most common content edit (adding or renaming a person): every
// referenced file must exist under public/, and every portrait must have been
// processed by scripts/optimize-images.js. A processed portrait can still have
// zero variants: the script never upscales, so originals narrower than the
// smallest target width (400px) are served as-is.
const PUBLIC_DIR = join(process.cwd(), 'public');
const people = [...coreTeam, ...advisors];

describe('team data', () => {
  test('names are unique', () => {
    const names = people.map((p) => p.name);
    expect(new Set(names).size).toBe(names.length);
  });

  test.each(people.map((p) => [p.name, p]))('%s: portrait and logos exist in public/', (_name, person) => {
    const paths = [person.image, ...(person.institutions ?? []).map((i) => i.logo)];
    const missing = paths.filter((p) => !existsSync(join(PUBLIC_DIR, p)));
    expect(missing).toEqual([]);
  });

  test.each(people.map((p) => [p.name, p.image]))(
    '%s: portrait is in the image manifest (run `npm run optimize-images` if this fails)',
    (_name, image) => {
      const entry = imageManifest[image.replace(/^\/images\//, '')];
      expect(entry).toBeDefined();
      expect(Array.isArray(entry.variants)).toBe(true);
    },
  );
});
