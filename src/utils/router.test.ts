import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APP_ROUTES,
  NAV_ROUTES,
  extractProjectId,
  getRouteMeta,
  normalizePath,
} from './router';

test('normalizePath resolves static routes, resume, and project case studies', () => {
  assert.equal(normalizePath('/'), '/');
  assert.equal(normalizePath('/projects/'), '/projects');
  assert.equal(normalizePath('/About?ref=nav'), '/about');
  assert.equal(normalizePath('/resume'), '/resume');
  assert.equal(normalizePath('/projects/schoolfix'), '/projects/schoolfix');
  assert.equal(normalizePath('/projects/NOVA-AI/'), '/projects/nova-ai');
});

test('normalizePath handles unknown project slugs and unknown routes safely', () => {
  assert.equal(normalizePath('/projects/unknown-slug'), '/projects');
  assert.equal(normalizePath('/does-not-exist'), '/');
  assert.equal(normalizePath(''), '/');
});

test('extractProjectId and getRouteMeta return correct metadata', () => {
  assert.equal(APP_ROUTES.length, 8);
  assert.equal(NAV_ROUTES.length, 7);
  assert.equal(extractProjectId('/projects/science-10-chinmay'), 'science-10-chinmay');
  assert.equal(extractProjectId('/projects'), null);

  const meta = getRouteMeta('/projects/schoolfix');
  assert.equal(meta.label, 'SchoolFix');
  assert.equal(meta.backdrop, 'prism');
  assert.ok(meta.title.includes('SchoolFix'));

  const resumeMeta = getRouteMeta('/resume');
  assert.equal(resumeMeta.label, 'Profile Sheet');
});
