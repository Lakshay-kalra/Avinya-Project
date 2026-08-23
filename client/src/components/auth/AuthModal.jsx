import React, { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff, Sparkles, BookOpen, GraduationCap, ArrowRight, Loader2 } from 'lucide-react';
import Modal from '../common/Modal';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function AuthModal() {
  const { isAuthModalOpen, closeAuthModal, authModalMode, login, register, quickLoginAs } = useAuth();
  const { showToast } = useToast();

  const [mode, setMode] = useState(authModalMode || 'login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [branch, setBranch] = useState('Computer Science & Eng');
  const [year, setYear] = useState('3rd Year');
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const branches = [
    'Computer Science & Eng',
    'Artificial Intelligence & DS',
    'Electronics & Comm',
    'Mechanical Engineering',
    'Biotechnology & Bio-Info',
    'Design & Interaction Media'
  ];

  const years = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (mode === 'login') {
        await login(email.trim(), password);
        showToast('Welcome back to UConnect!', 'success');
      } else {
        await register({
          name: name.trim(),
          email: email.trim(),
          password,
          student_id: studentId.trim(),
          branch,
          year,
          bio: bio.trim() || 'UConnect member'
        });
        showToast('Account created successfully! Welcome to UConnect.', 'success');
      }
    } catch (err) {
      setError(err.message || 'Authentication failed');
      showToast(err.message || 'Failed to authenticate', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = async (demoEmail) => {
    setLoading(true);
    try {
      await quickLoginAs(demoEmail);
      showToast('Logged in as demo persona!', 'success');
      closeAuthModal();
    } catch (err) {
      setError('Demo login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isAuthModalOpen}
      onClose={closeAuthModal}
      title={mode === 'login' ? 'Sign in to UConnect' : 'Join the Campus Network'}
      maxWidth="480px"
    >
      <div>
        {/* Quick Demo Switcher Banner */}
        <div style={{
          padding: '12px 14px',
          borderRadius: 'var(--radius-sm)',
          background: 'linear-gradient(135deg, rgba(229,9,20,0.15) 0%, rgba(20,26,39,0.9) 100%)',
          border: '1px solid rgba(229,9,20,0.25)',
          marginBottom: '20px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
            <Sparkles size={14} color="var(--accent)" />
            <span style={{ fontSize: '11.5px', fontWeight: '700', color: 'var(--text-primary)' }}>
              1-Click Demo Personas:
            </span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {[
              { name: 'Aarav (CS Lead)', email: 'aarav.sharma@univ.edu' },
              { name: 'Ananya (AI Lead)', email: 'ananya.deshmukh@univ.edu' },
              { name: 'Rohan (Robotics)', email: 'rohan.mehta@univ.edu' },
              { name: 'Sneha (Design)', email: 'sneha.patel@univ.edu' }
            ].map((p) => (
              <button
                key={p.email}
                type="button"
                onClick={() => handleQuickDemo(p.email)}
                className="btn btn-secondary btn-sm"
                style={{ fontSize: '11px', padding: '4px 8px' }}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div style={{
            padding: '10px 14px',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            color: '#f87171',
            fontSize: '13px',
            marginBottom: '16px'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maya Lin"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="form-input"
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group">
                  <label className="form-label">Student ID</label>
                  <input
                    type="text"
                    required
                    placeholder="2025CSB101"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Year of Study</label>
                  <select
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="form-select"
                  >
                    {years.map((y) => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Department / Branch</label>
                <select
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="form-select"
                >
                  {branches.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
            </>
          )}

          <div className="form-group">
            <label className="form-label">University Email</label>
            <div style={{ position: 'relative' }}>
              <input
                type="email"
                required
                placeholder="student@univ.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                style={{ paddingRight: '40px' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary btn-lg"
            style={{ width: '100%', marginTop: '8px', marginBottom: '16px' }}
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>Processing...</span>
              </>
            ) : mode === 'login' ? (
              <>
                <span>Sign In</span>
                <ArrowRight size={16} />
              </>
            ) : (
              <>
                <span>Create Campus Account</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        <div style={{ textAlign: 'center', fontSize: '13px', color: 'var(--text-secondary)' }}>
          {mode === 'login' ? (
            <p>
              Don't have an account yet?{' '}
              <button
                type="button"
                onClick={() => setMode('register')}
                style={{ background: 'none', border: 'none', color: 'var(--accent)', fontWeight: '700', cursor: 'pointer' }}
              >
                Register here
              </button>
            </p>
          ) : (
            <p>
              Already registered on UConnect?{' '}
              <button
                type="button"
                onClick={() => setMode('login')}
                style={{ background: 'none', border: 'none', color: 'var(--accent)', fontWeight: '700', cursor: 'pointer' }}
              >
                Sign In
              </button>
            </p>
          )}
        </div>
      </div>
    </Modal>
  );
}
