import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../config/db.js';
import { JWT_SECRET } from '../middleware/auth.js';

export function register(req, res) {
  try {
    const { name, email, password, student_id, branch, year, bio, avatar, skills, interests } = req.body;

    if (!name || !email || !password || !student_id || !branch || !year) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields.' });
    }

    // Basic university email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid university email address.' });
    }

    const existingEmail = db.prepare('SELECT id FROM users WHERE email = ?').get(email.toLowerCase());
    if (existingEmail) {
      return res.status(400).json({ success: false, message: 'A user with this email already exists.' });
    }

    const existingId = db.prepare('SELECT id FROM users WHERE student_id = ?').get(student_id.toUpperCase());
    if (existingId) {
      return res.status(400).json({ success: false, message: 'A user with this student ID already exists.' });
    }

    const password_hash = bcrypt.hashSync(password, 10);
    const defaultAvatar = avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(name)}`;
    const defaultCover = 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80';

    const insertUser = db.prepare(`
      INSERT INTO users (name, email, password_hash, student_id, branch, year, bio, avatar, cover_image, skills, interests, role)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = insertUser.run([
      name.trim(),
      email.toLowerCase().trim(),
      password_hash,
      student_id.toUpperCase().trim(),
      branch.trim(),
      year.trim(),
      bio || 'UConnect member',
      defaultAvatar,
      defaultCover,
      JSON.stringify(skills || ['Student', 'Campus']),
      JSON.stringify(interests || ['Tech', 'Networking']),
      'student'
    ]);

    const user = db.prepare('SELECT id, name, email, student_id, branch, year, bio, avatar, cover_image, skills, interests, role, created_at FROM users WHERE id = ?').get(result.lastInsertRowid);
    
    // Parse JSON arrays
    user.skills = JSON.parse(user.skills || '[]');
    user.interests = JSON.parse(user.interests || '[]');

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      success: true,
      message: 'Registration successful! Welcome to UConnect.',
      data: { user, token }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ success: false, message: 'Server error during registration.' });
  }
}

export function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    const userRecord = db.prepare('SELECT * FROM users WHERE LOWER(email) = LOWER(?)').get(email.trim());
    if (!userRecord) {
      return res.status(401).json({ success: false, message: 'Invalid credentials. User not found.' });
    }

    const isMatch = bcrypt.compareSync(password, userRecord.password_hash);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials. Incorrect password.' });
    }

    const token = jwt.sign({ id: userRecord.id, email: userRecord.email }, JWT_SECRET, { expiresIn: '7d' });

    const user = {
      id: userRecord.id,
      name: userRecord.name,
      email: userRecord.email,
      student_id: userRecord.student_id,
      branch: userRecord.branch,
      year: userRecord.year,
      bio: userRecord.bio,
      avatar: userRecord.avatar,
      cover_image: userRecord.cover_image,
      skills: JSON.parse(userRecord.skills || '[]'),
      interests: JSON.parse(userRecord.interests || '[]'),
      role: userRecord.role,
      created_at: userRecord.created_at
    };

    res.json({
      success: true,
      message: 'Logged in successfully.',
      data: { user, token }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Server error during login.' });
  }
}

export function getMe(req, res) {
  try {
    const userRecord = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
    if (!userRecord) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    const user = {
      id: userRecord.id,
      name: userRecord.name,
      email: userRecord.email,
      student_id: userRecord.student_id,
      branch: userRecord.branch,
      year: userRecord.year,
      bio: userRecord.bio,
      avatar: userRecord.avatar,
      cover_image: userRecord.cover_image,
      skills: JSON.parse(userRecord.skills || '[]'),
      interests: JSON.parse(userRecord.interests || '[]'),
      role: userRecord.role,
      created_at: userRecord.created_at
    };

    res.json({ success: true, data: user });
  } catch (error) {
    console.error('getMe error:', error);
    res.status(500).json({ success: false, message: 'Server error fetching user.' });
  }
}
