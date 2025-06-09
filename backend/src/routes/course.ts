import { Router, Request, Response } from 'express';
import { getRepository } from 'typeorm';
import { Course } from '../entity/Course';
import { User } from '../entity/User';

const router = Router();

// Create a new Course
router.post('/', async (req: Request, res: Response) => {
  const repo = getRepository(Course);
  try {
    const course = repo.create(req.body);
    const result = await repo.save(course);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

// Get all Courses
router.get('/', async (_req: Request, res: Response) => {
  const courses = await getRepository(Course).find();
  res.json(courses);
});

// Assign a Course to a Lecturer
router.post('/:courseId/assign/:userId', async (req: Request, res: Response) => {
  const courseRepo = getRepository(Course);
  const userRepo = getRepository(User);
  const { courseId, userId } = req.params;

  try {
    const course = await courseRepo.findOne({ where: { id: Number(courseId) }, relations: ['lecturers'] });
    const user = await userRepo.findOne({ where: { id: Number(userId), role: 'lecture' }, relations: ['lecturerCourses'] });

    if (!course) return res.status(404).json({ message: 'Course not found' });
    if (!user) return res.status(404).json({ message: 'Lecturer (User) not found or not a lecturer' });

    // Ensure lecturers array is initialized
    if (!course.lecturers) course.lecturers = [];
    if (!user.lecturerCourses) user.lecturerCourses = [];

    // Check if already assigned
    const isAlreadyAssigned = course.lecturers.some(l => l.id === user.id);
    if (isAlreadyAssigned) {
      return res.status(409).json({ message: 'Course already assigned to this lecturer' });
    }

    course.lecturers.push(user);
    user.lecturerCourses.push(course);
    await courseRepo.save(course);
    await userRepo.save(user);

    res.json({ message: 'Course assigned successfully' });
  } catch (err: any) {
    console.error("Error assigning course:", err);
    res.status(500).json({ message: err.message });
  }
});

// Get Courses assigned to a specific Lecturer
router.get('/by-lecturer/:userId', async (req: Request, res: Response) => {
  const userRepo = getRepository(User);
  const { userId } = req.params;

  try {
    const user = await userRepo.findOne({ where: { id: Number(userId), role: 'lecture' }, relations: ['lecturerCourses'] });
    if (!user) return res.status(404).json({ message: 'Lecturer not found' });
    res.json(user.lecturerCourses);
  } catch (err: any) {
    console.error("Error fetching courses for lecturer:", err);
    res.status(500).json({ message: err.message });
  }
});

export default router; 