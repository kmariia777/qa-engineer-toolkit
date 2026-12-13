// Thu — API setup and cleanup in beforeEach / afterEach
// Why: UI tests that depend on data created by earlier tests are flaky.
// Create fresh data via API, use it in the UI, delete it after — every time.
//
// Uses the public jsonplaceholder API so this runs as-is.
// Swap in your own app's API endpoints and auth.

import { test, expect } from '@playwright/test';

test.describe('post workflow', () => {
  let postId: number;

  test.beforeEach(async ({ request }) => {
    // Setup: create fresh data via API, not through the UI
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: { title: 'qa-setup', body: 'created for this test only', userId: 1 },
    });
    expect(response.ok()).toBeTruthy();

    const post = await response.json();
    postId = post.id;
  });

  test.afterEach(async ({ request }) => {
    // Cleanup: runs even if the test fails, so no junk piles up
    if (postId) {
      await request.delete(`https://jsonplaceholder.typicode.com/posts/${postId}`);
    }
  });

  test('created post is retrievable', async ({ request }) => {
    const response = await request.get(`https://jsonplaceholder.typicode.com/posts/${postId}`);
    expect(response.ok()).toBeTruthy();

    const post = await response.json();
    expect(post.title).toBe('qa-setup');
  });

  test('created post has the expected user', async ({ request }) => {
    const response = await request.get(`https://jsonplaceholder.typicode.com/posts/${postId}`);
    const post = await response.json();
    expect(post.userId).toBe(1);
  });
});
