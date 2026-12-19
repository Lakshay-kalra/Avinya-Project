import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../config/db.js';
import { isMysqlConfigured, insertUserInMysql } from '../config/mysql.js';
import { JWT_SECRET } from '../middleware/auth.js';
import { generateAndSaveOTP, verifyEmailOTP, isEmailVerified } from '../services/otpService.js';
import { enrichUserAcademic } from '../utils/academic.js';

const UNIVERSITY_EMAIL_DOMAIN = process.env.UNIVERSITY_EMAIL_DOMAIN || 'chitkara.edu.in';

/**
 * Validate password complexity:
 * Minimum 8 characters, >= 1 uppercase, >= 1 lowercase, >= 1 digit, >= 1 special char
 */
function validatePasswordComplexity(password) {
  if (!password || password.length < 8) {
    return { valid: false, message: 'Password must be at least 8 characters long.' };
  }
  if (!/[A-Z]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one uppercase letter.' };
  }
  if (!/[a-z]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one lowercase letter.' };
  }
  if (!/[0-9]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one number.' };
  }
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one special character (!@#$%^&*...)' };
  }
  return { valid: true };
}

/**
 * Validate university email domain
 */
function validateUniversityEmail(email) {
  if (!email || !email.includes('@')) return false;
  const parts = email.toLowerCase().trim().split('@');
  if (parts.length !== 2) return false;
  const domain = parts[1];

  // Configured domain check (allows configured domain or univ.edu for demo test accounts)
  const allowedDomains = [
    UNIVERSITY_EMAIL_DOMAIN.toLowerCase(),
    'university.edu',
    'univ.edu',
    'chitkara.edu.in'
  ];

  return allowedDomains.some(d => domain === d || domain.endsWith(`.${d}`));
}

/**
 * Format user record for API response
 */
function formatUserResponse(userRecord) {
  if (!userRecord) return null;
  const enriched = enrichUserAcademic(userRecord);
  return {
    id: enriched.id,
    name: enriched.name || enriched.full_name,
    full_name: enriched.name || enriched.full_name,
    email: enriched.email,
    university_email: enriched.email,
    personal_email: enriched.personal_email || '',
    student_id: enriched.student_id || enriched.roll_number,
    roll_number: enriched.student_id || enriched.roll_number,
    phone_number: enriched.phone_number || '',
    branch: enriched.branch,
    year: enriched.year,
    semester: enriched.semester || '',
    semester_num: enriched.semester_num,
    is_senior: enriched.is_senior,
    is_verified_student: enriched.is_verified_student,
    profile_completed: enriched.profile_completed,
    bio: enriched.bio || 'UConnect member',
    avatar: enriched.avatar,
    cover_image: enriched.cover_image,
    skills: enriched.skills,
    interests: enriched.interests,
    academic_interests: enriched.academic_interests,
    completed_subjects: enriched.completed_subjects,
    expertise_subjects: enriched.expertise_subjects,
    role: enriched.role || 'student',
    email_verified: Boolean(enriched.email_verified),
    created_at: enriched.created_at
  };
}

/**
 * POST /api/auth/send-otp
 * Send 6-digit OTP verification code to personal email
 */
export function sendOTP(req, res) {
  try {
    const { email, type = 'registration' } = req.body;

    if (!email || !email.includes('@')) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.'
      });
    }

    const cleanEmail = email.toLowerCase().trim();

    // If type is registration, verify email isn't already used as personal_email if unique
    if (type === 'registration') {
      const existingUser = db.prepare('SELECT id FROM users WHERE LOWER(email) = ? OR LOWER(personal_email) = ?').get(cleanEmail, cleanEmail);
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'An account is already associated with this email.'
        });
      }
    }

    const { rawOtp, expiresInMinutes, expiresAt } = generateAndSaveOTP(cleanEmail);

    res.json({
      success: true,
      message: `A 6-digit verification code has been dispatched to ${cleanEmail}.`,
      data: {
        email: cleanEmail,
        expiresInMinutes,
        expiresAt,
        // Included in development for testing convenience
        ...(process.env.NODE_ENV !== 'production' ? { dev_otp: rawOtp } : {})
      }
    });
  } catch (error) {
    console.error('sendOTP error:', error);
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to dispatch verification code.'
    });
  }
}

/**
 * POST /api/auth/verify-otp
 * Verify submitted 6-digit OTP
 */
export function verifyOTP(req, res) {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: 'Email and 6-digit verification code are required.'
      });
    }

    const result = verifyEmailOTP(email, otp);
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: result.message
      });
    }

    res.json({
      success: true,
      message: 'Email successfully verified.',
      data: { email: email.toLowerCase().trim(), verified: true }
    });
  } catch (error) {
    console.error('verifyOTP error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during OTP verification.'
    });
  }
}

/**
 * POST /api/auth/register
 * Multi-step student registration
 */
