import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createReelItem,
  detectReelPlatform,
  extractYouTubeVideoId,
  getYouTubeThumbnailUrl,
} from './media';

test('extractYouTubeVideoId parses watch, shorts, youtu.be, and embed URLs safely', () => {
  assert.equal(extractYouTubeVideoId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(extractYouTubeVideoId('https://youtube.com/shorts/abc123XYZ_-'), 'abc123XYZ_-');
  assert.equal(extractYouTubeVideoId('https://youtu.be/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(extractYouTubeVideoId('https://www.youtube.com/embed/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(extractYouTubeVideoId('javascript:alert(1)'), null);
  assert.equal(extractYouTubeVideoId('https://instagram.com/reel/abc'), null);
});

test('detectReelPlatform classifies YouTube, Instagram, and Other URLs', () => {
  assert.equal(detectReelPlatform('https://youtu.be/abc123'), 'YouTube');
  assert.equal(detectReelPlatform('https://www.instagram.com/reel/xyz/'), 'Instagram');
  assert.equal(detectReelPlatform('https://example.com/video'), 'Other');
});

test('createReelItem sanitizes URLs and builds clean thumbnail path', () => {
  const item = createReelItem({
    title: 'Editing Breakdown',
    url: 'https://youtube.com/shorts/abc123XYZ',
    note: 'Pacing and sound cuts.',
  });
  assert.equal(item.platform, 'YouTube');
  assert.equal(item.isSample, false);
  assert.equal(getYouTubeThumbnailUrl('abc123XYZ'), 'https://i.ytimg.com/vi/abc123XYZ/hqdefault.jpg');
});
