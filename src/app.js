import express from 'express';

export function createApp() {
  const app = express();
  app.use(express.json());
  const posts = [];
  let nextId = 1;
  const findPost = id => posts.find(post => post.id === Number(id));
  const validText = value => typeof value === 'string' && value.trim().length > 0;

  app.get('/', (_req, res) => res.json({ name: 'Mini Twitter API', endpoints: ['/posts', '/posts/:id', '/posts/:id/comments', '/posts/:id/like'] }));
  app.get('/posts', (_req, res) => res.json(posts));
  app.post('/posts', (req, res) => {
    if (!validText(req.body?.title) || !validText(req.body?.content)) return res.status(400).json({ error: 'title and content are required' });
    const post = { id: nextId++, title: req.body.title.trim(), content: req.body.content.trim(), likes: 0, comments: [] };
    posts.push(post);
    res.status(201).json(post);
  });
  app.get('/posts/:id', (req, res) => {
    const post = findPost(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  });
  app.put('/posts/:id', (req, res) => {
    const post = findPost(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    if (!validText(req.body?.title) || !validText(req.body?.content)) return res.status(400).json({ error: 'title and content are required' });
    post.title = req.body.title.trim(); post.content = req.body.content.trim();
    res.json(post);
  });
  app.patch('/posts/:id', (req, res) => {
    const post = findPost(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    for (const field of ['title', 'content']) if (field in (req.body || {})) {
      if (!validText(req.body[field])) return res.status(400).json({ error: `${field} must be nonempty text` });
      post[field] = req.body[field].trim();
    }
    res.json(post);
  });
  app.delete('/posts/:id', (req, res) => {
    const index = posts.findIndex(post => post.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Post not found' });
    posts.splice(index, 1);
    res.status(204).end();
  });
  app.get('/posts/:id/comments', (req, res) => {
    const post = findPost(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post.comments);
  });
  app.post('/posts/:id/comments', (req, res) => {
    const post = findPost(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    if (!validText(req.body?.content)) return res.status(400).json({ error: 'content is required' });
    const comment = { id: nextId++, content: req.body.content.trim() };
    post.comments.push(comment);
    res.status(201).json(comment);
  });
  app.delete('/posts/:id/comments/:commentId', (req, res) => {
    const post = findPost(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    const index = post.comments.findIndex(comment => comment.id === Number(req.params.commentId));
    if (index === -1) return res.status(404).json({ error: 'Comment not found' });
    post.comments.splice(index, 1);
    res.status(204).end();
  });
  app.post('/posts/:id/like', (req, res) => {
    const post = findPost(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    post.likes += 1;
    res.json({ likes: post.likes });
  });
  app.use((_req, res) => res.status(404).json({ error: 'Route not found' }));
  return app;
}
