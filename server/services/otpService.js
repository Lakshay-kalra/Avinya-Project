import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { db } from '../config/db.js';

const OTP_SECRET = process.env.OTP_SECRET || 'uconnect_otp_secret_campus_2026';
const OTP_EXPIRY_MINUTES = 10;
const MAX_ATTEMPTS = 5;
const RESEND_COOLDOWN_SECONDS = 30;

/**
 * Generate and store a secure 6-digit OTP for email verification
 */
export function generateAndSaveOTP(email, userId = null) {
  const cleanEmail = email.toLowerCase().trim();

  // Check resend cooldown
  const latestVerification = db.prepare(`
    SELECT * FROM email_verifications 
    WHERE LOWER(email) = ? 
    ORDER BY id DESC LIMIT 1
  `).get(cleanEmail);

  if (latestVerification) {
    const createdAtMs = new Date(latestVerification.created_at).getTime();
    const nowMs = Date.now();
    const elapsedSeconds = Math.floor((nowMs - createdAtMs) / 1000);

    if (elapsedSeconds < RESEND_COOLDOWN_SECONDS && !latestVerification.verified_at) {
      const waitTime = RESEND_COOLDOWN_SECONDS - elapsedSeconds;
      throw new Error(`Please wait ${waitTime} seconds before requesting a new verification code.`);
    }
  }

  // Generate 6-digit cryptographically random OTP
  const rawOtp = crypto.randomInt(100000, 999999).toString();
  const otpHmac = crypto.createHmac('sha256', OTP_SECRET).update(rawOtp).digest('hex');
  const otpHash = bcrypt.hashSync(otpHmac, 8);

  const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000).toISOString();

  // Invalidate previous unverified codes for this email
  db.prepare(`
    DELETE FROM email_verifications 
    WHERE LOWER(email) = ? AND verified_at IS NULL
  `).run(cleanEmail);

  // Store verification record
  db.prepare(`
    INSERT INTO email_verifications (user_id, email, otp_hash, expires_at, attempts, created_at)
    VALUES (?, ?, ?, ?, 0, CURRENT_TIMESTAMP)
  `).run(userId, cleanEmail, otpHash, expiresAt);

  console.log(`\n======================================================`);
  console.log(`✉️  [UConnect OTP Dispatch System]`);
  console.log(`📬  Recipient Email : ${cleanEmail}`);
  console.log(`🔐  6-Digit OTP Code: ${rawOtp}`);
  console.log(`⏳  Expires In      : ${OTP_EXPIRY_MINUTES} minutes`);
  console.log(`======================================================\n`);

  return {
    rawOtp,
    expiresInMinutes: OTP_EXPIRY_MINUTES,
    expiresAt
  };
}

/**
 * Verify a 6-digit OTP code against the latest valid record
 */
export function verifyEmailOTP(email, inputOtp) {
  const cleanEmail = email.toLowerCase().trim();
  const cleanOtp = String(inputOtp).trim();

  if (!cleanOtp || cleanOtp.length !== 6) {
    return { success: false, message: 'Please enter a valid 6-digit verification code.' };
  }

  const record = db.prepare(`
    SELECT * FROM email_verifications 
    WHERE LOWER(email) = ? 
    ORDER BY id DESC LIMIT 1
  `).get(cleanEmail);

  if (!record) {
    return { success: false, message: 'No active verification request found for this email. Please request a new code.' };
  }

  if (record.verified_at) {
    return { success: true, message: 'Email has already been verified.' };
  }

  // Check expiration
  const expiresAtMs = new Date(record.expires_at).getTime();
  if (Date.now() > expiresAtMs) {
    return { success: false, message: 'Verification code has expired. Please request a new code.' };
  }

  // Check maximum attempts
  if (record.attempts >= MAX_ATTEMPTS) {
    return { success: false, message: 'Maximum verification attempts exceeded. Please request a new code.' };
  }

  // Verify HMAC and bcrypt hash
  const inputHmac = crypto.createHmac('sha256', OTP_SECRET).update(cleanOtp).digest('hex');
  const isMatch = bcrypt.compareSync(inputHmac, record.otp_hash);

  if (!isMatch) {
    const updatedAttempts = record.attempts + 1;
    db.prepare('UPDATE email_verifications SET attempts = ? WHERE id = ?').run(updatedAttempts, record.id);
    const remaining = MAX_ATTEMPTS - updatedAttempts;

    return {
      success: false,
      message: remaining > 0 
        ? `Incorrect verification code. ${remaining} attempt${remaining === 1 ? '' : 's'} remaining.` 
        : 'Maximum attempts exceeded. Please request a new code.'
    };
  }

  // Mark verified
  db.prepare(`
    UPDATE email_verifications 
    SET verified_at = CURRENT_TIMESTAMP 
    WHERE id = ?
  `).run(record.id);

  return { success: true, message: 'Email verification successful.' };
}

/**
 * Check if an email is marked as verified in the last 30 minutes
 */
export function isEmailVerified(email) {
  const cleanEmail = email.toLowerCase().trim();
  const verifiedRecord = db.prepare(`
    SELECT * FROM email_verifications 
    WHERE LOWER(email) = ? AND verified_at IS NOT NULL
    ORDER BY id DESC LIMIT 1
  `).get(cleanEmail);

  if (!verifiedRecord) return false;

  const verifiedAtMs = new Date(verifiedRecord.verified_at).getTime();
  const thirtyMinutesAgo = Date.now() - 30 * 60 * 1000;
  return verifiedAtMs > thirtyMinutesAgo;
}
