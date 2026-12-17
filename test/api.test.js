import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

test('post lifecycle, comments, likes, and validation', async () => {
  const server = createApp().listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;
  const request = async (path, method = 'GET', data) => {
    const response = await fetch(base + path, { method, headers: data ? { 'Content-Type': 'application/json' } : {}, body: data ? JSON.stringify(data) : undefined });
    return { status: response.status, data: response.status === 204 ? null : await response.json() };
  };
  try {
    assert.equal((await request('/posts')).data.length, 0);
    assert.equal((await request('/posts', 'POST', { title: '' })).status, 400);
    const created = await request('/posts', 'POST', { title: 'First post', content: 'Hello' });
    assert.equal(created.status, 201);
    const id = created.data.id;
    assert.equal((await request(`/posts/${id}`)).data.title, 'First post');
    assert.equal((await request(`/posts/${id}`, 'PATCH', { title: 'Edited' })).data.title, 'Edited');
    assert.equal((await request(`/posts/${id}/like`, 'POST')).data.likes, 1);
    const comment = await request(`/posts/${id}/comments`, 'POST', { content: 'Nice!' });
    assert.equal(comment.status, 201);
    assert.equal((await request(`/posts/${id}/comments`)).data.length, 1);
    assert.equal((await request(`/posts/${id}/comments/${comment.data.id}`, 'DELETE')).status, 204);
    assert.equal((await request(`/posts/${id}`, 'DELETE')).status, 204);
    assert.equal((await request(`/posts/${id}`)).status, 404);
  } finally { server.close(); }
});
