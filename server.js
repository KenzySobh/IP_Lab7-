const express = require('express');
const app = express();

app.use(express.json());

// In-memory database
let posts = [];
let currentId = 1;

/**
 * 1. CREATE POST
 */
app.post('/posts', (req, res) => {
  const { username, content } = req.body;

  if (!username || !content) {
    return res.status(400).json({ message: "username and content are required" });
  }

  const newPost = {
    id: currentId++,
    username,
    content
  };

  posts.push(newPost);
  res.status(201).json(newPost);
});

/**
 * 2. GET ALL POSTS
 */
app.get('/posts', (req, res) => {
  res.json(posts);
});

/**
 * 3. GET POST BY ID
 */
app.get('/posts/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const post = posts.find(p => p.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.json(post);
});

/**
 * 4. UPDATE POST
 */
app.put('/posts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { content } = req.body;

  const post = posts.find(p => p.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  post.content = content || post.content;

  res.json(post);
});

/**
 * 5. DELETE POST
 */
app.delete('/posts/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const index = posts.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Post not found" });
  }

  posts.splice(index, 1);

  res.json({ message: "Post deleted successfully" });
});

/**
 * START SERVER
 */
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});