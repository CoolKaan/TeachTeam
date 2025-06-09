import { Router, Request, Response } from 'express';
import { getRepository, In, Like } from 'typeorm';
import { Application } from '../entity/Application';
import { User } from '../entity/User';
import { Course } from '../entity/Course';

const router = Router();

// Get all applications with advanced filtering and sorting
router.get('/', async (req: Request, res: Response) => {
  const applicationsRepo = getRepository(Application);
  const userRepo = getRepository(User);

  const { lecturerId, candidateName, sessionType, availability, skill, sortBy, sortOrder } = req.query;

  try {
    const query = applicationsRepo.createQueryBuilder('application')
      .leftJoinAndSelect('application.user', 'user'); // Join user for candidateName filter

    // --- Filtering --- 
    if (lecturerId) {
      const lecturer = await userRepo.findOne({ 
        where: { id: Number(lecturerId), role: 'lecture' }, 
        relations: ['lecturerCourses'],
      });

      if (!lecturer) {
        return res.status(404).json({ message: 'Lecturer not found' });
      }

      const assignedCourseCodes = lecturer.lecturerCourses?.map(course => course.code) || [];

      if (assignedCourseCodes.length === 0) {
        return res.json([]); // No courses assigned, so no applications to show
      }
      query.andWhere('application.courseCode IN (:...courseCodes)', { courseCodes: assignedCourseCodes });
    }

    if (candidateName) {
      query.andWhere('user.name LIKE :candidateName', { candidateName: `%${candidateName}%` });
    }

    if (sessionType) { // 'role' in Application entity
      query.andWhere('application.role = :sessionType', { sessionType });
    }

    if (availability) {
      query.andWhere('application.availability = :availability', { availability });
    }

    if (skill) {
      // For JSON column 'skills', using JSON_CONTAINS for exact string match within the array (MySQL specific)
      // If partial matching within skills is needed, or for other databases, this logic needs adjustment.
      query.andWhere('JSON_CONTAINS(application.skills, JSON_QUOTE(:skillParam))', { skillParam: skill });
    }

    // --- Sorting --- 
    if (sortBy) {
      const order: "ASC" | "DESC" = (sortOrder as string)?.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

      switch (sortBy) {
        case 'courseName':
          query.orderBy('application.courseCode', order);
          break;
        case 'availability':
          query.orderBy('application.availability', order);
          break;
        case 'candidateName':
          query.orderBy('user.name', order); // Sort by joined user's name
          break;
        default:
          query.orderBy('application.id', 'ASC'); // Default sort if sortBy is invalid
          break;
      }
    } else {
      query.orderBy('application.id', 'ASC'); // Default sorting
    }

    const applications = await query.getMany();
    res.json(applications);

  } catch (err: any) {
    console.error("Error fetching applications:", err);
    res.status(500).json({ message: err.message });
  }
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
    // Basic validation
    const { userId, qualifications, expertise, courseCode, role, availability, academicCredentials, skills, previousRoles } = req.body;
    if (!userId || !qualifications || !expertise || !courseCode || !role || !availability || !academicCredentials) {
      return res.status(400).json({ message: 'Missing required application fields' });
    }
    if (!['Tutor', 'Lab Assistant'].includes(role)) {
      return res.status(400).json({ message: 'Invalid value for role' });
    }
    if (!['Full-Time', 'Part-Time'].includes(availability)) {
      return res.status(400).json({ message: 'Invalid value for availability' });
    }

    const user = await userRepo.findOne({ where: { id: userId } });
    if (!user) return res.status(400).json({ message: 'Invalid user ID' });

    const application = repo.create({ 
      user, 
      qualifications,
      expertise,
      submittedAt: new Date(), // Set submittedAt on creation
      courseCode,
      role,
      availability,
      academicCredentials,
      skills: skills || [], // Ensure skills is an array
      previousRoles: previousRoles || [], // Ensure previousRoles is an array
      rank: req.body.rank, // Optional
      lecturerComment: req.body.lecturerComment // Optional
    });
    const result = await repo.save(application);
    res.status(201).json(result);
  } catch (err: any) {
    console.error("Error creating application:", err);
    res.status(400).json({ message: err.message });
  }
});

// Edit application
router.put('/:id', async (req: Request, res: Response) => {
  const repo = getRepository(Application);
  let application = await repo.findOne({ where: { id: Number(req.params.id) } });
  if (!application) return res.status(404).json({ message: 'Application not found' });

  const userRepo = getRepository(User);
  const { userId, qualifications, expertise, courseCode, role, availability, academicCredentials, skills, previousRoles, rank, lecturerComment } = req.body;

  // Basic validation for update fields
  if (role && !['Tutor', 'Lab Assistant'].includes(role)) {
    return res.status(400).json({ message: 'Invalid value for role' });
  }
  if (availability && !['Full-Time', 'Part-Time'].includes(availability)) {
    return res.status(400).json({ message: 'Invalid value for availability' });
  }

  let user;
  if (userId) {
    user = await userRepo.findOne({ where: { id: userId } });
    if (!user) return res.status(400).json({ message: 'Invalid user ID' });
  }

  // Merge updated fields, ensuring skills and previousRoles are arrays if provided
  repo.merge(application, {
    user: user || application.user,
    qualifications: qualifications ?? application.qualifications,
    expertise: expertise ?? application.expertise,
    courseCode: courseCode ?? application.courseCode,
    role: role ?? application.role,
    availability: availability ?? application.availability,
    academicCredentials: academicCredentials ?? application.academicCredentials,
    skills: skills !== undefined ? skills : application.skills, 
    previousRoles: previousRoles !== undefined ? previousRoles : application.previousRoles,
    rank: rank !== undefined ? rank : application.rank,
    lecturerComment: lecturerComment !== undefined ? lecturerComment : application.lecturerComment,
  });

  try {
    const result = await repo.save(application);
    res.json(result);
  } catch (err: any) {
    console.error("Error updating application:", err);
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