export async function register(req, res) {
  try {
    const studentName = (req.body.name || req.body.full_name || req.body.fullName || '').trim();
    const studentRoll = (req.body.roll_number || req.body.student_id || req.body.rollNumber || req.body.studentId || '').toUpperCase().trim();
    const uEmail = (req.body.university_email || req.body.universityEmail || req.body.email || '').toLowerCase().trim();
    const pEmail = (req.body.personal_email || req.body.personalEmail || '').toLowerCase().trim();
    const phone = (req.body.phone_number || req.body.phoneNumber || '').trim();
    const studentBranch = (req.body.branch || '').trim();
    const studentYear = (req.body.year || '').trim();
    const studentSemester = (req.body.semester || '').trim();
    const password = req.body.password;
    const otp = req.body.otp;
    const avatar = req.body.avatar;
    const bio = req.body.bio;
    const skills = req.body.skills;
    const interests = req.body.interests;

    // Required fields check
    if (!studentName || !studentRoll || !uEmail || !studentBranch || !studentYear || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please complete all required fields (Name, Roll Number, University Email, Branch, Year, Password).'
      });
    }

    // University Email format and domain validation
    if (!validateUniversityEmail(uEmail)) {
      return res.status(400).json({
        success: false,
        message: `University email must belong to the approved domain (@${UNIVERSITY_EMAIL_DOMAIN}).`
      });
    }

    // Personal email must differ from university email if provided
    if (pEmail && pEmail === uEmail) {
      return res.status(400).json({
        success: false,
        message: 'Personal email must be different from your university email.'
      });
    }

    // Password strength check
    const passwordCheck = validatePasswordComplexity(password);
    if (!passwordCheck.valid) {
      return res.status(400).json({
        success: false,
        message: passwordCheck.message
      });
    }

    // Check duplicate university email
    const existingEmail = db.prepare('SELECT id FROM users WHERE LOWER(email) = ?').get(uEmail);
    if (existingEmail) {
      return res.status(400).json({
        success: false,
        message: 'An account is already registered with this university email.'
      });
    }

    // Check duplicate roll number
    const existingRoll = db.prepare('SELECT id FROM users WHERE student_id = ? OR roll_number = ?').get(studentRoll, studentRoll);
    if (existingRoll) {
      return res.status(400).json({
        success: false,
        message: 'This university roll number is already registered.'
      });
    }

    // OTP verification check if personal email was provided
    if (pEmail) {
      if (otp) {
        const otpResult = verifyEmailOTP(pEmail, otp);
        if (!otpResult.success) {
          return res.status(400).json({ success: false, message: otpResult.message });
        }
      } else {
        const isVerified = isEmailVerified(pEmail);
        if (!isVerified) {
          return res.status(400).json({
            success: false,
            message: 'Please verify your personal email with the 6-digit OTP code before completing registration.'
          });
        }
      }
    }

    // Hash password with bcrypt
    const password_hash = bcrypt.hashSync(password, 10);
    const defaultAvatar = avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(studentName)}`;
    const defaultCover = 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80';

    const defaultSkills = skills || ['Student', 'Campus'];
    const defaultInterests = interests || ['Tech', 'Networking', 'Campus Life'];
    const defaultBio = bio || 'AVINIQ community member';

    const insertUser = db.prepare(`
      INSERT INTO users (
        name, email, password_hash, student_id, roll_number,
        personal_email, phone_number, branch, year, semester,
        bio, avatar, cover_image, skills, interests, role, email_verified
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);

    const result = insertUser.run([
      studentName,
      uEmail,
      password_hash,
      studentRoll,
      studentRoll,
      pEmail || null,
      phone || null,
      studentBranch,
      studentYear,
      studentSemester || null,
      defaultBio,
      defaultAvatar,
      defaultCover,
      JSON.stringify(defaultSkills),
      JSON.stringify(defaultInterests),
      'student'
    ]);

    if (!result || result.changes < 1) {
      throw new Error('User INSERT failed to persist in local database.');
    }

    const createdRecord = db.prepare('SELECT * FROM users WHERE LOWER(email) = ?').get(uEmail);
    if (!createdRecord) {
      throw new Error('User record could not be verified after INSERT.');
    }

    if (isMysqlConfigured()) {
      try {
        await insertUserInMysql({
          name: studentName,
          email: uEmail,
          password_hash,
          student_id: studentRoll,
          roll_number: studentRoll,
          personal_email: pEmail || null,
          phone_number: phone || null,
          branch: studentBranch,
          year: studentYear,
          semester: studentSemester || null,
          bio: defaultBio,
          avatar: defaultAvatar,
          cover_image: defaultCover,
          skills: defaultSkills,
          interests: defaultInterests,
          role: 'student',
          email_verified: 1,
        });
      } catch (mysqlErr) {
        // Keep SQLite and MySQL consistent if MySQL insert fails
        db.prepare('DELETE FROM users WHERE id = ?').run(createdRecord.id);
        console.error('MySQL register INSERT error:', mysqlErr.code || mysqlErr.message);
        return res.status(500).json({
          success: false,
          message: `Failed to save user in MySQL (${process.env.DB_NAME}): ${mysqlErr.code || mysqlErr.message}`
        });
      }
    }

    const user = formatUserResponse(createdRecord);

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      success: true,
      message: 'Account created successfully! Welcome to AVINIQ.',
      data: { user, token }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during registration. Please try again.'
    });
  }
}

