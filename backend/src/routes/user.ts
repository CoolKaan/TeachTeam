import { Router } from 'express';
import { getRepository } from 'typeorm';
import { User } from '../entity/User';

const router = Router();

// Get all users
router.get('/', async (_req, res) => {
  const users = await getRepository(User).find();
  res.json(users);
});

// Get user by ID
router.get('/:id', async (req, res) => {
  const user = await getRepository(User).findOne({ where: { id: Number(req.params.id) } });
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// Create new user
router.post('/', async (req, res) => {
  const repo = getRepository(User);
  console.log("Signup attempt:", req.body); //Log input

  try {
    const user = repo.create(req.body);
    const result = await repo.save(user);
    console.log("Signup success:", result); //Log result
    res.status(201).json(result);
  } catch (err: any) {
    console.error("Signup error:", err); //Log error
    res.status(400).json({ message: err.message });
  }
});

// Edit user
router.put('/:id', async (req, res) => {
  const repo = getRepository(User);
  let user = await repo.findOne({ where: { id: Number(req.params.id) } });
  if (!user) return res.status(404).json({ message: 'User not found' });
  repo.merge(user, req.body);
  try {
    const result = await repo.save(user);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

// Delete user
router.delete('/:id', async (req, res) => {
  const repo = getRepository(User);
  const user = await repo.findOne({ where: { id: Number(req.params.id) } });
  if (!user) return res.status(404).json({ message: 'User not found' });
  await repo.remove(user);
  res.json({ message: 'User deleted' });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  console.log("Login attempt:", { email, password });

  try {
    const user = await getRepository(User).findOne({ where: { email, password } });

    if (!user) {
      console.log("Login failed: No matching user found");
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    console.log("Login successful:", user);
    res.json(user);
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: 'Server error during login' });
  }
});


export default router; 