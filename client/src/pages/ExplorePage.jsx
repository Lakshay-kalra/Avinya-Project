import React, { useState, useEffect } from 'react';
import { Search, Filter, Compass, Users, Sparkles, GraduationCap, Code } from 'lucide-react';
import StudentCard from '../components/explore/StudentCard';
import SkeletonLoader from '../components/common/SkeletonLoader';
import EmptyState from '../components/common/EmptyState';
import { api } from '../services/api';

export default function ExplorePage({ onSelectUser, onMessageUser }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');

  const branches = [
    { id: 'all', label: 'All Branches' },
    { id: 'Computer Science', label: 'Computer Science' },
    { id: 'Artificial Intelligence', label: 'AI & Data Science' },
    { id: 'Electronics', label: 'Electronics & Comm' },
    { id: 'Mechanical', label: 'Mechanical' },
    { id: 'Biotechnology', label: 'Biotech & Bio-Info' },
    { id: 'Design', label: 'Design & Media' },
    { id: 'Electrical', label: 'Electrical Eng' },
    { id: 'Architecture', label: 'Architecture & Planning' },
    { id: 'Chemical', label: 'Chemical Eng' },
    { id: 'Materials', label: 'Materials & Met. Eng' }
  ];

  const years = [
    { id: 'all', label: 'All Years' },
    { id: '1st Year', label: '1st Year' },
    { id: '2nd Year', label: '2nd Year' },
    { id: '3rd Year', label: '3rd Year' },
    { id: '4th Year', label: '4th Year' }
  ];

  useEffect(() => {
    loadStudents();
  }, [selectedBranch, selectedYear, searchQuery]);

  const loadStudents = async () => {
    setLoading(true);
    try {
      const res = await api.getUsers({
        branch: selectedBranch !== 'all' ? selectedBranch : undefined,
        year: selectedYear !== 'all' ? selectedYear : undefined,
        search: searchQuery.trim() || undefined
      });
      if (res.success) {
        setStudents(res.data || []);
      }
    } catch (err) {
      console.error('Failed to load students:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="layout-content">
      {/* Page Header */}
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <Compass size={24} color="var(--accent)" />
            <h1 style={{ fontSize: '26px', fontWeight: '800' }}>Explore Campus Directory</h1>
          </div>
          <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)' }}>
            Discover classmates, hackathon partners, mentors, and club peers across all university departments.
          </p>
        </div>
        {!loading && (
          <span className="badge badge-secondary" style={{ padding: '6px 12px', fontSize: '12px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Users size={14} color="var(--accent)" />
            {students.length} Students
          </span>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="card" style={{ padding: '18px', marginBottom: '24px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '12px',
          alignItems: 'center'
        }}>
          {/* Search Input */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: 'var(--bg-input)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-sm)',
            padding: '8px 14px'
          }}>
            <Search size={16} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Search by name, skills, bio..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                outline: 'none',
                fontSize: '13px',
                width: '100%'
              }}
            />
          </div>

          {/* Branch Filter */}
          <select
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="form-select"
            style={{ padding: '8px 12px', fontSize: '13px' }}
          >
            {branches.map(b => (
              <option key={b.id} value={b.id}>{b.label}</option>
            ))}
          </select>

          {/* Year Filter */}
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="form-select"
            style={{ padding: '8px 12px', fontSize: '13px' }}
          >
            {years.map(y => (
              <option key={y.id} value={y.id}>{y.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Student Cards Grid */}
      {loading ? (
        <SkeletonLoader type="student" count={6} />
      ) : students.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No students matched your search"
          description="Try broadening your branch, year, or keyword filters to find more students."
          actionText="Reset Filters"
          onAction={() => {
            setSelectedBranch('all');
            setSelectedYear('all');
            setSearchQuery('');
          }}
        />
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '20px'
        }}>
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              onSelectUser={onSelectUser}
              onMessageUser={onMessageUser}
            />
          ))}
        </div>
      )}
    </div>
  );
}
