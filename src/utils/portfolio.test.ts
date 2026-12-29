import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPublicActivityGrid,
  computeLanguageStats,
  filterProjects,
  formatGitHubEventSummary,
  matchRepoToProject,
  mergeProjectOverrides,
  sanitizeExternalUrl,
  validateContactForm,
} from './portfolio';
import { INITIAL_PROJECTS } from '../data/portfolioData';
import type { GitHubEvent, GitHubRepo } from '../types/portfolio';

test('sanitizeExternalUrl allows http/https/mailto and blocks unsafe schemes', () => {
  assert.equal(sanitizeExternalUrl('https://github.com/Chinmay-Epili'), 'https://github.com/Chinmay-Epili');
  assert.equal(sanitizeExternalUrl('http://example.com'), 'http://example.com/');
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeExternalUrl('data:text/html,hi'), '');
  assert.equal(sanitizeExternalUrl('   '), '');
});

test('filterProjects narrows by category and search query', () => {
  const all = filterProjects(INITIAL_PROJECTS, 'All');
  assert.equal(all.length, 7);

  const edtech = filterProjects(INITIAL_PROJECTS, 'Web & EdTech');
  assert.equal(edtech.length, 2);

  const nova = filterProjects(INITIAL_PROJECTS, 'All', 'assistant');
  assert.equal(nova.length, 1);
  assert.equal(nova[0].id, 'nova-ai');
});

test('mergeProjectOverrides applies safe edits and strips unsafe URLs', () => {
  const merged = mergeProjectOverrides(INITIAL_PROJECTS, {
    schoolfix: {
      title: 'SchoolFix v2',
      demoUrl: 'javascript:evil()',
      repoUrl: 'https://github.com/Chinmay-Epili/schoolfix',
    },
  });
  const schoolfix = merged.find((p) => p.id === 'schoolfix');
  assert.ok(schoolfix);
  assert.equal(schoolfix.title, 'SchoolFix v2');
  assert.equal(schoolfix.demoUrl, '');
  assert.equal(schoolfix.repoUrl, 'https://github.com/Chinmay-Epili/schoolfix');
});

test('matchRepoToProject matches genuine GitHub repo names without fabricating URLs', () => {
  const repos: GitHubRepo[] = [
    {
      id: 1,
      name: 'Science-10-by-Chinmay',
      full_name: 'Chinmay-Epili/Science-10-by-Chinmay',
      description: 'Class 10 resources',
      html_url: 'https://github.com/Chinmay-Epili/Science-10-by-Chinmay',
      homepage: null,
      language: 'JavaScript',
      stargazers_count: 2,
      forks_count: 0,
      updated_at: '2026-01-01T00:00:00Z',
      pushed_at: '2026-01-01T00:00:00Z',
      fork: false,
    },
    {
      id: 2,
      name: 'CampusDesk',
      full_name: 'Chinmay-Epili/CampusDesk',
      description: 'SchoolFix — A student voice portal for issue resolution.',
      html_url: 'https://github.com/Chinmay-Epili/CampusDesk',
      homepage: null,
      language: 'CSS',
      stargazers_count: 1,
      forks_count: 0,
      updated_at: '2026-01-01T00:00:00Z',
      pushed_at: '2026-01-01T00:00:00Z',
      fork: false,
    },
  ];
  const matched = matchRepoToProject(INITIAL_PROJECTS[0], repos);
  assert.equal(matched?.name, 'Science-10-by-Chinmay');
  const schoolfixMatch = matchRepoToProject(INITIAL_PROJECTS[1], repos);
  assert.equal(schoolfixMatch?.name, 'CampusDesk');
  const unmatched = matchRepoToProject(INITIAL_PROJECTS[5], repos);
  assert.equal(unmatched, undefined);
});

test('validateContactForm rejects invalid inputs and accepts valid submission', () => {
  const bad = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.subject);
  assert.ok(bad.errors.message);

  const good = validateContactForm({
    name: 'Alex Rivera',
    email: 'alex@example.com',
    subject: 'Hackathon Collaboration',
    message: 'Would love to collaborate on a web app project together.',
  });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
});

test('computeLanguageStats aggregates real languages accurately', () => {
  const makeRepo = (id: number, language: string | null): GitHubRepo => ({
    id,
    name: `repo-${id}`,
    full_name: `u/repo-${id}`,
    description: null,
    html_url: `https://github.com/u/repo-${id}`,
    homepage: null,
    language,
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
    pushed_at: '2026-01-01T00:00:00Z',
    fork: false,
  });
  const stats = computeLanguageStats([
    makeRepo(1, 'TypeScript'),
    makeRepo(2, 'TypeScript'),
    makeRepo(3, 'Python'),
    makeRepo(4, null),
  ]);
  assert.equal(stats[0].language, 'TypeScript');
  assert.equal(stats[0].count, 2);
  assert.equal(stats[0].percentage, 67);
  assert.equal(stats[1].language, 'Python');
  assert.equal(stats[1].percentage, 33);
});

test('buildPublicActivityGrid maps real events to UTC dates cleanly', () => {
  const events: GitHubEvent[] = [
    {
      id: 'e1',
      type: 'PushEvent',
      repo: { name: 'Chinmay-Epili/test', url: '' },
      created_at: '2026-12-28T10:00:00Z',
      payload: { commits: [{ message: 'init' }, { message: 'polish' }] },
    },
  ];
  const grid = buildPublicActivityGrid(events, new Date('2026-12-29T00:00:00Z'), 7);
  assert.equal(grid.length, 7);
  const yesterday = grid.find((cell) => cell.dateKey === '2026-12-28');
  assert.equal(yesterday?.count, 1);
  assert.equal(yesterday?.level, 1);
  assert.equal(formatGitHubEventSummary(events[0]), 'Pushed 2 commits');
});
