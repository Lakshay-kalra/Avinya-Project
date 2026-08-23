import bcrypt from 'bcryptjs';
import { db, initDatabase } from '../config/db.js';

export function seed() {
  console.log('🌱 Initializing tables & seeding realistic university data...');
  initDatabase();

  // Clear existing records to ensure clean state
  db.exec(`
    DELETE FROM messages;
    DELETE FROM notifications;
    DELETE FROM reels;
    DELETE FROM food_venues;
    DELETE FROM news;
    DELETE FROM event_attendees;
    DELETE FROM events;
    DELETE FROM club_members;
    DELETE FROM clubs;
    DELETE FROM friendships;
    DELETE FROM saved_posts;
    DELETE FROM likes;
    DELETE FROM comments;
    DELETE FROM posts;
    DELETE FROM users;
  `);

  const passwordHash = bcrypt.hashSync('password123', 10);

  // 1. Seed Users (16 realistic university students)
  const usersData = [
    {
      name: 'Aarav Sharma',
      email: 'aarav.sharma@univ.edu',
      student_id: '2023CSB042',
      branch: 'Computer Science & Eng',
      year: '3rd Year',
      bio: 'Full-stack builder & open source enthusiast 💻 Tech Lead @ Code2Chill. Building things that scale.',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['React', 'Node.js', 'Python', 'Docker', 'GraphQL', 'TailwindCSS']),
      interests: JSON.stringify(['Web3', 'Competitive Programming', 'Hackathons', 'Anime', 'Chess']),
      role: 'student'
    },
    {
      name: 'Ananya Deshmukh',
      email: 'ananya.deshmukh@univ.edu',
      student_id: '2023AID019',
      branch: 'Artificial Intelligence & DS',
      year: '3rd Year',
      bio: 'Machine Learning researcher & GDSC Core Member. Exploring NLP, LLMs, and prompt engineering.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['PyTorch', 'TensorFlow', 'Python', 'FastAPI', 'Pandas', 'Computer Vision']),
      interests: JSON.stringify(['AI Ethics', 'Kaggle', 'Coffee & Code', 'Badminton', 'Sci-Fi']),
      role: 'student'
    },
    {
      name: 'Rohan Mehta',
      email: 'rohan.mehta@univ.edu',
      student_id: '2022MEB087',
      branch: 'Mechanical Engineering',
      year: '4th Year',
      bio: 'Robotics team captain 🤖 Formula Student Racing enthusiast. 3D printing & CAD geek.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['SolidWorks', 'ROS', 'C++', 'Arduino', 'MATLAB', 'Ansys']),
      interests: JSON.stringify(['Drones', 'Formula 1', 'Motorsports', 'Guitar', 'Gym']),
      role: 'student'
    },
    {
      name: 'Sneha Patel',
      email: 'sneha.patel@univ.edu',
      student_id: '2024DES014',
      branch: 'Design & Interaction Media',
      year: '2nd Year',
      bio: 'UI/UX Designer & Visual Artist 🎨 Making campus tech look beautiful. Lead @ Design Guild.',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Figma', 'UI/UX', 'Design Systems', 'After Effects', 'Spline 3D', 'HTML/CSS']),
      interests: JSON.stringify(['Typography', 'Photography', 'Indie Music', 'Art Exhibitions', 'Travel']),
      role: 'student'
    },
    {
      name: 'Vikramaditya Rao',
      email: 'vikram.rao@univ.edu',
      student_id: '2022ECB105',
      branch: 'Electronics & Comm',
      year: '4th Year',
      bio: 'IoT hardware hacker, VLSI tinkerer, President @ E-Cell. Organising E-Summit 2026.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Embedded C', 'Verilog', 'IoT', 'FPGA', 'Product Management', 'Pitching']),
      interests: JSON.stringify(['Startups', 'Venture Capital', 'Tennis', 'Podcasts', 'Public Speaking']),
      role: 'student'
    },
    {
      name: 'Meera Nambiar',
      email: 'meera.nambiar@univ.edu',
      student_id: '2023BTB033',
      branch: 'Biotechnology & Bio-Info',
      year: '3rd Year',
      bio: 'Genomics & Computational Biology nerd 🧬 Vocalist in Aura Music Society 🎤',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Bioinformatics', 'R', 'Python', 'CRISPR Tools', 'Data Viz', 'Public Health']),
      interests: JSON.stringify(['Acoustic Music', 'Debating', 'Environmentalism', 'Reading Novels']),
      role: 'student'
    },
    {
      name: 'Kabir Verma',
      email: 'kabir.verma@univ.edu',
      student_id: '2024CSB156',
      branch: 'Computer Science & Eng',
      year: '2nd Year',
      bio: 'Competitive Coder (Codeforces Specialist) & CyberSec enthusiast 🛡️ CTF player.',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['C++', 'Linux', 'Network Security', 'Cryptography', 'Go', 'Algorithms']),
      interests: JSON.stringify(['CTF Challenges', 'Retro Gaming', 'Basketball', 'Drumming']),
      role: 'student'
    },
    {
      name: 'Pooja Hegde',
      email: 'pooja.hegde@univ.edu',
      student_id: '2025AID005',
      branch: 'Artificial Intelligence & DS',
      year: '1st Year',
      bio: 'Freshman curious about everything neural networks & robotics. Campus marathon runner 🏃‍♀️',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Python', 'Data Science', 'Statistics', 'Git', 'HTML/CSS']),
      interests: JSON.stringify(['Marathon', 'Open Source', 'Campus Photography', 'Volunteering']),
      role: 'student'
    },
    {
      name: 'Devansh Kulkarni',
      email: 'devansh.kulkarni@univ.edu',
      student_id: '2023CSB099',
      branch: 'Computer Science & Eng',
      year: '3rd Year',
      bio: 'Cloud Architect & DevOps advocate ☁️ AWS Certified. Organizer @ HackCampus 2026.',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Kubernetes', 'AWS', 'Terraform', 'CI/CD', 'Node.js', 'PostgreSQL']),
      interests: JSON.stringify(['Cloud Computing', 'Rock Climbing', 'Tech Blogging', 'Electronic Music']),
      role: 'student'
    },
    {
      name: 'Rhea Sen',
      email: 'rhea.sen@univ.edu',
      student_id: '2022DES008',
      branch: 'Design & Interaction Media',
      year: '4th Year',
      bio: 'Motion Graphic Designer & Campus Filmmaker 🎥 Lead Video Producer @ UConnect media team.',
      avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Premiere Pro', 'Blender', 'Cinematography', 'Storyboarding', 'Figma']),
      interests: JSON.stringify(['Cinema', 'Short Films', 'Street Photography', 'Vinyl Records']),
      role: 'student'
    },
    {
      name: 'Tanmay Bhattacharya',
      email: 'tanmay.b@univ.edu',
      student_id: '2024ECB055',
      branch: 'Electronics & Comm',
      year: '2nd Year',
      bio: 'Ham radio operator & drone racing enthusiast. Building custom flight controllers.',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Eagle CAD', 'PCB Design', 'Soldering', 'RF Systems', 'Python']),
      interests: JSON.stringify(['FPV Drones', 'Aviation', 'Table Tennis', 'Astronomy']),
      role: 'student'
    },
    {
      name: 'Isha Singhal',
      email: 'isha.singhal@univ.edu',
      student_id: '2023MEB031',
      branch: 'Mechanical Engineering',
      year: '3rd Year',
      bio: 'Aerodynamics subteam lead @ Hyperloop Campus Project 🚄 Clean energy advocate.',
      avatar: 'https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1509390874185-57d97685e7af?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['CFD Analysis', 'Thermal Dynamics', 'Simulink', 'Python', 'Leadership']),
      interests: JSON.stringify(['Green Energy', 'Badminton', 'Trekking', 'Debate Club']),
      role: 'student'
    },
    {
      name: 'Aditya Pillai',
      email: 'aditya.pillai@univ.edu',
      student_id: '2023CSB112',
      branch: 'Computer Science & Eng',
      year: '3rd Year',
      bio: 'Mobile App Developer (Flutter + React Native) 📱 Freelancer & Hackathon regular.',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Flutter', 'React Native', 'Firebase', 'Dart', 'Kotlin', 'REST APIs']),
      interests: JSON.stringify(['App Publishing', 'Football', 'Synthwave', 'Tech Gadgets']),
      role: 'student'
    },
    {
      name: 'Divya Sundaram',
      email: 'divya.s@univ.edu',
      student_id: '2024AID044',
      branch: 'Artificial Intelligence & DS',
      year: '2nd Year',
      bio: 'Data visualization & sports analytics nerd 📊 Student Council Representative.',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Tableau', 'PowerBI', 'SQL', 'Python', 'Storytelling', 'Excel']),
      interests: JSON.stringify(['Cricket Analytics', 'Student Politics', 'Baking', 'Podcasts']),
      role: 'student'
    },
    {
      name: 'Varun Grover',
      email: 'varun.grover@univ.edu',
      student_id: '2022CSB003',
      branch: 'Computer Science & Eng',
      year: '4th Year',
      bio: 'Incoming SDE @ Microsoft 🚀 Ex-Google Summer of Code. Mentor for freshers & junior devs.',
      avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['System Design', 'Java', 'Distributed Systems', 'Go', 'LeetCode 500+']),
      interests: JSON.stringify(['Tech Mentorship', 'Chess Master', 'Espresso Brewing', 'Gaming']),
      role: 'student'
    },
    {
      name: 'Kritika Roy',
      email: 'kritika.roy@univ.edu',
      student_id: '2025CSB001',
      branch: 'Computer Science & Eng',
      year: '1st Year',
      bio: 'First year CS undergrad learning MERN stack & algorithmic problem solving 🌟',
      avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['C', 'JavaScript', 'HTML/CSS', 'GitHub', 'Python']),
      interests: JSON.stringify(['Hackathons', 'Anime', 'Drawing', 'Guitar']),
      role: 'student'
    }
  ];

  const insertUser = db.prepare(`
    INSERT INTO users (name, email, password_hash, student_id, branch, year, bio, avatar, cover_image, skills, interests, role)
    VALUES (@name, @email, @password_hash, @student_id, @branch, @year, @bio, @avatar, @cover_image, @skills, @interests, @role)
  `);

  for (const u of usersData) {
    insertUser.run({ ...u, password_hash: passwordHash });
  }

  // 2. Seed Clubs (8 campus clubs across categories)
  const clubsData = [
    {
      name: 'Code2Chill',
      description: 'The premier open-source and hackathon society on campus. We build production systems, organize workshops, and host hackathons.',
      category: 'Technical',
      logo: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Every Friday @ 5:30 PM',
      location: 'Lab 402, Turing Block',
      member_count: 240
    },
    {
      name: 'GDSC Campus Chapter',
      description: 'Google Developer Student Club dedicated to empowering developers through Google technologies, Cloud study jams, and Solution Challenges.',
      category: 'Technical',
      logo: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Bi-weekly Wednesdays @ 6:00 PM',
      location: 'Auditorium 2',
      member_count: 310
    },
    {
      name: 'Aura Music Society',
      description: 'Campus collective of instrumentalists, vocalists, audio engineers, and music producers. Jam sessions, fest concerts, and original track releases.',
      category: 'Cultural',
      logo: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Tuesdays & Thursdays @ 6:30 PM',
      location: 'Music Studio, Student Activity Center',
      member_count: 145
    },
    {
      name: 'Robotics & Automation Core',
      description: 'Designing autonomous rovers, combat bots, and micro-aerial vehicles. Representing university in national robocon competitions.',
      category: 'Technical',
      logo: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Saturdays @ 10:00 AM',
      location: 'Maker Space, Mechanical Block',
      member_count: 180
    },
    {
      name: 'E-Cell (Entrepreneurship Cell)',
      description: 'Incubating student founders, hosting startup pitch weekends, angel investor panels, and the annual E-Summit.',
      category: 'Entrepreneurship',
      logo: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Mondays @ 5:00 PM',
      location: 'Incubation Center, Room 101',
      member_count: 215
    },
    {
      name: 'Design & UI Guild',
      description: 'Community for digital artists, UI/UX researchers, motion graphic creators, and 3D modellers. Weekly design sprints and portfolio critiques.',
      category: 'Arts',
      logo: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Thursdays @ 5:00 PM',
      location: 'Design Studio 3B',
      member_count: 160
    },
    {
      name: 'Campus Athletics & Football Club',
      description: 'Inter-college sports leagues, football, basketball, athletics coaching, and fitness conditioning bootcamps.',
      category: 'Sports',
      logo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Mon, Wed, Fri @ 6:00 AM & 5:00 PM',
      location: 'Main Sports Complex & Turf Ground',
      member_count: 320
    },
    {
      name: 'Literary & Debating Society',
      description: 'Parliamentary debates, Model UN, creative writing circles, poetry slams, and campus podcast productions.',
      category: 'Cultural',
      logo: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Wednesdays @ 5:30 PM',
      location: 'Central Library Conference Hall',
      member_count: 130
    }
  ];

  const insertClub = db.prepare(`
    INSERT INTO clubs (name, description, category, logo, cover_image, meeting_time, location, member_count)
    VALUES (@name, @description, @category, @logo, @cover_image, @meeting_time, @location, @member_count)
  `);

  for (const c of clubsData) {
    insertClub.run(c);
  }

  // Seed club members (leads + members)
  const insertClubMember = db.prepare(`
    INSERT INTO club_members (club_id, user_id, role)
    VALUES (?, ?, ?)
  `);
  insertClubMember.run(1, 1, 'lead');  // Aarav leads Code2Chill
  insertClubMember.run(1, 7, 'member');
  insertClubMember.run(1, 9, 'admin');
  insertClubMember.run(2, 2, 'lead');  // Ananya leads GDSC
  insertClubMember.run(2, 8, 'member');
  insertClubMember.run(3, 6, 'lead');  // Meera leads Aura
  insertClubMember.run(4, 3, 'lead');  // Rohan leads Robotics
  insertClubMember.run(5, 5, 'lead');  // Vikram leads E-Cell
  insertClubMember.run(6, 4, 'lead');  // Sneha leads Design Guild
  insertClubMember.run(6, 10, 'admin');
  insertClubMember.run(7, 3, 'member');
  insertClubMember.run(8, 6, 'member');

  // 3. Seed Events (including Featured Hero Carousel Events)
  const eventsData = [
    {
      title: 'HackCampus 2026: 36-Hour National Hackathon',
      description: 'The biggest flagship hackathon on campus! Over $10,000 in prizes, top tech mentors, exciting swag bags, and direct interviews with top sponsor startups.',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
      location: 'Main Auditorium & Innovation Labs',
      event_date: 'March 14-15, 2026',
      event_time: '09:00 AM Onwards',
      category: 'Hackathon',
      organizer_name: 'Code2Chill & Tech Council',
      organizer_id: 1,
      is_featured: 1
    },
    {
      title: 'Spring Euphoria 2026: Annual Cultural Fest',
      description: '3 days of electrifying concerts, battle of the bands, fashion parades, dance battles, food carnival, and celebrity headliner performance!',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
      location: 'Open Air Amphitheatre',
      event_date: 'March 27-29, 2026',
      event_time: '05:00 PM - 11:00 PM',
      category: 'Cultural',
      organizer_name: 'Student Cultural Board',
      organizer_id: 6,
      is_featured: 1
    },
    {
      title: 'E-Summit 2026: Founders & Investor Conclave',
      description: 'Connect with 20+ VC funds, pitch your early-stage venture at the Shark Tank arena, and attend masterclasses by unicorn founders.',
      image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80',
      location: 'Management Block Auditorium',
      event_date: 'April 05, 2026',
      event_time: '10:00 AM - 06:00 PM',
      category: 'Conference',
      organizer_name: 'E-Cell Campus',
      organizer_id: 5,
      is_featured: 1
    },
    {
      title: 'Workshop: LLM Agents & Local RAG Pipelines',
      description: 'Hands-on coding workshop on building autonomous AI agents using LangChain, Ollama, and vector embeddings. Bring your laptop with Python 3.11 installed.',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
      location: 'Seminar Hall 3, Turing Block',
      event_date: 'Feb 28, 2026',
      event_time: '04:00 PM - 07:00 PM',
      category: 'Workshop',
      organizer_name: 'GDSC Campus Chapter',
      organizer_id: 2,
      is_featured: 0
    },
    {
      title: 'RoboWars 2026: Combat Bot Championship',
      description: '15kg & 30kg metal-crushing combat robots clash in a reinforced steel battle arena! Spectators welcome.',
      image: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=1200&q=80',
      location: 'Mechanical Quadrangle',
      event_date: 'March 08, 2026',
      event_time: '02:00 PM - 08:00 PM',
      category: 'Competition',
      organizer_name: 'Robotics Club',
      organizer_id: 3,
      is_featured: 0
    },
    {
      title: 'Inter-Branch Football Derby: Finals',
      description: 'The titanic clash between Computer Science and Mechanical Engineering for the Golden Trophy 2026!',
      image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
      location: 'Central Stadium Turf',
      event_date: 'March 01, 2026',
      event_time: '05:30 PM',
      category: 'Sports',
      organizer_name: 'Campus Sports Board',
      organizer_id: 3,
      is_featured: 0
    },
    {
      title: 'UI/UX Design Jam: Redesigning Campus Transit',
      description: 'A 4-hour rapid prototyping sprint on Figma. Winner gets direct design internship referral & Amazon vouchers.',
      image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80',
      location: 'Design Studio 2',
      event_date: 'March 06, 2026',
      event_time: '02:00 PM - 06:00 PM',
      category: 'Design',
      organizer_name: 'Design Guild',
      organizer_id: 4,
      is_featured: 0
    },
    {
      title: 'Acoustic Jam Night Under the Stars',
      description: 'Unwind with unplugged live performances, acoustic covers, tea, and cozy vibes at the library lawns.',
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
      location: 'Library Lawns',
      event_date: 'March 10, 2026',
      event_time: '07:30 PM - 10:30 PM',
      category: 'Cultural',
      organizer_name: 'Aura Music Society',
      organizer_id: 6,
      is_featured: 0
    },
    {
      title: 'Resume Review & Mock Tech Interviews with Alumni',
      description: '1-on-1 resume critiques and system design mock rounds with alumni working at Google, Microsoft, Amazon, and Uber.',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
      location: 'Placement Cell Conference Room',
      event_date: 'March 18, 2026',
      event_time: '11:00 AM - 04:00 PM',
      category: 'Career',
      organizer_name: 'Placement & Alumni Cell',
      organizer_id: 15,
      is_featured: 0
    },
    {
      title: 'Campus Photography Walk & Sunset Photo Sprint',
      description: 'Explore hidden architectural spots on campus during golden hour. Camera lenses & mobile phone photographers welcome.',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80',
      location: 'Meeting Point: Clock Tower',
      event_date: 'March 22, 2026',
      event_time: '05:00 PM - 07:00 PM',
      category: 'Arts',
      organizer_name: 'Photography Club',
      organizer_id: 10,
      is_featured: 0
    }
  ];

  const insertEvent = db.prepare(`
    INSERT INTO events (title, description, image, location, event_date, event_time, category, organizer_name, organizer_id, is_featured)
    VALUES (@title, @description, @image, @location, @event_date, @event_time, @category, @organizer_name, @organizer_id, @is_featured)
  `);

  for (const ev of eventsData) {
    insertEvent.run(ev);
  }

  // Seed Event Attendees
  const insertAttendee = db.prepare(`INSERT INTO event_attendees (event_id, user_id, status) VALUES (?, ?, ?)`);
  insertAttendee.run(1, 1, 'attending');
  insertAttendee.run(1, 2, 'attending');
  insertAttendee.run(1, 4, 'attending');
  insertAttendee.run(1, 7, 'attending');
  insertAttendee.run(1, 9, 'attending');
  insertAttendee.run(2, 6, 'attending');
  insertAttendee.run(2, 4, 'attending');
  insertAttendee.run(2, 8, 'attending');
  insertAttendee.run(3, 5, 'attending');
  insertAttendee.run(3, 1, 'attending');

  // 4. Seed College News
  const newsData = [
    {
      title: 'University Robotics Team Wins National Robocon Championship 2026',
      category: 'Achievements',
      summary: 'Our university robotics contingent secured 1st place among 120 participating colleges across the nation.',
      content: 'In a thrilling final round held at New Delhi, the Team Mechatron bot completed the autonomous navigation and obstacle-clearing task in record 48 seconds, taking home the championship trophy and a $5,000 cash award. The university administration has announced a dedicated $25,000 upgrade to the Robotics Research Lab in recognition of this feat.',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
      author: 'University Press Office',
      read_time: '3 min read'
    },
    {
      title: 'Campus High-Performance Computing Cluster (HPC) Opens for Student Researchers',
      category: 'Technology',
      summary: 'Equipped with 64 NVIDIA H100 GPUs, the new computational cluster is now accessible for AI, Bio-informatics, and Physics simulations.',
      content: 'The Department of Computer Science & Engineering officially inaugurated the "Param-Shakti" HPC facility today. Undergraduates and PhD scholars can now apply for compute grants for training deep learning models, drug discovery simulations, and climate analytics. Access can be requested through the student academic portal.',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
      author: 'Tech & Research Cell',
      read_time: '4 min read'
    },
    {
      title: 'Record 94% Placement Rate for Batch of 2026: Highest International Package at $140,000',
      category: 'Placement',
      summary: 'Over 220 global companies visited campus with notable increases in AI, Fintech, and Semiconductor roles.',
      content: 'The Training and Placement Cell announced the conclusion of Phase 1 campus recruitment with historic milestone numbers. Top recruiters included Microsoft, Google, Goldman Sachs, Texas Instruments, and Qualcomm. The average package saw a 22% year-on-year increase across all engineering departments.',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80',
      author: 'Placement Bureau',
      read_time: '2 min read'
    },
    {
      title: 'New Student Innovation Hub & 24x7 Study Pavilion Opened Near North Block',
      category: 'Campus',
      summary: 'Spanning 15,000 sq ft, the center features soundproof podcast booths, 3D printers, brainstorming lounges, and specialty coffee bar.',
      content: 'Designed collaboratively with student architecture and UI guilds, the new Innovation Pavilion provides around-the-clock power, high-speed Wi-Fi 7, and modular meeting pods to support student startups and late-night study groups.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      author: 'Campus Affairs Board',
      read_time: '3 min read'
    },
    {
      title: 'Mid-Semester Examination Schedule Announced with No-Clash Policy',
      category: 'Academics',
      summary: 'Academic Dean releases timetable with minimum 24-hour spacing between major core subject evaluations.',
      content: 'The Office of the Controller of Examinations has published the finalized mid-term schedule for the Spring 2026 session. Following student council representation, exam sessions have been aligned to ensure adequate preparation windows between intensive analytical courses.',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
      author: 'Academic Registrar',
      read_time: '2 min read'
    },
    {
      title: 'Inter-Collegiate Sports Fest "Vigor 2026" Kicks Off This Weekend',
      category: 'Sports',
      summary: 'Over 1,200 athletes from 35 universities competing across football, basketball, badminton, chess, and track events.',
      content: 'The campus sports complex has undergone full floodlight and synthetic turf refurbishment ahead of the opening ceremony this Saturday. Entry is free for all university students with valid ID cards.',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80',
      author: 'Sports Committee',
      read_time: '2 min read'
    },
    {
      title: 'Eco-Green Campus Initiative: Solar Canopy Installation Completed',
      category: 'Sustainability',
      summary: 'Campus achieves 60% clean solar energy self-sufficiency with newly covered parking roofs and academic block arrays.',
      content: 'In line with the zero-carbon sustainability roadmap, the 1.2 MW rooftop solar grid was fully energized today, saving an estimated 1,400 tons of CO2 emissions annually.',
      image: 'https://images.unsplash.com/photo-1509390874185-57d97685e7af?auto=format&fit=crop&w=800&q=80',
      author: 'Green Council',
      read_time: '3 min read'
    },
    {
      title: 'Annual Alumni Mentorship Network Opens 500 New Slots for Undergrads',
      category: 'Alumni',
      summary: 'Connect directly with industry leaders in Silicon Valley, London, Singapore, and Bengaluru for career roadmapping.',
      content: 'The Global Alumni Association has launched the 2026 Mentorship Portal. Students in their 2nd, 3rd, and 4th years can register to receive bi-monthly 1-on-1 guidance on career choices, graduate school applications, and startup funding.',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
      author: 'Alumni Relations',
      read_time: '3 min read'
    }
  ];

  const insertNews = db.prepare(`
    INSERT INTO news (title, category, summary, content, image, author, read_time)
    VALUES (@title, @category, @summary, @content, @image, @author, @read_time)
  `);

  for (const n of newsData) {
    insertNews.run(n);
  }

  // 5. Seed Food Venues
  const foodData = [
    {
      name: 'The Central Food Court & Canteen',
      category: 'Multi-Cuisine',
      rating: 4.6,
      price_range: '$',
      location: 'Opposite Student Activity Center',
      timing: '08:00 AM - 10:30 PM',
      status: 'Open Now',
      popular_dishes: JSON.stringify(['Masala Dosa', 'Paneer Butter Masala Combo', 'Cold Coffee', 'Chole Bhature', 'Thali']),
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
      phone: '+91 98765 43210'
    },
    {
      name: 'Red Dragon Chinese Hub',
      category: 'Chinese & Asian',
      rating: 4.8,
      price_range: '$$',
      location: 'Hostel Block 4 Food Strip',
      timing: '12:00 PM - 02:00 AM (Late Night)',
      status: 'Open Now',
      popular_dishes: JSON.stringify(['Schezwan Hakka Noodles', 'Chilli Chicken Gravy', 'Crispy Corn', 'Momos Platter', 'Fried Rice']),
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
      phone: '+91 98765 43211'
    },
    {
      name: 'The Roast & Bean Cafe',
      category: 'Cafe & Bakery',
      rating: 4.9,
      price_range: '$$',
      location: 'Innovation Pavilion Ground Floor',
      timing: '08:00 AM - 11:00 PM',
      status: 'Open Now',
      popular_dishes: JSON.stringify(['Vanilla Hazelnut Latte', 'Avocado Toast', 'Tiramisu Croissant', 'Iced Americano', 'Belgian Waffle']),
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
      phone: '+91 98765 43212'
    },
    {
      name: 'Chai & Maggi Point',
      category: 'Fast Food & Snacks',
      rating: 4.7,
      price_range: '$',
      location: 'Near Clock Tower Lawns',
      timing: '06:00 AM - 03:00 AM',
      status: 'Open Now',
      popular_dishes: JSON.stringify(['Cheese Butter Maggi', 'Adrak Elaichi Chai', 'Bun Maska', 'Aloo Paratha', 'Egg Roll']),
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
      phone: '+91 98765 43213'
    },
    {
      name: 'Woodfire Crust Pizza Co.',
      category: 'Italian & Fast Food',
      rating: 4.5,
      price_range: '$$',
      location: 'Main University Gate Commercial Complex',
      timing: '11:30 AM - 11:30 PM',
      status: 'Open Now',
      popular_dishes: JSON.stringify(['Smoky Peri Peri Paneer', 'Truffle Mushroom Pizza', 'Garlic Breadsticks', 'Pasta Alfredo']),
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
      phone: '+91 98765 43214'
    },
    {
      name: 'Fresh Oasis Smoothies & Salads',
      category: 'Healthy & Beverages',
      rating: 4.4,
      price_range: '$$',
      location: 'Sports Complex Lobby',
      timing: '07:00 AM - 09:00 PM',
      status: 'Open Now',
      popular_dishes: JSON.stringify(['Berry Blast Protein Shake', 'Greek Feta Salad', 'Acai Bowl', 'Cold Pressed Orange Juice']),
      image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=800&q=80',
      phone: '+91 98765 43215'
    }
  ];

  const insertFood = db.prepare(`
    INSERT INTO food_venues (name, category, rating, price_range, location, timing, status, popular_dishes, image, phone)
    VALUES (@name, @category, @rating, @price_range, @location, @timing, @status, @popular_dishes, @image, @phone)
  `);

  for (const f of foodData) {
    insertFood.run(f);
  }

  // 6. Seed Posts (20+ engaging university social posts)
  const postsData = [
    {
      user_id: 1,
      content: '🚀 Excited to announce that Code2Chill has officially launched registrations for HackCampus 2026! 36 hours of non-stop building, $10,000 in prizes, and free food & redbull all weekend! Who is teaming up with me? Drop your tech stack in the comments! 👇',
      image_url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
      category: 'Hackathons',
      tags: JSON.stringify(['HackCampus2026', 'Code2Chill', 'WebDev', 'Hackathon'])
    },
    {
      user_id: 4,
      content: 'Finished revamping the design system for our campus community portal! 🎨 We focused on dark-first aesthetics, crisp crimson accents, fluid responsive layouts, and accessible contrast ratios. Would love feedback from fellow designers & front-end devs!',
      image_url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
      category: 'Design',
      tags: JSON.stringify(['UIUX', 'Figma', 'DesignSystem', 'Frontend'])
    },
    {
      user_id: 2,
      content: 'Just deployed our fine-tuned LLaMA 3 model for the campus library search system 🧠 We achieved a 4.2x speedup on vector retrieval queries using quantized embeddings. Hosting a live demo & walkthrough this Wednesday at GDSC!',
      image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
      category: 'AI & Research',
      tags: JSON.stringify(['MachineLearning', 'LLMs', 'OpenSource', 'GDSC'])
    },
    {
      user_id: 3,
      content: 'WE WON NATIONAL ROBOCON 2026! 🏆🤖 8 months of sleepless nights in the mechanical lab, burning through 14 motor drivers, but the final autonomous obstacle sprint was pure perfection. Huge shoutout to everyone on the robotics team!',
      image_url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
      category: 'Achievements',
      tags: JSON.stringify(['Robotics', 'Champions', 'CampusPride', 'Hardware'])
    },
    {
      user_id: 6,
      content: 'Snippet from our acoustic jam night rehearsal at the SAC studio 🎶 Preparing a special indie fusion set for Spring Euphoria 2026 next month! Bring your friends!',
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
      category: 'Music',
      tags: JSON.stringify(['AuraMusic', 'AcousticJam', 'Euphoria2026', 'CampusVibes'])
    },
    {
      user_id: 15,
      content: 'A quick tip for 2nd & 3rd-year CS students preparing for summer internships: Don\'t just grind LeetCode blindly. Build 1 or 2 complex end-to-end projects where you understand the system architecture, database indexing, and caching. That\'s what truly impresses interviewers in tech rounds!',
      image_url: null,
      category: 'Career Advice',
      tags: JSON.stringify(['Career', 'Internships', 'TechPrep', 'SystemDesign'])
    },
    {
      user_id: 5,
      content: 'Applications for the campus Seed Grant 2026 are now open at E-Cell! 💡 Up to $5,000 equity-free prototyping grant for student-founded startups, plus free co-working space and legal incubation support. Apply before March 10th.',
      image_url: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80',
      category: 'Entrepreneurship',
      tags: JSON.stringify(['ECell', 'Startups', 'Funding', 'Innovation'])
    },
    {
      user_id: 10,
      content: 'Golden hour at the clock tower lawns today was unmatched ✨ Took some shots on 35mm film during our photography walk. Campus never looked prettier.',
      image_url: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80',
      category: 'Photography',
      tags: JSON.stringify(['Photography', 'CampusLife', 'Sunset', 'Aesthetics'])
    },
    {
      user_id: 7,
      content: 'Ranked top 5% globally in the Global CyberSec CTF qualifiers today! 🛡️ Solved 4 binary exploitation challenges and a tricky RSA cryptography puzzle. Looking for 2 more teammates for the national finals.',
      image_url: null,
      category: 'CyberSec',
      tags: JSON.stringify(['CyberSecurity', 'CTF', 'Cryptography', 'Hacking'])
    },
    {
      user_id: 8,
      content: 'Morning 5K run around the campus lake perimeter 🏃‍♀️ The morning mist is so refreshing before 9 AM thermodynamics lectures. Anyone up for a campus running club on weekends?',
      image_url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1200&q=80',
      category: 'Fitness',
      tags: JSON.stringify(['Running', 'Fitness', 'CampusMornings', 'Health'])
    },
    {
      user_id: 9,
      content: 'Successfully migrated our student event booking microservice over to Kubernetes with zero downtime ☁️ Load testing showed it comfortably handles 15,000 concurrent requests during festival ticket drops!',
      image_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
      category: 'Cloud & DevOps',
      tags: JSON.stringify(['Kubernetes', 'Cloud', 'DevOps', 'Architecture'])
    },
    {
      user_id: 12,
      content: 'Hyperloop aerodynamic wind tunnel tests completed! We achieved a drag coefficient reduction of 18% with the new nose cone geometry. Huge milestone for our engineering team! 🚄💨',
      image_url: 'https://images.unsplash.com/photo-1509390874185-57d97685e7af?auto=format&fit=crop&w=1200&q=80',
      category: 'Engineering',
      tags: JSON.stringify(['Hyperloop', 'Aerodynamics', 'Engineering', 'Innovation'])
    },
    {
      user_id: 13,
      content: 'Just published a cross-platform Flutter app for finding available study pods and library seats in real time! Available on Android & iOS for all registered university students 📱 Let me know your thoughts!',
      image_url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
      category: 'App Development',
      tags: JSON.stringify(['Flutter', 'AppDev', 'Productivity', 'CampusTools'])
    },
    {
      user_id: 14,
      content: 'Analysis of last semester’s cafeteria data 📊 Peak crowd times are 01:15 PM and 08:30 PM. If you want zero queue for hot dosa at Central Canteen, go at 12:40 PM!',
      image_url: null,
      category: 'Campus Life',
      tags: JSON.stringify(['DataAnalytics', 'CampusHacks', 'Canteen', 'FoodLife'])
    }
  ];

  const insertPost = db.prepare(`
    INSERT INTO posts (user_id, content, image_url, category, tags)
    VALUES (@user_id, @content, @image_url, @category, @tags)
  `);

  for (const p of postsData) {
    insertPost.run(p);
  }

  // 7. Seed Comments
  const commentsData = [
    { post_id: 1, user_id: 2, content: 'Count me in! I can handle PyTorch/ML backend if someone handles frontend.' },
    { post_id: 1, user_id: 4, content: 'I’d love to do UI/UX and design for the project! Let’s win this again 🔥' },
    { post_id: 1, user_id: 9, content: 'I can manage DevOps, containerization, and AWS infrastructure setup!' },
    { post_id: 2, user_id: 1, content: 'The dark navy + red accent contrast is stunning. Amazing work Sneha!' },
    { post_id: 2, user_id: 10, content: 'Clean typography and very spacious layouts. Feels like a legit startup UI.' },
    { post_id: 3, user_id: 1, content: 'What quantization method did you use? GGUF 4-bit or AWQ?' },
    { post_id: 3, user_id: 2, content: 'We tested both and found AWQ gave better precision retention for technical documentation.' },
    { post_id: 4, user_id: 5, content: 'Well deserved champions! Proud of the entire mechanical & robotics squad 🏆' },
    { post_id: 4, user_id: 12, content: 'Those autonomous PID loops were buttery smooth in the arena!' },
    { post_id: 6, user_id: 16, content: 'This advice is so helpful for freshers like me. Thank you Varun bhaiya!' }
  ];

  const insertComment = db.prepare(`
    INSERT INTO comments (post_id, user_id, content)
    VALUES (@post_id, @user_id, @content)
  `);

  for (const cm of commentsData) {
    insertComment.run(cm);
  }

  // 8. Seed Likes
  const insertLike = db.prepare(`INSERT OR IGNORE INTO likes (post_id, user_id) VALUES (?, ?)`);
  for (let pid = 1; pid <= postsData.length; pid++) {
    // Add 3-8 likes per post
    const count = (pid % 6) + 3;
    for (let u = 1; u <= count; u++) {
      insertLike.run(pid, u);
    }
  }

  // 9. Seed Friendships (Connections)
  const insertFriendship = db.prepare(`
    INSERT OR IGNORE INTO friendships (sender_id, receiver_id, status)
    VALUES (?, ?, ?)
  `);
  // Aarav's network
  insertFriendship.run(1, 2, 'accepted');
  insertFriendship.run(1, 3, 'accepted');
  insertFriendship.run(1, 4, 'accepted');
  insertFriendship.run(1, 5, 'accepted');
  insertFriendship.run(1, 6, 'accepted');
  insertFriendship.run(1, 7, 'accepted');
  insertFriendship.run(1, 9, 'accepted');
  insertFriendship.run(1, 10, 'accepted');
  insertFriendship.run(1, 15, 'accepted');
  insertFriendship.run(8, 1, 'pending');  // Pooja sent Aarav a request
  insertFriendship.run(11, 1, 'pending'); // Tanmay sent Aarav a request
  insertFriendship.run(13, 1, 'pending'); // Aditya sent Aarav a request

  // Other mutual connections
  insertFriendship.run(2, 4, 'accepted');
  insertFriendship.run(3, 4, 'accepted');
  insertFriendship.run(5, 6, 'accepted');
  insertFriendship.run(9, 15, 'accepted');

  // 10. Seed Reels (Short campus video feed)
  const reelsData = [
    {
      user_id: 10,
      video_url: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-skater-riding-at-the-park-42646-large.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
      caption: 'Golden hour skate vibes across the campus quad ✨🛹',
      song_title: 'Summer Nights - Campus Lo-Fi',
      likes_count: 342,
      comments_count: 28
    },
    {
      user_id: 6,
      video_url: 'https://assets.mixkit.co/videos/preview/mixkit-acoustic-guitar-player-singing-in-a-studio-41552-large.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
      caption: 'Acoustic teaser for Spring Fest! 🎤 Who wants this full version on Spotify?',
      song_title: 'Original Acoustic Track - Aura Society',
      likes_count: 512,
      comments_count: 45
    },
    {
      user_id: 3,
      video_url: 'https://assets.mixkit.co/videos/preview/mixkit-robot-arm-in-a-factory-43183-large.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=600&q=80',
      caption: 'Testing 6-axis inverse kinematics on our Robocon arm! 🤖 Precision 0.1mm.',
      song_title: 'Cyberpunk Beats 2077',
      likes_count: 820,
      comments_count: 67
    },
    {
      user_id: 1,
      video_url: 'https://assets.mixkit.co/videos/preview/mixkit-hands-typing-on-a-laptop-keyboard-42407-large.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
      caption: 'Late night 3 AM coding marathon before project submission ☕💻',
      song_title: 'Midnight Synthwave - Code & Chill',
      likes_count: 624,
      comments_count: 52
    }
  ];

  const insertReel = db.prepare(`
    INSERT INTO reels (user_id, video_url, thumbnail, caption, song_title, likes_count, comments_count)
    VALUES (@user_id, @video_url, @thumbnail, @caption, @song_title, @likes_count, @comments_count)
  `);

  for (const r of reelsData) {
    insertReel.run(r);
  }

  // 11. Seed Notifications for Aarav (user_id = 1)
  const notificationsData = [
    {
      user_id: 1,
      actor_id: 2,
      type: 'like',
      message: 'Ananya Deshmukh liked your post about HackCampus 2026.',
      reference_id: 1,
      reference_type: 'post',
      is_read: 0
    },
    {
      user_id: 1,
      actor_id: 4,
      type: 'comment',
      message: 'Sneha Patel commented on your post: "I’d love to do UI/UX..."',
      reference_id: 1,
      reference_type: 'post',
      is_read: 0
    },
    {
      user_id: 1,
      actor_id: 8,
      type: 'friend_request',
      message: 'Pooja Hegde sent you a connection request.',
      reference_id: 8,
      reference_type: 'user',
      is_read: 0
    },
    {
      user_id: 1,
      actor_id: 5,
      type: 'event_invite',
      message: 'E-Cell invited you to attend "E-Summit 2026: Founders Conclave".',
      reference_id: 3,
      reference_type: 'event',
      is_read: 1
    },
    {
      user_id: 1,
      actor_id: 3,
      type: 'club_announcement',
      message: 'Robotics Club posted: "WE WON NATIONAL ROBOCON 2026!"',
      reference_id: 4,
      reference_type: 'post',
      is_read: 1
    }
  ];

  const insertNotification = db.prepare(`
    INSERT INTO notifications (user_id, actor_id, type, message, reference_id, reference_type, is_read)
    VALUES (@user_id, @actor_id, @type, @message, @reference_id, @reference_type, @is_read)
  `);

  for (const n of notificationsData) {
    insertNotification.run(n);
  }

  // 12. Seed Demo Messages between Aarav (1) and connected friends (2, 4, 3)
  const messagesData = [
    {
      sender_id: 2,
      receiver_id: 1,
      content: 'Hey Aarav! Did you finalize the problem statements for HackCampus AI track?',
      created_at: '2026-08-22 18:30:00'
    },
    {
      sender_id: 1,
      receiver_id: 2,
      content: 'Yes Ananya! We have three tracks: Autonomous LLM Agents, Climate AI, and Edge Computing.',
      created_at: '2026-08-22 18:32:00'
    },
    {
      sender_id: 2,
      receiver_id: 1,
      content: 'Awesome! GDSC will sponsor the API credits and cloud compute vouchers for participants.',
      created_at: '2026-08-22 18:35:00'
    },
    {
      sender_id: 4,
      receiver_id: 1,
      content: 'Hey Aarav! Can you check the updated dark theme color tokens for UConnect? Sent you the Figma link.',
      created_at: '2026-08-22 20:10:00'
    },
    {
      sender_id: 1,
      receiver_id: 4,
      content: 'Just checked it Sneha, the crimson glow on cards looks super sleek!',
      created_at: '2026-08-22 20:12:00'
    },
    {
      sender_id: 3,
      receiver_id: 1,
      content: 'Bro, we are bringing the Robocon trophy to the Central Canteen at 1 PM for celebration!',
      created_at: '2026-08-23 01:00:00'
    }
  ];

  const insertMessage = db.prepare(`
    INSERT INTO messages (sender_id, receiver_id, content, created_at)
    VALUES (@sender_id, @receiver_id, @content, @created_at)
  `);

  for (const m of messagesData) {
    insertMessage.run(m);
  }

  console.log('✅ Seed completed successfully with realistic university demo data!');
}

// Run directly if invoked from command line
if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
  seed();
}
