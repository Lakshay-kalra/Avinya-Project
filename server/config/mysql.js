import mysql from 'mysql2/promise';

let pool = null;

export function isMysqlConfigured() {
  return Boolean(
    process.env.DB_HOST &&
    process.env.DB_USER &&
    process.env.DB_NAME &&
    (process.env.DB_PASSWORD || process.env.MYSQL_ALLOW_EMPTY_PASSWORD === 'true')
  );
}

export function getMysqlPool() {
  if (!isMysqlConfigured()) return null;
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });
  }
  return pool;
}

export async function testMysqlConnection() {
  if (!isMysqlConfigured()) {
    return { connected: false, reason: 'MySQL env vars (DB_HOST, DB_USER, DB_NAME) not configured.' };
  }
  const p = getMysqlPool();
  let conn;
  try {
    conn = await p.getConnection();
    await conn.query('SELECT 1');
    const [tables] = await conn.query("SHOW TABLES LIKE 'users'");
    if (!tables.length) {
      return { connected: false, reason: `Connected to ${process.env.DB_NAME}, but 'users' table was not found.` };
    }
    return { connected: true, database: process.env.DB_NAME };
  } catch (err) {
    return { connected: false, reason: err.code || err.message };
  } finally {
    if (conn) conn.release();
  }
}

export async function insertUserInMysql(userData) {
  const p = getMysqlPool();
  if (!p) return { skipped: true };

  let conn;
  try {
    conn = await p.getConnection();
    await conn.beginTransaction();

    const [result] = await conn.execute(
      `INSERT INTO users (
        name, email, password_hash, student_id, roll_number,
        personal_email, phone_number, branch, year, semester,
        bio, avatar, cover_image, skills, interests, role, email_verified
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userData.name,
        userData.email,
        userData.password_hash,
        userData.student_id,
        userData.roll_number,
        userData.personal_email || null,
        userData.phone_number || null,
        userData.branch,
        userData.year,
        userData.semester || null,
        userData.bio,
        userData.avatar,
        userData.cover_image,
        JSON.stringify(userData.skills || []),
        JSON.stringify(userData.interests || []),
        userData.role || 'student',
        userData.email_verified ?? 1,
      ]
    );

    if (!result || result.affectedRows < 1) {
      throw new Error('MySQL INSERT did not affect any rows.');
    }

    await conn.commit();
    return { skipped: false, insertId: result.insertId, affectedRows: result.affectedRows };
  } catch (err) {
    if (conn) {
      try {
        await conn.rollback();
      } catch {
        // ignore rollback error
      }
    }
    throw err;
  } finally {
    if (conn) conn.release();
  }
}
