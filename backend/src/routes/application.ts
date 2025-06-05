import { Router, Request, Response } from 'express';
import { getRepository } from 'typeorm';
import { Application } from '../entity/Application';
import { User } from '../entity/User';

const router = Router();

// Get all applications
router.get('/', async (_req: Request, res: Response) => {
  const applications = await getRepository(Application).find({ relations: ['user'] });
  res.json(applications);
});

// Get application by ID
router.get('/:id', async (req: Request, res: Response) => {
  const application = await getRepository(Application).findOne({ where: { id: Number(req.params.id) }, relations: ['user'] });
  if (!application) return res.status(404).json({ message: 'Application not found' });
  res.json(application);
});

// Create new application
router.post('/', async (req: Request, res: Response) => {
  const repo = getRepository(Application);
  const userRepo = getRepository(User);
  try {
    const user = await userRepo.findOne({ where: { id: req.body.userId } });
    if (!user) return res.status(400).json({ message: 'Invalid user ID' });

    const application = repo.create({ ...req.body, user: user });
    const result = await repo.save(application);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

// Edit application
router.put('/:id', async (req: Request, res: Response) => {
  const repo = getRepository(Application);
  let application = await repo.findOne({ where: { id: Number(req.params.id) } });
  if (!application) return res.status(404).json({ message: 'Application not found' });

  const userRepo = getRepository(User);
  let user;
  if (req.body.userId) {
    user = await userRepo.findOne({ where: { id: req.body.userId } });
    if (!user) return res.status(400).json({ message: 'Invalid user ID' });
  }

  repo.merge(application, { ...req.body, user: user || application.user });

  try {
    const result = await repo.save(application);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

// Delete application
router.delete('/:id', async (req: Request, res: Response) => {
  const repo = getRepository(Application);
  const application = await repo.findOne({ where: { id: Number(req.params.id) } });
  if (!application) return res.status(404).json({ message: 'Application not found' });
  await repo.remove(application);
  res.json({ message: 'Application deleted' });
});

export default router; 