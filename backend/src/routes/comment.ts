import { Router, Request, Response } from 'express';
import { getRepository } from 'typeorm';
import { Comment } from '../entity/Comment';
import { User } from '../entity/User';

const router = Router();

// Get all comments
router.get('/', async (_req: Request, res: Response) => {
  const comments = await getRepository(Comment).find({ relations: ['lecturer'] });
  res.json(comments);
});

// Get comment by ID
router.get('/:id', async (req: Request, res: Response) => {
  const comment = await getRepository(Comment).findOne({ where: { id: Number(req.params.id) }, relations: ['lecturer'] });
  if (!comment) return res.status(404).json({ message: 'Comment not found' });
  res.json(comment);
});

// Create new comment
router.post('/', async (req: Request, res: Response) => {
  const repo = getRepository(Comment);
  const userRepo = getRepository(User);
  try {
    const lecturer = await userRepo.findOne({ where: { id: req.body.lecturerId } });
    if (!lecturer) return res.status(400).json({ message: 'Invalid lecturer ID' });

    const comment = repo.create({ ...req.body, lecturer: lecturer });
    const result = await repo.save(comment);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

// Edit comment
router.put('/:id', async (req: Request, res: Response) => {
  const repo = getRepository(Comment);
  let comment = await repo.findOne({ where: { id: Number(req.params.id) } });
  if (!comment) return res.status(404).json({ message: 'Comment not found' });

  const userRepo = getRepository(User);
  let lecturer;
  if (req.body.lecturerId) {
    lecturer = await userRepo.findOne({ where: { id: req.body.lecturerId } });
    if (!lecturer) return res.status(400).json({ message: 'Invalid lecturer ID' });
  }

  repo.merge(comment, { ...req.body, lecturer: lecturer || comment.lecturer });

  try {
    const result = await repo.save(comment);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

// Delete comment
router.delete('/:id', async (req: Request, res: Response) => {
  const repo = getRepository(Comment);
  const comment = await repo.findOne({ where: { id: Number(req.params.id) } });
  if (!comment) return res.status(404).json({ message: 'Comment not found' });
  await repo.remove(comment);
  res.json({ message: 'Comment deleted' });
});

export default router; 