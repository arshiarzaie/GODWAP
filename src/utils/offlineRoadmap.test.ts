import assert from 'node:assert/strict';
import test from 'node:test';
import { buildOfflineRoadmap, detectRoadmapDomain } from './offlineRoadmap';

test('detectRoadmapDomain identifies key developer learning domains in English and Persian', () => {
  assert.equal(detectRoadmapDomain('Learn Flutter mobile apps in 6 weeks'), 'mobile');
  assert.equal(detectRoadmapDomain('می‌خواهم بک‌اند با Go یاد بگیرم'), 'go');
  assert.equal(detectRoadmapDomain('Systems programming with Rust and Cargo'), 'rust');
  assert.equal(detectRoadmapDomain('Data analytics with SQL and Pandas'), 'data');
  assert.equal(detectRoadmapDomain('Build modern React and TypeScript web apps'), 'web');
  assert.equal(detectRoadmapDomain('Python automation scripting'), 'python');
  assert.equal(detectRoadmapDomain('Docker and Linux DevOps'), 'security');
  assert.equal(detectRoadmapDomain('Indie game dev with Godot'), 'game');
  assert.equal(detectRoadmapDomain('Learn something completely novel'), 'general');
});

test('buildOfflineRoadmap returns a valid 6-week localized CompassTrack with unique IDs', () => {
  const enTrack = buildOfflineRoadmap('Learn Flutter mobile apps', 'en');
  assert.ok(enTrack.id.startsWith('custom-offline-'));
  assert.equal(enTrack.label, 'Mobile');
  assert.equal(enTrack.milestones.length, 6);
  assert.deepEqual(
    enTrack.milestones.map((m) => m.week),
    [1, 2, 3, 4, 5, 6],
  );
  assert.equal(new Set(enTrack.milestones.map((m) => m.id)).size, 6);
  assert.ok(enTrack.milestones.every((m) => m.xp > 0 && m.title.length > 0 && m.miniProject.length > 0));
  assert.ok(enTrack.tagline.includes('Learn Flutter mobile apps'));

  const faTrack = buildOfflineRoadmap('بک‌اند با Go', 'fa');
  assert.equal(faTrack.label, 'بک‌اند با Go');
  assert.equal(faTrack.milestones.length, 6);
  assert.ok(faTrack.tagline.includes('بک‌اند با Go'));

  const generic = buildOfflineRoadmap('Quantum Origami Design', 'en');
  assert.equal(generic.milestones.length, 6);
  assert.ok(generic.label.length > 0);
});
