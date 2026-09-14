import bcrypt from 'bcryptjs';
import { db, initDatabase } from '../config/db.js';

export function seed() {
  console.log('🌱 Initializing tables & seeding realistic university data...');
  // Drop tables to allow schema updates
  db.exec(`
    DROP TABLE IF EXISTS event_attendees;
    DROP TABLE IF EXISTS events;
    DROP TABLE IF EXISTS club_members;
    DROP TABLE IF EXISTS clubs;
  `);
  initDatabase();

  // Clear existing records to ensure clean state
  db.exec(`
    DELETE FROM messages;
    DELETE FROM notifications;
    DELETE FROM reels;
    DELETE FROM food_venues;
    DELETE FROM news;
    DELETE FROM friendships;
    DELETE FROM saved_posts;
    DELETE FROM likes;
    DELETE FROM comments;
    DELETE FROM posts;
    DELETE FROM users;
    DELETE FROM sqlite_sequence;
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
      student_id: '2024ARC028',
      branch: 'Architecture & Planning',
      year: '2nd Year',
      bio: 'Urban sketching enthusiast, photographer, and coffee addict ☕ Head of Photography Club.',
      avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Lightroom', 'AutoCAD', 'Sketching', 'Photoshop', 'Architectural Modeling']),
      interests: JSON.stringify(['Street Photography', 'Heritage Buildings', 'Coffee Brewing', 'Museums']),
      role: 'student'
    },
    {
      name: 'Tanmay Joshi',
      email: 'tanmay.joshi@univ.edu',
      student_id: '2023EEB071',
      branch: 'Electrical Engineering',
      year: '3rd Year',
      bio: 'Power grids, Renewable energy research & Electric Vehicle enthusiast ⚡ Lead @ Green Mobility.',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Simulink', 'Power Electronics', 'PCB Design', 'MATLAB', 'C']),
      interests: JSON.stringify(['EV Tech', 'Sustainable Energy', 'Hiking', 'Guitar']),
      role: 'student'
    },
    {
      name: 'Ishaan Gupta',
      email: 'ishaan.gupta@univ.edu',
      student_id: '2022CHB012',
      branch: 'Chemical Engineering',
      year: '4th Year',
      bio: 'Polymer chemistry researcher, Captain of the University Football Team ⚽ Stargazer.',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Aspen Plus', 'Data Analysis', 'Team Leadership', 'Scientific Writing']),
      interests: JSON.stringify(['Football', 'Premier League', 'Astrophysics', 'Cooking']),
      role: 'student'
    },
    {
      name: 'Divya Nair',
      email: 'divya.nair@univ.edu',
      student_id: '2025CSB210',
      branch: 'Computer Science & Eng',
      year: '1st Year',
      bio: 'Incoming freshman eager to build web apps & join open source! Learning React & Tailwind.',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['JavaScript', 'HTML5', 'CSS3', 'Python Basics', 'Git']),
      interests: JSON.stringify(['Anime', 'Web Design', 'Baking', 'Badminton']),
      role: 'student'
    },
    {
      name: 'Siddharth Roy',
      email: 'siddharth.roy@univ.edu',
      student_id: '2023MEB045',
      branch: 'Mechanical Engineering',
      year: '3rd Year',
      bio: 'Aerodynamics designer @ Team Hyperloop 🚀 3D CAD Specialist & SimScale simulation tester.',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1509390874185-57d97685e7af?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['CATIA', 'CFD', 'Ansys Fluent', 'Python', 'Rapid Prototyping']),
      interests: JSON.stringify(['Aerospace', 'Rocketry', 'Formula 1', 'Sci-Fi Books']),
      role: 'student'
    },
    {
      name: 'Kavya Singhania',
      email: 'kavya.singhania@univ.edu',
      student_id: '2024MME008',
      branch: 'Materials & Met. Eng',
      year: '2nd Year',
      bio: 'Nanomaterials enthusiast, active debater @ MUN Club, and classical Bharatnatyam dancer 💃',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Public Speaking', 'Policy Drafting', 'Materials Characterization', 'Writing']),
      interests: JSON.stringify(['Debating', 'Classical Dance', 'International Relations', 'Yoga']),
      role: 'student'
    },
    {
      name: 'Varun Kapoor',
      email: 'varun.kapoor@univ.edu',
      student_id: '2022CSB001',
      branch: 'Computer Science & Eng',
      year: '4th Year',
      bio: 'Incoming Software Engineer @ Microsoft 💼 Former Head of Tech Council. Happy to help with referrals & mock interviews.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Distributed Systems', 'C++', 'Java', 'System Design', 'Go', 'Kubernetes']),
      interests: JSON.stringify(['Mentorship', 'Fintech', 'Swimming', 'Mechanical Keyboards']),
      role: 'student'
    },
    {
      name: 'Alex Doe',
      email: 'alex.doe@university.edu',
      student_id: '21CS1001',
      roll_number: '21CS1001',
      personal_email: 'alex.doe.personal@gmail.com',
      phone_number: '+91 98765 43210',
      branch: 'Computer Science & Engineering',
      year: '3rd Year',
      semester: 'Semester 6',
      bio: 'Software engineer & tech enthusiast. Official demo student account.',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['React', 'TypeScript', 'Node.js', 'TailwindCSS']),
      interests: JSON.stringify(['AI', 'Web Development', 'Hackathons']),
      role: 'student',
      email_verified: 1
    },
    {
      name: 'Tanya Kapoor',
      email: 'tanya.kapoor@univ.edu',
      student_id: '2024AID088',
      branch: 'Artificial Intelligence & DS',
      year: '2nd Year',
      bio: 'Building intelligent conversational agents & healthcare vision tools. Lead dev @ AI Innovators 🤖',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Python', 'PyTorch', 'LangChain', 'OpenCV', 'FastAPI']),
      interests: JSON.stringify(['Generative AI', 'Robotics', 'Hackathons', 'Coffee Tasting']),
      role: 'student'
    },
    {
      name: 'Arjun Varma',
      email: 'arjun.varma@univ.edu',
      student_id: '2023CSB112',
      branch: 'Computer Science & Eng',
      year: '3rd Year',
      bio: 'Mobile app architect & Flutter enthusiast 📱 Built 3 campus utility apps with 5,000+ active peers.',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Flutter', 'Dart', 'React Native', 'Firebase', 'Kotlin']),
      interests: JSON.stringify(['App Development', 'UI Animation', 'Indie Games', 'Badminton']),
      role: 'student'
    },
    {
      name: 'Isha Malhotra',
      email: 'isha.malhotra@univ.edu',
      student_id: '2023ECB044',
      branch: 'Electronics & Comm',
      year: '3rd Year',
      bio: 'Embedded systems tinkerer & autonomous drone telemetry engineer 🚁 Drone Lab researcher.',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Embedded C', 'Arduino', 'Drone Telemetry', 'PCB Layout', 'RTOS']),
      interests: JSON.stringify(['FPV Drones', 'Space Science', 'Rock Music', 'Astronomy']),
      role: 'student'
    },
    {
      name: 'Aditya Sen',
      email: 'aditya.sen@univ.edu',
      student_id: '2024MEB031',
      branch: 'Mechanical Engineering',
      year: '2nd Year',
      bio: 'CAD modeller & automotive geek 🏎️ Working on suspension systems for Formula Bharat squad.',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['SolidWorks', 'Ansys', 'Fusion 360', '3D Printing', 'CNC']),
      interests: JSON.stringify(['Motorsport', 'Formula 1', 'Metal Fab', 'Table Tennis']),
      role: 'student'
    },
    {
      name: 'Simran Kaur',
      email: 'simran.kaur@univ.edu',
      student_id: '2022BTB015',
      branch: 'Biotechnology & Bio-Info',
      year: '4th Year',
      bio: 'Bioinformatics researcher analyzing microbial metagenomics 🧬 Aspiring computational biologist.',
      avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['BioPython', 'R', 'BLAST', 'Next-Gen Sequencing', 'Molecular Docking']),
      interests: JSON.stringify(['Genomics', 'Scientific Illustration', 'Trekking', 'Gardening']),
      role: 'student'
    },
    {
      name: 'Neeraj Chopra',
      email: 'neeraj.c@univ.edu',
      student_id: '2022CSB190',
      branch: 'Computer Science & Eng',
      year: '4th Year',
      bio: 'Full stack cloud engineer & cybersecurity auditor 🛡️ White-hat bug bounty hunter.',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Go', 'Docker', 'AWS', 'Penetration Testing', 'Kubernetes', 'GraphQL']),
      interests: JSON.stringify(['Cybersecurity', 'Linux Ricing', 'Mountain Biking', 'Chess']),
      role: 'student'
    },
    {
      name: 'Ritika Sengupta',
      email: 'ritika.sengupta@univ.edu',
      student_id: '2023DES009',
      branch: 'Design & Interaction Media',
      year: '3rd Year',
      bio: 'Product designer obsessed with micro-interactions & dark mode accessibility ✨ Created campus UI tokens.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Figma', 'User Research', 'Design Systems', 'Protopie', 'Framer']),
      interests: JSON.stringify(['Graphic Design', 'Film Photography', 'Cinema', 'Indie Pop']),
      role: 'student'
    },
    {
      name: 'Aayush Saxena',
      email: 'aayush.saxena@univ.edu',
      student_id: '2022EEB029',
      branch: 'Electrical Engineering',
      year: '4th Year',
      bio: 'Smart grids & electric powertrain researcher ⚡ Working on battery management systems for solar carts.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['MATLAB', 'Simulink', 'C++', 'Power Systems', 'BMS']),
      interests: JSON.stringify(['Clean Energy', 'Formula E', 'Chess', 'Sci-Fi Audiobooks']),
      role: 'student'
    },
    {
      name: 'Priyanka Nair',
      email: 'priyanka.nair@univ.edu',
      student_id: '2023ARC018',
      branch: 'Architecture & Planning',
      year: '3rd Year',
      bio: 'Sustainable architecture & biophilic campus design enthusiast 🏛️ Visualizing green shared spaces.',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['AutoCAD', 'Revit', 'Rhino 3D', 'Lumion', 'SketchUp']),
      interests: JSON.stringify(['Sustainable Architecture', 'Watercolor', 'Heritage Walks', 'Urban Design']),
      role: 'student'
    },
    {
      name: 'Kunal Singhal',
      email: 'kunal.singhal@univ.edu',
      student_id: '2023CHB055',
      branch: 'Chemical Engineering',
      year: '3rd Year',
      bio: 'Green chemical synthesis & membrane separation technology. Active organizer @ Clean Earth Society 🧪',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Aspen HYSYS', 'ChemCAD', 'Process Optimization', 'Technical Writing']),
      interests: JSON.stringify(['Green Technology', 'Environmental Science', 'Cricket', 'Reading']),
      role: 'student'
    },
    {
      name: 'Zoya Khan',
      email: 'zoya.khan@univ.edu',
      student_id: '2024AID104',
      branch: 'Artificial Intelligence & DS',
      year: '2nd Year',
      bio: 'NLP researcher & MUN Secretary 🌐 Fine-tuning multilingual LLMs for regional education accessibility.',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Python', 'NLP', 'Hugging Face', 'Scikit-Learn', 'SQL']),
      interests: JSON.stringify(['Multilingual AI', 'MUN', 'Public Speaking', 'Fiction Writing']),
      role: 'student'
    },
    {
      name: 'Rahul Roy',
      email: 'rahul.roy@univ.edu',
      student_id: '2024CSB220',
      branch: 'Computer Science & Eng',
      year: '2nd Year',
      bio: 'Systems geek & backend developer 🦀 Writing high-throughput async microservices in Rust & Go.',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Node.js', 'PostgreSQL', 'Redis', 'Rust', 'Docker']),
      interests: JSON.stringify(['Systems Programming', 'Open Source', 'Mechanical Keyboards', 'Gaming']),
      role: 'student'
    },
    {
      name: 'Meghna Reddy',
      email: 'meghna.reddy@univ.edu',
      student_id: '2025ECB012',
      branch: 'Electronics & Comm',
      year: '1st Year',
      bio: 'Freshman exploring IoT sensors, robotics, and smart home automation 💡 Passionate about maker culture.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['C++', 'Arduino', 'Circuit Design', 'Python', 'Soldering']),
      interests: JSON.stringify(['Robotics', 'Smart Gadgets', 'Campus Cycling', 'Photography']),
      role: 'student'
    },
    {
      name: 'Harshita Batra',
      email: 'harshita.batra@univ.edu',
      student_id: '2025DES033',
      branch: 'Design & Interaction Media',
      year: '1st Year',
      bio: '3D artist & motion graphics creator 🎨 Bringing game concepts to life with Blender & Unreal Engine 5.',
      avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Blender', 'Unreal Engine', 'Photoshop', '3D Sculpting', 'Illustration']),
      interests: JSON.stringify(['Game Design', 'Animation', 'Digital Art', 'Comic Books']),
      role: 'student'
    },
    {
      name: 'Siddharth Chawla',
      email: 'siddharth.chawla@univ.edu',
      student_id: '2023MME021',
      branch: 'Materials & Met. Eng',
      year: '3rd Year',
      bio: 'Investigating high-strength lightweight composite alloys for aerospace applications 🚀 Lab enthusiast.',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80',
      cover_image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80',
      skills: JSON.stringify(['Materials Science', 'XRD Analysis', 'SEM Imaging', 'Python', 'Lab Safety']),
      interests: JSON.stringify(['Aerospace', 'Metallurgy', 'Squash', 'Podcasting']),
      role: 'student'
    }
  ];

  const insertUser = db.prepare(`
    INSERT INTO users (name, email, password_hash, student_id, roll_number, personal_email, phone_number, branch, year, semester, bio, avatar, cover_image, skills, interests, role, email_verified)
    VALUES (@name, @email, @password_hash, @student_id, @roll_number, @personal_email, @phone_number, @branch, @year, @semester, @bio, @avatar, @cover_image, @skills, @interests, @role, @email_verified)
  `);

  for (const u of usersData) {
    insertUser.run({
      ...u,
      roll_number: u.roll_number || u.student_id,
      personal_email: u.personal_email || null,
      phone_number: u.phone_number || null,
      semester: u.semester || null,
      email_verified: u.email_verified !== undefined ? u.email_verified : 1,
      password_hash: passwordHash
    });
  }

  // 2. Comprehensive Seed Clubs (60+ clubs across all 12 categories)
  const clubsData = [
    // 1. TECHNICAL
    {
      name: 'Code2Chill',
      tagline: 'Build. Create. Innovate.',
      description: 'The premier coding, open-source and hackathon society on campus. We build production systems, organize workshops, and host hackathons.',
      category: 'Technical',
      logo: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Every Friday @ 5:30 PM',
      location: 'Lab 402, Turing Block',
      member_count: 1240,
      is_featured: 1
    },
    {
      name: 'Google Developer Student Club',
      tagline: 'Connecting developers, building impact through code.',
      description: 'Official GDSC campus chapter dedicated to coding, Google technologies, Cloud study jams, Solution Challenges, and AI bootcamps.',
      category: 'Technical',
      logo: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Bi-weekly Wednesdays @ 6:00 PM',
      location: 'Auditorium 2',
      member_count: 1520,
      is_featured: 1
    },
    {
      name: 'AI & ML Society',
      tagline: 'Demystifying deep learning & agentic intelligence.',
      description: 'Research-focused society exploring neural networks, transformer architectures, reinforcement learning, and LLM coding orchestration.',
      category: 'Technical',
      logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Thursdays @ 6:00 PM',
      location: 'AI Research Center, Room 204',
      member_count: 890,
      is_featured: 1
    },
    {
      name: 'Cybersecurity Club',
      tagline: 'Defend, exploit, secure.',
      description: 'Ethical hacking, cryptography, security coding, vulnerability research, and competitive Capture The Flag (CTF) squad.',
      category: 'Technical',
      logo: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Saturdays @ 4:00 PM',
      location: 'Cyber Defense Lab 101',
      member_count: 640,
      is_featured: 0
    },
    {
      name: 'Robotics Club',
      tagline: 'Forging autonomous machines & battlebots.',
      description: 'Designing autonomous rovers, embedded coding, combat bots, and micro-aerial vehicles. Representing university in national robocon.',
      category: 'Technical',
      logo: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Saturdays @ 10:00 AM',
      location: 'Maker Space, Mechanical Block',
      member_count: 780,
      is_featured: 1
    },
    {
      name: 'Competitive Programming Club',
      tagline: 'Mastering algorithms, coding, and time complexities.',
      description: 'Dedicated to competitive coding, algorithmic problem solving, Codeforces sprints, LeetCode ladders, and ICPC regional preparations.',
      category: 'Technical',
      logo: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Tuesdays & Sundays @ 7:00 PM',
      location: 'Computer Center Lab A',
      member_count: 520,
      is_featured: 0
    },

    // 2. CULTURAL
    {
      name: 'Rangmanch',
      tagline: 'Where emotions take center stage.',
      description: 'The premier theater and street play society on campus. Known for powerful social nukkad nataks and full-length stage productions.',
      category: 'Cultural',
      logo: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Mon, Wed, Fri @ 5:30 PM',
      location: 'Open Air Amphitheatre',
      member_count: 620,
      is_featured: 1
    },
    {
      name: 'Nritya',
      tagline: 'Expression through motion & rhythm.',
      description: 'Campus dance troupe celebrating classical Bharatanatyam, Kathak, contemporary lyrical, and high-energy urban hip-hop.',
      category: 'Cultural',
      logo: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Daily @ 6:00 PM',
      location: 'SAC Dance Studio 1',
      member_count: 740,
      is_featured: 1
    },
    {
      name: 'Sanskriti Society',
      tagline: 'Celebrating India’s rich heritage & traditions.',
      description: 'Dedicated to preserving cultural festivals, traditional craft exhibitions, folk performances, and heritage appreciation tours.',
      category: 'Cultural',
      logo: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Saturdays @ 3:00 PM',
      location: 'Cultural Heritage Hall',
      member_count: 480,
      is_featured: 0
    },
    {
      name: 'Drama Society',
      tagline: 'Scripting stories, living characters.',
      description: 'English drama and cinematic performance society performing contemporary plays, one-act competitions, and improv comedy.',
      category: 'Cultural',
      logo: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Thursdays @ 6:00 PM',
      location: 'Main Auditorium Green Room',
      member_count: 390,
      is_featured: 0
    },
    {
      name: 'Heritage Club',
      tagline: 'Connecting past wisdom with modern minds.',
      description: 'Exploring archaeological archives, historical monuments, architectural evolution, and oral storytelling traditions.',
      category: 'Cultural',
      logo: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Sundays @ 11:00 AM',
      location: 'Library Seminar Wing',
      member_count: 290,
      is_featured: 0
    },
    {
      name: 'Literary Society',
      tagline: 'Where words kindle revolutions.',
      description: 'Debating championships, Model UN simulations, creative poetry slams, book discussions, and campus literary journals.',
      category: 'Cultural',
      logo: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Wednesdays @ 5:30 PM',
      location: 'Central Library Conference Hall',
      member_count: 510,
      is_featured: 0
    },

    // 3. SPORTS
    {
      name: 'Football Club',
      tagline: 'Passionate football, tactical masterclasses.',
      description: 'Inter-college sports leagues, tactical training drills, weekend fixtures, and collegiate football tournaments.',
      category: 'Sports',
      logo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Daily @ 6:00 AM & 5:30 PM',
      location: 'University Football Turf',
      member_count: 980,
      is_featured: 1
    },
    {
      name: 'Basketball Club',
      tagline: 'Fast breaks, high arches, pure hustle.',
      description: 'Men & women basketball squads, 3x3 half-court tournaments, and varsity league matches under floodlights.',
      category: 'Sports',
      logo: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1519766304817-4f37bda74a29?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Tue, Thu, Sat @ 5:00 PM',
      location: 'Outdoor Basketball Courts',
      member_count: 540,
      is_featured: 0
    },
    {
      name: 'Cricket Club',
      tagline: 'Gentleman’s game, fierce campus rivalries.',
      description: 'Host of the Chancellor’s Trophy T20 League, inter-branch tournaments, and intensive leather ball net practice.',
      category: 'Sports',
      logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1531415074868-036b1c57e329?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Wed & Sun @ 3:00 PM',
      location: 'Cricket Pavilion & Nets',
      member_count: 830,
      is_featured: 0
    },
    {
      name: 'Badminton Club',
      tagline: 'Smash with precision, glide across the court.',
      description: 'State-of-the-art wooden indoor courts, doubles ladders, beginner clinics, and inter-university shuttles.',
      category: 'Sports',
      logo: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1613918108466-292b78a8ef95?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Mon, Wed, Fri @ 6:00 PM',
      location: 'Indoor Badminton Arena',
      member_count: 670,
      is_featured: 0
    },
    {
      name: 'Volleyball Club',
      tagline: 'Spike the limit, set the standard.',
      description: 'Outdoor beach volleyball court and hardcourt matches, national tournament training, and inter-hostel matches.',
      category: 'Sports',
      logo: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1592656094267-764a45160876?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Daily @ 5:30 PM',
      location: 'Volleyball Courts Near Hostel 3',
      member_count: 420,
      is_featured: 0
    },
    {
      name: 'Athletics Club',
      tagline: 'Faster, higher, stronger every morning.',
      description: 'Track and field events, 400m synthetic track sprints, distance running, cross-country marathons, and fitness coaching.',
      category: 'Sports',
      logo: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Every morning @ 6:00 AM',
      location: 'University Sports Stadium Track',
      member_count: 510,
      is_featured: 0
    },

    // 4. ENTREPRENEURSHIP
    {
      name: 'E-Cell',
      tagline: 'Incubating student founders into unicorn builders.',
      description: 'Incubating student startups, hosting angel investor panels, startup pitch weekends, and the annual flagship E-Summit.',
      category: 'Entrepreneurship',
      logo: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Mondays @ 5:00 PM',
      location: 'Incubation Center, Room 101',
      member_count: 1150,
      is_featured: 1
    },
    {
      name: 'Startup Society',
      tagline: 'From napkin idea to Product-Market Fit.',
      description: 'Weekly co-founder speed dating, pitch deck teardowns, seed grant support, and direct connections to venture capitalists.',
      category: 'Entrepreneurship',
      logo: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Wednesdays @ 6:00 PM',
      location: 'Innovation Hub Lounge',
      member_count: 730,
      is_featured: 0
    },
    {
      name: 'Business & Finance Club',
      tagline: 'Navigating markets, valuation, and capital.',
      description: 'Corporate valuation, case study competitions, private equity models, and investment banking prep sessions.',
      category: 'Entrepreneurship',
      logo: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Fridays @ 4:30 PM',
      location: 'Management Block Room 302',
      member_count: 610,
      is_featured: 0
    },
    {
      name: 'Investment Club',
      tagline: 'Managing real mock portfolios & stock strategies.',
      description: 'Algorithmic trading, equity research, derivatives strategies, and student-managed virtual hedge funds.',
      category: 'Entrepreneurship',
      logo: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Saturdays @ 11:00 AM',
      location: 'Finance Lab, Turing Block',
      member_count: 580,
      is_featured: 0
    },
    {
      name: 'Marketing Society',
      tagline: 'Crafting viral narratives & growth flywheels.',
      description: 'Growth marketing, brand positioning, performance ads, influencer campaigns, and campus product launches.',
      category: 'Entrepreneurship',
      logo: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Tuesdays @ 5:00 PM',
      location: 'Seminar Hall 4',
      member_count: 490,
      is_featured: 0
    },
    {
      name: 'Young Entrepreneurs Club',
      tagline: 'Early builders, bold experiments.',
      description: 'Empowering freshman and sophomore creators to launch micro-SaaS, DTC physical products, and freelance agencies.',
      category: 'Entrepreneurship',
      logo: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Thursdays @ 6:00 PM',
      location: 'Student Innovation Pavillion',
      member_count: 360,
      is_featured: 0
    },

    // 5. MUSIC
    {
      name: 'Music Society',
      tagline: 'Uniting genres, igniting souls.',
      description: 'Campus collective of instrumentalists, vocalists, audio engineers, and music producers. Jam sessions and fest concerts.',
      category: 'Music',
      logo: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Tuesdays & Thursdays @ 6:30 PM',
      location: 'Music Studio, SAC',
      member_count: 940,
      is_featured: 1
    },
    {
      name: 'Western Music Club',
      tagline: 'Rock, metal, jazz & blues under high voltage.',
      description: 'Electric riffs, drum solos, brass sections, and full live band cover sets for university festivals.',
      category: 'Music',
      logo: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Wednesdays @ 6:00 PM',
      location: 'Acoustic Soundstage',
      member_count: 610,
      is_featured: 0
    },
    {
      name: 'Indian Classical Music Club',
      tagline: 'Ragas, talas, and timeless serenity.',
      description: 'Sitar, flute, tabla, harmonium, and classical Carnatic/Hindustani vocal training and baithak performances.',
      category: 'Music',
      logo: 'https://images.unsplash.com/photo-1520523839898-507124cd5371?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Saturdays @ 5:00 PM',
      location: 'Classical Music Room 202',
      member_count: 380,
      is_featured: 0
    },
    {
      name: 'Beatbox Club',
      tagline: 'Mouth percussion, vocal basslines, pure rhythm.',
      description: 'Loopstation workshops, technical beatboxing battles, acoustic acapella arrangements, and cipher circles.',
      category: 'Music',
      logo: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Fridays @ 6:00 PM',
      location: 'SAC Lawns',
      member_count: 270,
      is_featured: 0
    },
    {
      name: 'Band Society',
      tagline: 'Original indie tracks, unforgettable concerts.',
      description: 'Providing recording gear, DAW production suites, band mixing assistance, and organizing Battle of the Bands.',
      category: 'Music',
      logo: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Mon & Fri @ 7:00 PM',
      location: 'Studio 3, SAC',
      member_count: 530,
      is_featured: 0
    },
    {
      name: 'Acoustic Club',
      tagline: 'Warm melodies around the bonfire.',
      description: 'Fingerstyle acoustic guitar, ukulele circles, unplugged harmonies, and relaxing evening open mics on the quad.',
      category: 'Music',
      logo: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Thursdays @ 7:30 PM',
      location: 'Library Lawns',
      member_count: 490,
      is_featured: 0
    },

    // 6. ARTS
    {
      name: 'Art Society',
      tagline: 'Coloring canvas, shaping imaginations.',
      description: 'Oil paintings, watercolors, mural designs on campus walls, clay pottery, and annual visual art galas.',
      category: 'Arts',
      logo: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Saturdays @ 2:00 PM',
      location: 'Fine Arts Studio 1',
      member_count: 670,
      is_featured: 1
    },
    {
      name: 'Design Club',
      tagline: 'Where aesthetics meet user empathy.',
      description: 'UI/UX systems, product design sprints, typography workshops, Figma components, and mobile app interfaces.',
      category: 'Arts',
      logo: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Thursdays @ 5:00 PM',
      location: 'Design Studio 3B',
      member_count: 820,
      is_featured: 1
    },
    {
      name: 'Sketching Club',
      tagline: 'Every line tells an untold story.',
      description: 'Charcoal rendering, live figure drawing, architectural plein-air sketching, and daily inktober challenges.',
      category: 'Arts',
      logo: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Wednesdays @ 4:30 PM',
      location: 'Architecture Quad',
      member_count: 340,
      is_featured: 0
    },
    {
      name: 'Digital Art Club',
      tagline: 'Stylus strokes, 3D renders, infinite pixels.',
      description: 'Procreate painting, Blender 3D character modeling, concept art for games, and motion graphics tutorials.',
      category: 'Arts',
      logo: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Fridays @ 5:30 PM',
      location: 'Multimedia Lab 2',
      member_count: 590,
      is_featured: 0
    },
    {
      name: 'Creative Arts Society',
      tagline: 'Innovating with mixed media & papercraft.',
      description: 'Origami, resin art, festival installations, sustainable sculpture making, and handicraft bazaars.',
      category: 'Arts',
      logo: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Sundays @ 10:30 AM',
      location: 'Craft Workshop Center',
      member_count: 280,
      is_featured: 0
    },
    {
      name: 'Illustration Club',
      tagline: 'Characters, comics, and visual storyboards.',
      description: 'Manga drawing, comic strip creation, graphic novel storytelling, and illustrated editorial artwork.',
      category: 'Arts',
      logo: 'https://images.unsplash.com/photo-1582561424760-0321d75e81fa?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Tuesdays @ 5:30 PM',
      location: 'Design Studio 1',
      member_count: 310,
      is_featured: 0
    },

    // 7. PHOTOGRAPHY
    {
      name: 'Photography Club',
      tagline: 'Freezing timeless campus memories.',
      description: 'Shutter speeds, aperture mastery, portrait shoots, golden hour photo walks, and festival event coverage.',
      category: 'Photography',
      logo: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Saturdays @ 4:30 PM',
      location: 'Media Center Darkroom',
      member_count: 780,
      is_featured: 1
    },
    {
      name: 'Film & Photography Society',
      tagline: 'Cinematic storytelling behind the lens.',
      description: 'Directing short documentaries, color grading in DaVinci Resolve, lighting masterclasses, and photography expos.',
      category: 'Photography',
      logo: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Wednesdays @ 5:00 PM',
      location: 'Film Screening Room 102',
      member_count: 540,
      is_featured: 0
    },
    {
      name: 'Street Photography Club',
      tagline: 'Raw human stories in everyday moments.',
      description: 'Candid urban photography, black and white street portraits, city exploration walks, and photojournalism.',
      category: 'Photography',
      logo: 'https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Sundays @ 7:00 AM',
      location: 'Clock Tower Main Plaza',
      member_count: 360,
      is_featured: 0
    },
    {
      name: 'Visual Arts Club',
      tagline: 'Composing visual balance & optical rhythm.',
      description: 'Fine art photography, macro lens experiments, abstract lighting setups, and gallery curation.',
      category: 'Photography',
      logo: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Thursdays @ 6:00 PM',
      location: 'Visual Arts Studio',
      member_count: 310,
      is_featured: 0
    },
    {
      name: 'Cinematography Club',
      tagline: 'Crafting 24-frames-per-second magic.',
      description: 'Gimbal movement, drone videography, anamorphic lens techniques, and student festival film shoots.',
      category: 'Photography',
      logo: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Fridays @ 5:00 PM',
      location: 'Media Studio B',
      member_count: 450,
      is_featured: 0
    },

    // 8. GAMING
    {
      name: 'Esports Club',
      tagline: 'Competitive gaming, collegiate dominance.',
      description: 'Host of campus LAN championships, university esports leagues in Valorant, CS2, Rocket League, and DOTA 2.',
      category: 'Gaming',
      logo: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Daily @ 7:00 PM',
      location: 'Esports Arena, SAC 2nd Floor',
      member_count: 1180,
      is_featured: 1
    },
    {
      name: 'Gaming Society',
      tagline: 'For all gamers: casual, co-op, and speedrunners.',
      description: 'Console game nights, Smash Bros tournaments, Mario Kart parties, Soulsborne challenges, and retro arcade emulation.',
      category: 'Gaming',
      logo: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Fridays & Saturdays @ 8:00 PM',
      location: 'Student Gaming Lounge',
      member_count: 850,
      is_featured: 0
    },
    {
      name: 'Valorant Club',
      tagline: 'Click heads, execute lineups, claim radiant.',
      description: 'Ranked 5v5 scrimmages, custom tournaments, radiant coaching sessions, and watch parties for VCT Masters.',
      category: 'Gaming',
      logo: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Every Weekend @ 6:00 PM',
      location: 'Computer Center LAN Room',
      member_count: 720,
      is_featured: 0
    },
    {
      name: 'FIFA Club',
      tagline: 'Tiki-taka on the virtual pitch.',
      description: 'PS5 & Xbox FIFA / EA FC 24 knockout cups, Ultimate Team squad battles, and weekend tournament nights.',
      category: 'Gaming',
      logo: 'https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Wed & Sat @ 7:00 PM',
      location: 'SAC Console Hub',
      member_count: 490,
      is_featured: 0
    },
    {
      name: 'BGMI Club',
      tagline: 'Drop pochinki, secure the chicken dinner.',
      description: 'Custom room matches, squad strategies, gyro drill clinics, and university mobile esports championships.',
      category: 'Gaming',
      logo: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Sundays @ 5:00 PM',
      location: 'Online / SAC Quad',
      member_count: 640,
      is_featured: 0
    },
    {
      name: 'Game Development Club',
      tagline: 'Code mechanics, craft worlds in Unreal & Unity.',
      description: '48-hour game jams, pixel art creation, HLSL shaders, C# scripting, and publishing student indie games on Steam & Itch.io.',
      category: 'Gaming',
      logo: 'https://images.unsplash.com/photo-1556438064-2d7646166914?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Tuesdays @ 6:00 PM',
      location: 'Innovation Lab 301',
      member_count: 530,
      is_featured: 0
    },

    // 9. ACADEMIC
    {
      name: 'Mathematics Society',
      tagline: 'Exploring the elegance of pure & applied math.',
      description: 'Number theory colloquiums, Putnam math competitions, cryptography proofs, and calculus workshops.',
      category: 'Academic',
      logo: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Wednesdays @ 5:00 PM',
      location: 'Math Department Hall A',
      member_count: 420,
      is_featured: 0
    },
    {
      name: 'Physics Society',
      tagline: 'Unraveling quantum mechanics & spacetime.',
      description: 'Quantum computing discussions, particle physics journals, relativity workshops, and observatory visits.',
      category: 'Academic',
      logo: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Thursdays @ 5:30 PM',
      location: 'Physics Block Seminar Room',
      member_count: 380,
      is_featured: 0
    },
    {
      name: 'Research Club',
      tagline: 'From hypothesis to IEEE publication.',
      description: 'Guidance on undergraduate research grants, LaTeX typesetting, patent filing, and paper peer-review.',
      category: 'Academic',
      logo: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Saturdays @ 11:00 AM',
      location: 'Central Library Research Wing',
      member_count: 460,
      is_featured: 0
    },
    {
      name: 'Debate Society',
      tagline: 'Sharp arguments, eloquent conviction.',
      description: 'British Parliamentary debates, Asian Parliamentary formats, and National Debate Tournaments.',
      category: 'Academic',
      logo: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Mondays & Fridays @ 6:00 PM',
      location: 'Auditorium 3',
      member_count: 530,
      is_featured: 0
    },
    {
      name: 'Economics Club',
      tagline: 'Analyzing macroeconomic trends & game theory.',
      description: 'Monetary policy simulations, behavioral economics experiments, fiscal analysis, and case challenges.',
      category: 'Academic',
      logo: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Tuesdays @ 4:30 PM',
      location: 'Humanities Block Room 201',
      member_count: 350,
      is_featured: 0
    },
    {
      name: 'Science Society',
      tagline: 'Hands-on discovery across natural sciences.',
      description: 'Chemistry demonstrations, biological microscopy, interdisciplinary science fairs, and outreach to local schools.',
      category: 'Academic',
      logo: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Fridays @ 4:00 PM',
      location: 'Science Discovery Center',
      member_count: 310,
      is_featured: 0
    },

    // 10. SOCIAL & COMMUNITY
    {
      name: 'NSS',
      tagline: 'Not me, but you — Community service first.',
      description: 'National Service Scheme chapter organizing blood donation drives, village empowerment camps, and education for underprivileged children.',
      category: 'Social & Community',
      logo: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Sundays @ 9:00 AM',
      location: 'Community Center 1',
      member_count: 1320,
      is_featured: 1
    },
    {
      name: 'Community Service Club',
      tagline: 'Extending compassion beyond the campus walls.',
      description: 'Weekend food distribution drives, elderly care visits, clothing donation drives, and disaster relief campaigns.',
      category: 'Social & Community',
      logo: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Saturdays @ 10:00 AM',
      location: 'SAC Social Wing',
      member_count: 650,
      is_featured: 0
    },
    {
      name: 'Environment Club',
      tagline: 'Restoring green balance & biodiversity.',
      description: 'Campus tree plantations, lake conservation, waste segregation audits, and bird watching expeditions.',
      category: 'Social & Community',
      logo: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1509390874185-57d97685e7af?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Fridays @ 5:00 PM',
      location: 'Botanical Garden Lawns',
      member_count: 580,
      is_featured: 0
    },
    {
      name: 'Mental Wellness Community',
      tagline: 'A safe, empathetic haven for every student.',
      description: 'Peer counseling, mindfulness meditation, stress relief puppy days, and destigmatizing mental health on campus.',
      category: 'Social & Community',
      logo: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Thursdays @ 6:00 PM',
      location: 'Wellness Lounge, Health Center',
      member_count: 490,
      is_featured: 0
    },
    {
      name: 'Blood Donation Society',
      tagline: 'Give blood, save lives, spark hope.',
      description: 'Maintaining a 24/7 emergency campus donor helpline, blood group registry, and mega blood donation camps with Red Cross.',
      category: 'Social & Community',
      logo: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Bi-monthly Tuesdays @ 5:00 PM',
      location: 'Campus Health Clinic',
      member_count: 730,
      is_featured: 0
    },
    {
      name: 'Sustainability Club',
      tagline: 'Driving zero waste & renewable energy on campus.',
      description: 'Single-use plastic bans, composting student canteen food waste, solar energy workshops, and carbon footprint audits.',
      category: 'Social & Community',
      logo: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1509390874185-57d97685e7af?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Wednesdays @ 5:00 PM',
      location: 'Eco Innovation Center',
      member_count: 420,
      is_featured: 0
    },

    // 11. MEDIA & CONTENT
    {
      name: 'Media Club',
      tagline: 'Broadcasting campus stories to the world.',
      description: 'Official university video journalism, fest aftermovies, livestreaming sports events, and high-production broadcasts.',
      category: 'Media & Content',
      logo: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Mondays @ 5:30 PM',
      location: 'Media Center Studio 1',
      member_count: 810,
      is_featured: 1
    },
    {
      name: 'Content Creators Club',
      tagline: 'Reels, YouTube, storytelling & viral media.',
      description: 'Scriptwriting, video editing in Premiere & CapCut, thumbnail strategy, and collaborative campus creator meetups.',
      category: 'Media & Content',
      logo: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Wednesdays @ 6:00 PM',
      location: 'Creator Lab, Innovation Pavilion',
      member_count: 670,
      is_featured: 0
    },
    {
      name: 'Journalism Society',
      tagline: 'Investigative integrity, fearless truth.',
      description: 'Student-run campus newspaper, investigative exposés, faculty interviews, and opinion editorials.',
      category: 'Media & Content',
      logo: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Tuesdays @ 5:00 PM',
      location: 'Press Bureau, Library 3rd Floor',
      member_count: 420,
      is_featured: 0
    },
    {
      name: 'Podcast Club',
      tagline: 'Conversations that provoke, inspire, and entertain.',
      description: 'Host of "The Campus Mic" podcast with soundproof audio recording booths, interviewing notable alumni, founders, and professors.',
      category: 'Media & Content',
      logo: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Thursdays @ 6:30 PM',
      location: 'Soundproof Booth B, Pavilion',
      member_count: 360,
      is_featured: 0
    },
    {
      name: 'Film Club',
      tagline: 'Cinema appreciation, critiques & auteur directing.',
      description: 'Weekly world cinema screenings, film festival entries, screenwriting workshops, and director retrospectives.',
      category: 'Media & Content',
      logo: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Fridays @ 7:00 PM',
      location: 'Mini Cinema Hall',
      member_count: 490,
      is_featured: 0
    },
    {
      name: 'Social Media Society',
      tagline: 'Managing viral channels & campus trends.',
      description: 'Managing official student community pages, memes, fest PR campaigns, and digital engagement analytics.',
      category: 'Media & Content',
      logo: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Saturdays @ 3:30 PM',
      location: 'Media Center Lounge',
      member_count: 530,
      is_featured: 0
    },

    // 12. OTHER
    {
      name: 'Astronomy Society',
      tagline: 'Looking beyond the horizon to the cosmos.',
      description: 'Telescope stargazing nights on the library rooftop, astrophotography, tracking meteor showers, and planetary observing.',
      category: 'Other',
      logo: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Clear sky nights @ 9:00 PM',
      location: 'Observatory Rooftop',
      member_count: 560,
      is_featured: 1
    },
    {
      name: 'Culinary Arts Club',
      tagline: 'Flavors, gourmet baking, and culinary mastery.',
      description: 'Baking masterclasses, regional cuisine cook-offs, knife skill tutorials, and organizing the annual campus food fest.',
      category: 'Other',
      logo: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Saturdays @ 3:00 PM',
      location: 'Food Tech Kitchen Lab',
      member_count: 480,
      is_featured: 0
    },
    {
      name: 'Chess Club',
      tagline: 'Tactics, grandmaster gambits, time scrambles.',
      description: 'Blitz & rapid swiss tournaments, opening theory masterclasses, puzzle solving sessions, and simultaneous exhibitions.',
      category: 'Other',
      logo: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1586165368502-1bad197a6461?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Tuesdays & Thursdays @ 5:30 PM',
      location: 'SAC Board Games Lounge',
      member_count: 610,
      is_featured: 0
    },
    {
      name: 'Language Exchange Society',
      tagline: 'Connecting cultures through spoken tongues.',
      description: 'Language practice circles in French, Japanese, German, Spanish, Korean, and cultural exchange workshops.',
      category: 'Other',
      logo: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Wednesdays @ 5:30 PM',
      location: 'Language Lab, Humanities Block',
      member_count: 390,
      is_featured: 0
    },
    {
      name: 'Anime & Manga Society',
      tagline: 'Celebrating anime art, lore, and cosplay.',
      description: 'Weekly seasonal anime screenings, manga library swaps, cosplay craftsmanship, and Japanese pop-culture trivia.',
      category: 'Other',
      logo: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Sundays @ 4:00 PM',
      location: 'SAC Media Room',
      member_count: 720,
      is_featured: 0
    },
    {
      name: 'Board Games Club',
      tagline: 'Strategy, diplomacy, and tabletop fun.',
      description: 'Catan, Settlers, Dungeons & Dragons campaigns, Secret Hitler, Wingspan, and relaxing tabletop sessions.',
      category: 'Other',
      logo: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=300&q=80',
      cover_image: 'https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&w=1200&q=80',
      meeting_time: 'Fridays @ 6:00 PM',
      location: 'SAC Lounge Room 104',
      member_count: 410,
      is_featured: 0
    }
  ];

  const insertClub = db.prepare(`
    INSERT INTO clubs (name, tagline, description, category, logo, cover_image, meeting_time, location, member_count, is_featured)
    VALUES (@name, @tagline, @description, @category, @logo, @cover_image, @meeting_time, @location, @member_count, @is_featured)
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
  insertClubMember.run(3, 2, 'admin'); // Ananya in AI Society
  insertClubMember.run(3, 1, 'member');
  insertClubMember.run(4, 7, 'lead');  // Kabir leads CyberSec
  insertClubMember.run(5, 3, 'lead');  // Rohan leads Robotics
  insertClubMember.run(6, 1, 'member');
  insertClubMember.run(7, 4, 'admin');
  insertClubMember.run(8, 15, 'lead'); // Kavya in Nritya
  insertClubMember.run(13, 12, 'lead'); // Ishaan leads Football
  insertClubMember.run(19, 5, 'lead'); // Vikram leads E-Cell
  insertClubMember.run(25, 6, 'lead'); // Meera leads Music Society
  insertClubMember.run(31, 4, 'lead'); // Sneha leads Design Club
  insertClubMember.run(37, 10, 'lead'); // Rhea leads Photography
  insertClubMember.run(43, 7, 'lead'); // Esports Club
  insertClubMember.run(49, 16, 'lead'); // Math Society
  insertClubMember.run(55, 8, 'lead'); // NSS
  insertClubMember.run(61, 10, 'lead'); // Media Club
  insertClubMember.run(67, 12, 'lead'); // Astronomy Club

  // 3. Seed Events (Upcoming Events + 24 Rich Past Events with is_past = 1)
  const eventsData = [
    // UPCOMING EVENTS (is_past = 0)
    {
      club_id: 1,
      title: 'HackCampus 2026: 36-Hour National Hackathon',
      description: 'The biggest flagship hackathon on campus! Over $10,000 in prizes, top tech mentors, exciting swag bags, and direct interviews with top sponsor startups.',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
      location: 'Main Auditorium & Innovation Labs',
      event_date: 'March 14-15, 2026',
      event_time: '09:00 AM Onwards',
      category: 'Technical',
      organizer_name: 'Code2Chill',
      organizer_id: 1,
      is_featured: 1,
      is_past: 0
    },
    {
      club_id: 7,
      title: 'Spring Euphoria 2026: Annual Cultural Fest',
      description: '3 days of electrifying concerts, battle of the bands, fashion parades, dance battles, food carnival, and celebrity headliner performance!',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
      location: 'Open Air Amphitheatre',
      event_date: 'March 27-29, 2026',
      event_time: '05:00 PM - 11:00 PM',
      category: 'Cultural',
      organizer_name: 'Rangmanch & Cultural Council',
      organizer_id: 6,
      is_featured: 1,
      is_past: 0
    },
    {
      club_id: 19,
      title: 'E-Summit 2026: Founders & Investor Conclave',
      description: 'Connect with 20+ VC funds, pitch your early-stage venture at the Shark Tank arena, and attend masterclasses by unicorn founders.',
      image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80',
      location: 'Management Block Auditorium',
      event_date: 'April 05, 2026',
      event_time: '10:00 AM - 06:00 PM',
      category: 'Entrepreneurship',
      organizer_name: 'E-Cell',
      organizer_id: 5,
      is_featured: 1,
      is_past: 0
    },
    {
      club_id: 2,
      title: 'Workshop: LLM Agents & Local RAG Pipelines',
      description: 'Hands-on coding workshop on building autonomous AI agents using LangChain, Ollama, and vector embeddings.',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
      location: 'Seminar Hall 3, Turing Block',
      event_date: 'Feb 28, 2026',
      event_time: '04:00 PM - 07:00 PM',
      category: 'Technical',
      organizer_name: 'Google Developer Student Club',
      organizer_id: 2,
      is_featured: 0,
      is_past: 0
    },
    {
      club_id: 5,
      title: 'RoboWars 2026: Combat Bot Championship',
      description: '15kg & 30kg metal-crushing combat robots clash in a reinforced steel battle arena! Spectators welcome.',
      image: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=1200&q=80',
      location: 'Mechanical Quadrangle',
      event_date: 'March 08, 2026',
      event_time: '02:00 PM - 08:00 PM',
      category: 'Technical',
      organizer_name: 'Robotics Club',
      organizer_id: 3,
      is_featured: 0,
      is_past: 0
    },

    // 24 RICH PAST EVENTS (is_past = 1)
    {
      club_id: 1,
      title: 'HackCampus 2025: National Hackathon',
      description: '36 hours of non-stop innovation where 120 student teams built full-stack solutions, generative AI prototypes, and decentralized apps.',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
      location: 'Main Auditorium',
      event_date: 'Oct 18, 2025',
      event_time: '09:00 AM',
      category: 'Technical',
      organizer_name: 'Code2Chill',
      organizer_id: 1,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 25,
      title: 'Battle of the Bands: Live Amplified',
      description: '12 campus bands battled under stadium floodlights with thunderous guitar solos, explosive drum rhythms, and 3,000 screaming students.',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
      location: 'Open Air Amphitheatre',
      event_date: 'Nov 12, 2025',
      event_time: '06:00 PM',
      category: 'Music',
      organizer_name: 'Music Society',
      organizer_id: 6,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 13,
      title: 'Inter-College Football Derby Final',
      description: 'A historic 90-minute thriller that went down to penalty shootouts under torrential campus rain. CSE clinched the championship cup.',
      image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
      location: 'Main Stadium Turf',
      event_date: 'Dec 05, 2025',
      event_time: '04:30 PM',
      category: 'Sports',
      organizer_name: 'Football Club',
      organizer_id: 12,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 19,
      title: 'E-Summit 2025: Angel Pitch Arena',
      description: '18 student startups pitched live before marquee angel investors and venture funds, raising $120,000 in total prototype capital.',
      image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80',
      location: 'Management Hall 1',
      event_date: 'Sept 22, 2025',
      event_time: '10:00 AM',
      category: 'Entrepreneurship',
      organizer_name: 'E-Cell',
      organizer_id: 5,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 31,
      title: 'Annual Design & Visual Media Expo',
      description: 'A curated visual showcase of 200+ student Figma interfaces, 3D character renders, kinetic typography, and physical poster designs.',
      image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1200&q=80',
      location: 'Design Studio 3B',
      event_date: 'Nov 28, 2025',
      event_time: '11:00 AM',
      category: 'Arts',
      organizer_name: 'Design Club',
      organizer_id: 4,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 37,
      title: 'Campus Shutter Walk & Sunset Gallery',
      description: 'Over 80 campus photographers documented vintage architecture and twilight reflections, followed by a live photo exhibition.',
      image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80',
      location: 'Clock Tower Lawns',
      event_date: 'Oct 30, 2025',
      event_time: '04:30 PM',
      category: 'Photography',
      organizer_name: 'Photography Club',
      organizer_id: 10,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 43,
      title: 'Inter-University Esports Masters: Valorant',
      description: '32 collegiate teams battled on LAN over 3 action-packed days with live Twitch commentary and a packed arena crowd.',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
      location: 'Student Gaming Lounge',
      event_date: 'Jan 14, 2026',
      event_time: '02:00 PM',
      category: 'Gaming',
      organizer_name: 'Esports Club',
      organizer_id: 7,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 2,
      title: 'Google Cloud Community Day 2025',
      description: 'Deep dive keynotes by Google Developer Experts on BigQuery, Vertex AI, Kubernetes infrastructure, and cloud security.',
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
      location: 'Auditorium 2',
      event_date: 'Aug 19, 2025',
      event_time: '09:30 AM',
      category: 'Technical',
      organizer_name: 'Google Developer Student Club',
      organizer_id: 2,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 4,
      title: 'CyberDefense CTF Championship',
      description: '24 hours of intense reverse engineering, binary exploitation, and cryptography hacking with 40 competing university squads.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
      location: 'Cyber Defense Lab',
      event_date: 'Dec 18, 2025',
      event_time: '12:00 PM',
      category: 'Technical',
      organizer_name: 'Cybersecurity Club',
      organizer_id: 7,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 8,
      title: 'Nritya Dance Showcase: Rhythms of India',
      description: 'A spellbinding evening of classical Indian fusion, semi-classical compositions, and synchronized contemporary dance storytelling.',
      image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80',
      location: 'Main Auditorium',
      event_date: 'Nov 04, 2025',
      event_time: '06:30 PM',
      category: 'Cultural',
      organizer_name: 'Nritya',
      organizer_id: 15,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 5,
      title: 'RoboWars 2025: National Combat Arena',
      description: 'Heavyweight spinners, flippers, and pneumatic axes collided in our custom reinforced steel battle enclosure.',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
      location: 'Mechanical Quad',
      event_date: 'Oct 08, 2025',
      event_time: '01:00 PM',
      category: 'Technical',
      organizer_name: 'Robotics Club',
      organizer_id: 3,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 7,
      title: 'Rangmanch Nukkad Natak Street Fest',
      description: '8 powerful street plays performed across the central campus quad addressing digital mental health and environmental conservation.',
      image: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=1200&q=80',
      location: 'Central Fountain Quad',
      event_date: 'Sept 15, 2025',
      event_time: '04:30 PM',
      category: 'Cultural',
      organizer_name: 'Rangmanch',
      organizer_id: 6,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 55,
      title: 'Mega Blood Donation Camp 2025',
      description: 'In partnership with the Red Cross, campus volunteers organized a record-breaking drive collecting 620 units of blood.',
      image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=80',
      location: 'Health Care Center',
      event_date: 'Oct 02, 2025',
      event_time: '08:00 AM',
      category: 'Social & Community',
      organizer_name: 'NSS',
      organizer_id: 8,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 67,
      title: 'Stargazing Night: Saturn Rings & Lunar Craters',
      description: 'Over 300 students observed the rings of Saturn and deep nebulae through 10-inch Dobsonian telescopes under clear skies.',
      image: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1200&q=80',
      location: 'Observatory Rooftop',
      event_date: 'Nov 19, 2025',
      event_time: '08:30 PM',
      category: 'Other',
      organizer_name: 'Astronomy Society',
      organizer_id: 12,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 14,
      title: 'Inter-Branch Basketball Championship 2025',
      description: 'High-flying dunks and buzzer-beater 3-pointers as Mechanical defeated ECE in an electrifying overtime final.',
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80',
      location: 'Basketball Arena',
      event_date: 'Dec 12, 2025',
      event_time: '05:30 PM',
      category: 'Sports',
      organizer_name: 'Basketball Club',
      organizer_id: 12,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 61,
      title: 'Short Film Premiere & Director Q&A',
      description: 'Screening of 5 student-directed indie short films with behind-the-scenes cinematography breakdowns and cast discussions.',
      image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80',
      location: 'Mini Cinema Theatre',
      event_date: 'Jan 20, 2026',
      event_time: '06:00 PM',
      category: 'Media & Content',
      organizer_name: 'Media Club',
      organizer_id: 10,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 48,
      title: '48-Hour Campus Game Jam 2025',
      description: 'Developers, 3D artists, and sound designers teamed up over 48 hours to build 16 original playable indie games.',
      image: 'https://images.unsplash.com/photo-1556438064-2d7646166914?auto=format&fit=crop&w=1200&q=80',
      location: 'Innovation Lab 301',
      event_date: 'Nov 21-23, 2025',
      event_time: '05:00 PM',
      category: 'Gaming',
      organizer_name: 'Game Development Club',
      organizer_id: 7,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 30,
      title: 'Acoustic Jam Under the Stars',
      description: 'A cozy evening of soulful indie acoustic tracks, tea, and warm string harmonies on the library lawns.',
      image: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?auto=format&fit=crop&w=1200&q=80',
      location: 'Library Lawns',
      event_date: 'Dec 02, 2025',
      event_time: '07:00 PM',
      category: 'Music',
      organizer_name: 'Acoustic Club',
      organizer_id: 6,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 69,
      title: 'Grandmaster Chess Blitz Tournament',
      description: '64 student chess masters competed in a 3-minute blitz arena featuring intense endgame tactics and tactical sacrifices.',
      image: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=1200&q=80',
      location: 'SAC Board Games Lounge',
      event_date: 'Jan 08, 2026',
      event_time: '03:00 PM',
      category: 'Other',
      organizer_name: 'Chess Club',
      organizer_id: 1,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 57,
      title: 'Zero-Waste Campus Clean-up Drive',
      description: '250 students collected and segregated over 800kg of recyclable materials, transforming waste into campus garden planters.',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
      location: 'North Campus Perimeter',
      event_date: 'Dec 15, 2025',
      event_time: '07:30 AM',
      category: 'Social & Community',
      organizer_name: 'Environment Club',
      organizer_id: 8,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 12,
      title: 'Model United Nations General Assembly 2025',
      description: '3 days of high-stakes diplomatic debate on international cybersecurity, climate finance, and multilateral space treaties.',
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
      location: 'Central Library Conference Hall',
      event_date: 'Oct 25-27, 2025',
      event_time: '09:00 AM',
      category: 'Academic',
      organizer_name: 'Literary Society',
      organizer_id: 15,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 3,
      title: 'Quantum & Deep Learning Colloquium',
      description: 'Research talks on transformer attention mechanisms, neuro-symbolic AI, and quantum algorithm simulations.',
      image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80',
      location: 'AI Research Center',
      event_date: 'Nov 16, 2025',
      event_time: '02:00 PM',
      category: 'Technical',
      organizer_name: 'AI & ML Society',
      organizer_id: 2,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 16,
      title: 'Inter-Collegiate Badminton Open 2025',
      description: 'Fierce singles and doubles rallies across 4 indoor wooden courts with 16 participating university contingents.',
      image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=80',
      location: 'Badminton Arena',
      event_date: 'Jan 18, 2026',
      event_time: '10:00 AM',
      category: 'Sports',
      organizer_name: 'Badminton Club',
      organizer_id: 12,
      is_featured: 0,
      is_past: 1
    },
    {
      club_id: 68,
      title: 'Campus Food Fest & Culinary Cook-Off',
      description: 'Live artisanal bakery stations, street food stalls, mocktail blending contests, and thousands of enthusiastic student foodies.',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
      location: 'SAC Food Plaza',
      event_date: 'Dec 20, 2025',
      event_time: '12:00 PM',
      category: 'Other',
      organizer_name: 'Culinary Arts Club',
      organizer_id: 4,
      is_featured: 0,
      is_past: 1
    }
  ];

  const insertEvent = db.prepare(`
    INSERT INTO events (club_id, title, description, image, location, event_date, event_time, category, organizer_name, organizer_id, is_featured, is_past)
    VALUES (@club_id, @title, @description, @image, @location, @event_date, @event_time, @category, @organizer_name, @organizer_id, @is_featured, @is_past)
  `);

  for (const ev of eventsData) {
    insertEvent.run(ev);
  }

  // Seed Event Attendees
  const insertAttendee = db.prepare(`INSERT OR IGNORE INTO event_attendees (event_id, user_id, status) VALUES (?, ?, ?)`);
  for (let eid = 1; eid <= eventsData.length; eid++) {
    insertAttendee.run(eid, 1, 'attending');
    insertAttendee.run(eid, 2, 'attending');
    insertAttendee.run(eid, 4, 'attending');
    insertAttendee.run(eid, 6, 'attending');
    insertAttendee.run(eid, 9, 'attending');
  }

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
    { post_id: 4, user_id: 5, content: 'Well deserved champions! Proud of the entire mechanical & robotics squad 🏆' }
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
  insertFriendship.run(1, 2, 'accepted');
  insertFriendship.run(1, 3, 'accepted');
  insertFriendship.run(1, 4, 'accepted');
  insertFriendship.run(1, 5, 'accepted');
  insertFriendship.run(1, 6, 'accepted');
  insertFriendship.run(1, 7, 'accepted');
  insertFriendship.run(1, 9, 'accepted');
  insertFriendship.run(1, 10, 'accepted');
  insertFriendship.run(1, 15, 'accepted');
  insertFriendship.run(8, 1, 'pending');
  insertFriendship.run(11, 1, 'pending');

  // 10. Seed Reels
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
    }
  ];

  const insertReel = db.prepare(`
    INSERT INTO reels (user_id, video_url, thumbnail, caption, song_title, likes_count, comments_count)
    VALUES (@user_id, @video_url, @thumbnail, @caption, @song_title, @likes_count, @comments_count)
  `);

  for (const r of reelsData) {
    insertReel.run(r);
  }

  // 11. Seed Notifications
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
    }
  ];

  const insertNotification = db.prepare(`
    INSERT INTO notifications (user_id, actor_id, type, message, reference_id, reference_type, is_read)
    VALUES (@user_id, @actor_id, @type, @message, @reference_id, @reference_type, @is_read)
  `);

  for (const n of notificationsData) {
    insertNotification.run(n);
  }

  // 12. Seed Demo Messages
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
      sender_id: 4,
      receiver_id: 1,
      content: 'Hey Aarav! Can you check the updated dark theme color tokens for UConnect? Sent you the Figma link.',
      created_at: '2026-08-22 20:10:00'
    }
  ];

  const insertMessage = db.prepare(`
    INSERT INTO messages (sender_id, receiver_id, content, created_at)
    VALUES (@sender_id, @receiver_id, @content, @created_at)
  `);

  for (const m of messagesData) {
    insertMessage.run(m);
  }

  console.log('✅ Seed completed successfully with 60+ clubs, 25+ events, and realistic demo data!');
}

// Run directly if invoked from command line
if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
  seed();
}
