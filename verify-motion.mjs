import assert from 'node:assert/strict';
import { readFile, realpath } from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const NAME = '@openrollclient/tweens', VER = '0.2.0';
const META_URL = 'https://registry.npmjs.org/@openrollclient%2ftweens/0.2.0';
const readJson = async (file, label) => {
  try { return JSON.parse(await readFile(file, 'utf8')); }
  catch (e) { throw new Error(`${label}: cannot read/parse ${file}: ${e.message}`); }
};
const pin = (pkg, label) => assert.equal(pkg.dependencies?.[NAME], VER, label)
const lockEntries = lock => Object.entries(lock.packages)
  .filter(([key]) => key === `node_modules/${NAME}` || key.endsWith(`/node_modules/${NAME}`))
  .map(([, value]) => value)
const checkLock = (lock, dist, label) => {
  assert.ok(!JSON.stringify(lock)?.includes('animejs'), `${label}: must not include animejs (even nested)`);
  const entries = lockEntries(lock), [e] = entries;
  assert.equal(entries.length, 1, `${label}: expected one ${NAME} resolution, found ${entries.length}`);
  assert.equal(e?.version, VER, `${label}: ${NAME} lock version must be ${VER}`);
  assert.equal(e?.resolved, dist.tarball, `${label}: ${NAME} resolved tarball mismatch`);
  assert.equal(e?.integrity, dist.integrity, `${label}: ${NAME} lock integrity mismatch`);
};
const checkConsumer = async (consumerPkg, project, label) => {
  const req = createRequire(consumerPkg), expected = path.join(project, 'node_modules', ...NAME.split('/'), 'dist', 'browser.js');
  let resolved; try { resolved = req.resolve(`${NAME}/browser`); } catch (e) { throw new Error(`${label}: cannot resolve ${NAME}/browser: ${e.message}`); }
  let real, want; try { [real, want] = await Promise.all([realpath(resolved), realpath(expected)]); } catch (e) { throw new Error(`${label}: expected installed ${NAME} at ${expected}: ${e.message}`); }
  assert.equal(real, want, `${label}: ${NAME}/browser must resolve to real path ${expected}, got ${real}`);
  const mod = await import(pathToFileURL(real).href);
  assert.equal(typeof mod.createAnimatable, 'function', `${label}: ${NAME}/browser must export createAnimatable function`);
};
export async function verifyMotion(root, gallery) {
  [root, gallery] = [path.resolve(root), path.resolve(gallery)];
  const uiDir = path.join(gallery, 'node_modules', '@openrollclient', 'ui');
  const [rootPkg, uiPkg, rootLock, galleryLock] = await Promise.all([
    readJson(path.join(root, 'package.json'), 'root package.json'), readJson(path.join(uiDir, 'package.json'), 'gallery @openrollclient/ui package.json'),
    readJson(path.join(root, 'package-lock.json'), 'root package-lock.json'), readJson(path.join(gallery, 'package-lock.json'), 'gallery package-lock.json'),
  ]);
  pin(rootPkg, 'root package.json'); pin(uiPkg, 'gallery @openrollclient/ui package.json');
  let res; try { res = await fetch(META_URL, { headers: { accept: 'application/json' } }); } catch (e) { throw new Error(`npm metadata fetch failed: ${e.message}`); }
  assert.ok(res.ok, `npm metadata fetch failed: HTTP ${res.status}`);
  const meta = await res.json(), dist = meta?.dist ?? meta?.versions?.[VER]?.dist;
  assert.ok(dist?.integrity && dist?.tarball, 'npm metadata: missing dist.integrity or dist.tarball');
  checkLock(rootLock, dist, 'root package-lock.json'); checkLock(galleryLock, dist, 'gallery package-lock.json');
  await checkConsumer(path.join(root, 'package.json'), root, 'root project');
  await checkConsumer(path.join(uiDir, 'package.json'), gallery, 'gallery @openrollclient/ui');
  return true;
}