/**
 * POST /api/auth/login
 * University student login
 */
export function login(req, res) {
  try {
    const { email, password, remember_me } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'University email (or roll number) and password are required.'
      });
    }

    const inputIdentifier = email.trim();

    // Query user by email or student ID / roll number
    const userRecord = db.prepare(`
      SELECT * FROM users 
      WHERE LOWER(email) = LOWER(?) 
         OR UPPER(student_id) = UPPER(?) 
         OR UPPER(roll_number) = UPPER(?)
    `).get(inputIdentifier, inputIdentifier, inputIdentifier);

    if (!userRecord) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. No account found with this university email or roll number.'
      });
    }

    const isMatch = bcrypt.compareSync(password, userRecord.password_hash);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. Incorrect password.'
      });
    }

    const tokenExpiry = remember_me ? '30d' : '7d';
    const token = jwt.sign({ id: userRecord.id, email: userRecord.email }, JWT_SECRET, { expiresIn: tokenExpiry });
    const user = formatUserResponse(userRecord);

    res.json({
      success: true,
      message: 'Welcome back to UConnect!',
      data: { user, token }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login. Please try again.'
    });
  }
}

/**
 * POST /api/auth/forgot-password
 * Initiate password recovery without user enumeration
 */
export function forgotPassword(req, res) {
  try {
    const { email } = req.body;

    if (!email || !email.includes('@')) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.'
      });
    }

    const cleanEmail = email.toLowerCase().trim();
    const userRecord = db.prepare(`
      SELECT id, email, personal_email FROM users 
      WHERE LOWER(email) = ? OR LOWER(personal_email) = ?
    `).get(cleanEmail, cleanEmail);

    let devOtp = null;

    if (userRecord) {
      const targetEmail = userRecord.personal_email || userRecord.email;
      const { rawOtp } = generateAndSaveOTP(targetEmail, userRecord.id);
      devOtp = rawOtp;
    }

    // Generic safe response to prevent email enumeration
    res.json({
      success: true,
      message: 'If an account exists with this email, you will receive password reset instructions shortly.',
      data: {
        ...(process.env.NODE_ENV !== 'production' && devOtp ? { dev_otp: devOtp } : {})
      }
    });
  } catch (error) {
    console.error('forgotPassword error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error processing password recovery.'
    });
  }
}

/**
 * POST /api/auth/reset-password
 * Reset password with verified OTP
 */
export function resetPassword(req, res) {
  try {
    const { email, otp, new_password } = req.body;

    if (!email || !otp || !new_password) {
      return res.status(400).json({
        success: false,
        message: 'Email, verification code, and new password are required.'
      });
    }

    const cleanEmail = email.toLowerCase().trim();

    // Verify OTP
    const otpResult = verifyEmailOTP(cleanEmail, otp);
    if (!otpResult.success) {
      return res.status(400).json({ success: false, message: otpResult.message });
    }

    // Password strength check
    const passwordCheck = validatePasswordComplexity(new_password);
    if (!passwordCheck.valid) {
      return res.status(400).json({ success: false, message: passwordCheck.message });
    }

    const userRecord = db.prepare(`
      SELECT id FROM users 
      WHERE LOWER(email) = ? OR LOWER(personal_email) = ?
    `).get(cleanEmail, cleanEmail);

    if (!userRecord) {
      return res.status(404).json({ success: false, message: 'Account not found.' });
    }

    const newPasswordHash = bcrypt.hashSync(new_password, 10);
    db.prepare('UPDATE users SET password_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(newPasswordHash, userRecord.id);

    res.json({
      success: true,
      message: 'Your password has been reset successfully. You may now log in.'
    });
  } catch (error) {
    console.error('resetPassword error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error resetting password.'
    });
  }
}

/**
 * POST /api/auth/logout
 */
export function logout(req, res) {
  res.json({
    success: true,
    message: 'Logged out successfully.'
  });
}

/**
 * GET /api/auth/me
 * Fetch authenticated user profile
 */
export function getMe(req, res) {
  try {
    const userRecord = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
    if (!userRecord) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    const user = formatUserResponse(userRecord);
    res.json({ success: true, data: user });
  } catch (error) {
    console.error('getMe error:', error);
    res.status(500).json({ success: false, message: 'Server error fetching user.' });
  }
}
