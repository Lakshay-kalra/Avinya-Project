import { db } from '../config/db.js';

export function ensureKnowledgeSeeded() {
  const existing = db.prepare('SELECT COUNT(*) as count FROM subjects').get()?.count || 0;
  if (existing > 0) return;

  // Assign realistic semesters & verification to existing seeded users if missing
  db.exec(`
    UPDATE users SET semester = COALESCE(semester, CASE
      WHEN year LIKE '%4%' THEN 'Semester 7'
      WHEN year LIKE '%3%' THEN 'Semester 5'
      WHEN year LIKE '%2%' THEN 'Semester 3'
      ELSE 'Semester 1'
    END),
    is_verified_student = CASE WHEN email_verified = 1 THEN 1 ELSE 0 END;
  `);

  const subjects = [
    {
      code: 'CS301',
      name: 'Database Management Systems',
      branch: 'Computer Science & Engineering',
      semester: 'Semester 5',
      description: 'Core relational database design, SQL querying, normalization theory, indexing, and ACID transaction management.',
      syllabus: 'Unit 1: DBMS Fundamentals | Unit 2: Relational Model & Algebra | Unit 3: SQL & Views | Unit 4: Normalization (1NF-BCNF) | Unit 5: Transactions & Concurrency',
      prerequisites: ['Data Structures & Algorithms', 'Discrete Mathematics'],
      units: [
        { unit_number: 1, title: 'DBMS Fundamentals', topics: ['Three-Schema Architecture', 'Data Independence', 'ER & EER Modeling'] },
        { unit_number: 2, title: 'Relational Model', topics: ['Keys & Integrity Constraints', 'Relational Algebra', 'Tuple Calculus'] },
        { unit_number: 3, title: 'SQL', topics: ['DDL & DML', 'Joins & Subqueries', 'Views & Stored Procedures'] },
        { unit_number: 4, title: 'Normalization', topics: ['Functional Dependencies', '1NF, 2NF, 3NF, BCNF', 'Lossless Decomposition'] },
        { unit_number: 5, title: 'Transactions', topics: ['ACID Properties', 'Two-Phase Locking', 'Deadlock & Recovery'] },
      ],
    },
    {
      code: 'CS202',
      name: 'Data Structures & Algorithms',
      branch: 'Computer Science & Engineering',
      semester: 'Semester 3',
      description: 'Linear and non-linear data structures, asymptotic analysis, graph traversal, and dynamic programming.',
      syllabus: 'Unit 1: Asymptotic Analysis | Unit 2: Trees & Heaps | Unit 3: Graphs & Shortest Paths | Unit 4: Dynamic Programming',
      prerequisites: ['Programming in C/C++'],
      units: [
        { unit_number: 1, title: 'Arrays, Stacks & Queues', topics: ['Time Complexity', 'Sliding Window', 'Monotonic Stack'] },
        { unit_number: 2, title: 'Trees & Heaps', topics: ['BST & AVL Rotations', 'Priority Queues', 'Trie'] },
        { unit_number: 3, title: 'Graphs', topics: ['BFS & DFS', 'Dijkstra & Bellman-Ford', 'Minimum Spanning Tree'] },
      ],
    },
    {
      code: 'CS304',
      name: 'Operating Systems',
      branch: 'Computer Science & Engineering',
      semester: 'Semester 5',
      description: 'Process scheduling, synchronization, deadlocks, virtual memory paging, and file system internals.',
      syllabus: 'Unit 1: Processes & Threads | Unit 2: CPU Scheduling | Unit 3: Synchronization | Unit 4: Virtual Memory',
      prerequisites: ['Computer Organization'],
      units: [
        { unit_number: 1, title: 'Processes & Scheduling', topics: ['PCB', 'Round Robin & SJF', 'Context Switching'] },
        { unit_number: 2, title: 'Synchronization', topics: ['Semaphores', 'Mutexes', 'Banker Algorithm'] },
        { unit_number: 3, title: 'Memory Management', topics: ['Paging & TLB', 'Page Replacement', 'Thrashing'] },
      ],
    },
    {
      code: 'AI302',
      name: 'Machine Learning Foundations',
      branch: 'Artificial Intelligence & Machine Learning',
      semester: 'Semester 5',
      description: 'Supervised and unsupervised learning, gradient descent, regularization, trees, and model evaluation.',
      syllabus: 'Unit 1: Linear & Logistic Regression | Unit 2: Decision Trees & Ensembles | Unit 3: Clustering & PCA',
      prerequisites: ['Linear Algebra', 'Probability & Statistics'],
      units: [
        { unit_number: 1, title: 'Regression & Classification', topics: ['Gradient Descent', 'Regularization (L1/L2)', 'ROC-AUC'] },
        { unit_number: 2, title: 'Ensembles & Clustering', topics: ['Random Forests', 'XGBoost', 'K-Means & PCA'] },
      ],
    },
  ];

  const insSub = db.prepare('INSERT INTO subjects (code, name, branch, semester, description, syllabus, prerequisites) VALUES (?, ?, ?, ?, ?, ?, ?)');
  const insUnit = db.prepare('INSERT INTO subject_units (subject_id, unit_number, title, topics) VALUES (?, ?, ?, ?)');

  const subjectIds = {};
  for (const s of subjects) {
    insSub.run(s.code, s.name, s.branch, s.semester, s.description, s.syllabus, JSON.stringify(s.prerequisites));
    const insertedId = db.prepare('SELECT id FROM subjects WHERE code = ?').get(s.code)?.id;
    subjectIds[s.code] = insertedId;
    for (const u of s.units) {
      insUnit.run(insertedId, u.unit_number, u.title, JSON.stringify(u.topics));
    }
  }

  const firstUser = db.prepare('SELECT id FROM users ORDER BY id ASC LIMIT 1').get()?.id || 1;
  const secondUser = db.prepare('SELECT id FROM users ORDER BY id ASC LIMIT 1 OFFSET 1').get()?.id || firstUser;

  const insRes = db.prepare(`
    INSERT INTO resources (subject_id, user_id, title, resource_type, topic, description, url, is_senior_recommended, rating_avg, rating_count)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  insRes.run(subjectIds.CS301, firstUser, 'Gate Smashers DBMS Complete Playlist', 'youtube_playlist', 'Normalization', 'Clear visual walkthrough of ER diagrams, SQL, and 1NF through BCNF normalization.', 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y', 1, 4.9, 1);
  insRes.run(subjectIds.CS301, secondUser, 'DBMS Normalization & BCNF Cheat Sheet', 'pdf_notes', 'Normalization', 'Concise 12-page exam revision notes covering functional dependencies and canonical cover.', 'https://www.geeksforgeeks.org/normal-forms-in-dbms/', 1, 4.8, 1);
  insRes.run(subjectIds.CS301, firstUser, 'CS301 End-Sem PYQ Pack (2022-2025)', 'pyq', 'Transactions', 'Solved university question papers with transaction schedule conflict-serializability steps.', 'https://sqlbolt.com/', 1, 4.7, 1);
  insRes.run(subjectIds.CS301, secondUser, 'SQLBolt Interactive SQL Practice', 'website', 'SQL', 'Interactive browser exercises for SELECT, JOINs, aggregations, and subqueries.', 'https://sqlbolt.com/', 0, 4.9, 1);
  insRes.run(subjectIds.CS202, firstUser, 'Striver A2Z DSA Sheet & Visualizer', 'website', 'Graphs', 'Structured problem set from arrays to Dijkstra and DP.', 'https://takeuforward.org/', 1, 4.9, 1);

  const insDisc = db.prepare(`
    INSERT INTO academic_discussions (user_id, subject_id, title, body, topic, branch, semester, upvotes_count, comments_count, is_senior_recommended)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const d1 = insDisc.run(
    firstUser,
    subjectIds.CS301,
    'How to master Normalization (3NF vs BCNF) before DBMS mid-sems?',
    'Always compute attribute closures first, identify candidate keys, and check whether every non-trivial FD X->Y has X as a superkey (BCNF) or Y as a prime attribute (3NF). Practice 5 decomposition proofs.',
    'Normalization',
    'Computer Science & Engineering',
    'Semester 5',
    12,
    1,
    1
  );
  db.prepare('INSERT INTO discussion_comments (discussion_id, user_id, content) VALUES (?, ?, ?)').run(
    d1.lastInsertRowid,
    secondUser,
    'Checking lossless join + dependency preservation together saved me on the last DBMS quiz!'
  );

  const firstClub = db.prepare('SELECT id FROM clubs ORDER BY id ASC LIMIT 1').get()?.id;
  if (firstClub) {
    db.prepare('INSERT INTO club_announcements (club_id, user_id, title, content) VALUES (?, ?, ?, ?)').run(
      firstClub,
      firstUser,
      'HackCampus 2026 Team Formation Mixer',
      'Join us this Friday at 5:00 PM in Innovation Lab 2 to pitch ideas and find teammates.'
    );
  }
}
