import express from 'express';
import Post from '../models/Post.js';
import isAuth from '../middleware/isAuth.js';

const router = express.Router();

router.post('/', isAuth, async (req, res) => {
  const post = await Post.create(req.body);
  res.json(post);
});

router.put('/:id', isAuth, async (req, res) => {
  const post = await Post.findByPk(req.params.id);
  await post.update(req.body);
  res.json(post);
});

router.delete('/:id', isAuth, async (req, res) => {
  await Post.destroy({ where: { id: req.params.id }});
  res.json({ message: "Post eliminado" });
});

export default router;
