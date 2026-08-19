/**
 * utils/seed.js
 * Seeds the MongoDB database with demo career track data.
 *
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║  IMPORTANT: This is product-demonstration data only.            ║
 * ║  Skill-gap percentages and other values are illustrative.       ║
 * ║  They are NOT real statistics about actual learners or jobs.    ║
 * ╚══════════════════════════════════════════════════════════════════╝
 *
 * Usage:
 *   node utils/seed.js          — upsert all careers (safe to re-run)
 *   node utils/seed.js --clear  — drop existing careers then re-seed
 */

import 'dotenv/config';
import mongoose from 'mongoose';
import Career from '../models/Career.js';

// ─── Demo Career Data ─────────────────────────────────────────────────────
const careers = [
  {
    title: 'Software Engineering',
    slug: 'software-engineering',
    description:
      'Build scalable web applications and systems. Master full-stack development from frontend interfaces to backend APIs and cloud infrastructure.',
    icon: 'Code2',
    skills: ['React', 'Node.js', 'SQL', 'Git'],
    nextFocus: 'System Design',
    skillGap: [
      { skill: 'React',         gapPercent: 35 },
      { skill: 'Node.js',       gapPercent: 42 },
      { skill: 'SQL',           gapPercent: 28 },
      { skill: 'Git',           gapPercent: 15 },
      { skill: 'System Design', gapPercent: 67 },
    ],
    roadmap: [
      {
        phase: 1,
        title: 'Foundations',
        topics: ['HTML & CSS', 'JavaScript Fundamentals', 'Git & Version Control'],
      },
      {
        phase: 2,
        title: 'Frontend Development',
        topics: ['React', 'State Management', 'REST API Integration'],
      },
      {
        phase: 3,
        title: 'Backend Development',
        topics: ['Node.js', 'Express', 'SQL & Databases', 'Authentication'],
      },
      {
        phase: 4,
        title: 'Advanced Topics',
        topics: ['System Design', 'Cloud Deployment', 'Testing', 'Performance'],
      },
    ],
  },

  {
    title: 'Data Analytics',
    slug: 'data-analytics',
    description:
      'Transform raw data into actionable insights. Learn to query databases, visualise trends, and communicate findings that drive business decisions.',
    icon: 'BarChart2',
    skills: ['SQL', 'Python', 'Statistics', 'Data Visualization'],
    nextFocus: 'Advanced SQL',
    skillGap: [
      { skill: 'SQL',                gapPercent: 38 },
      { skill: 'Python',             gapPercent: 52 },
      { skill: 'Statistics',         gapPercent: 61 },
      { skill: 'Data Visualization', gapPercent: 44 },
      { skill: 'Advanced SQL',       gapPercent: 73 },
    ],
    roadmap: [
      {
        phase: 1,
        title: 'Data Fundamentals',
        topics: ['SQL Basics', 'Spreadsheets & Excel', 'Data Types & Structures'],
      },
      {
        phase: 2,
        title: 'Programming for Data',
        topics: ['Python Basics', 'Pandas', 'NumPy', 'Jupyter Notebooks'],
      },
      {
        phase: 3,
        title: 'Analysis & Visualisation',
        topics: ['Statistics', 'Matplotlib & Seaborn', 'Tableau / Power BI'],
      },
      {
        phase: 4,
        title: 'Advanced Analytics',
        topics: ['Advanced SQL', 'Machine Learning Basics', 'Dashboard Design', 'Storytelling with Data'],
      },
    ],
  },

  {
    title: 'Product Design',
    slug: 'product-design',
    description:
      'Design digital products that people love to use. Combine UX research, interaction design, and visual craft to create intuitive, accessible experiences.',
    icon: 'Palette',
    skills: ['Figma', 'UX Research', 'Interaction Design', 'Prototyping'],
    nextFocus: 'UX Research',
    skillGap: [
      { skill: 'Figma',              gapPercent: 30 },
      { skill: 'UX Research',        gapPercent: 58 },
      { skill: 'Interaction Design', gapPercent: 47 },
      { skill: 'Prototyping',        gapPercent: 36 },
      { skill: 'Usability Testing',  gapPercent: 65 },
    ],
    roadmap: [
      {
        phase: 1,
        title: 'Design Foundations',
        topics: ['Design Principles', 'Colour & Typography', 'Figma Basics'],
      },
      {
        phase: 2,
        title: 'UX Process',
        topics: ['User Research', 'Personas & User Journeys', 'Information Architecture'],
      },
      {
        phase: 3,
        title: 'Interaction & Prototyping',
        topics: ['Wireframing', 'Interactive Prototypes', 'Micro-interactions', 'Usability Testing'],
      },
      {
        phase: 4,
        title: 'Advanced Design',
        topics: ['Design Systems', 'Accessibility (WCAG)', 'Motion Design', 'Cross-functional Collaboration'],
      },
    ],
  },

  {
    title: 'Cybersecurity',
    slug: 'cybersecurity',
    description:
      'Protect systems, networks, and data from digital threats. Develop skills in ethical hacking, threat analysis, and security engineering.',
    icon: 'Shield',
    skills: ['Networking', 'Linux', 'Security Fundamentals', 'Web Security'],
    nextFocus: 'Network Security',
    skillGap: [
      { skill: 'Networking',            gapPercent: 45 },
      { skill: 'Linux',                 gapPercent: 53 },
      { skill: 'Security Fundamentals', gapPercent: 40 },
      { skill: 'Web Security',          gapPercent: 60 },
      { skill: 'Network Security',      gapPercent: 71 },
    ],
    roadmap: [
      {
        phase: 1,
        title: 'IT Foundations',
        topics: ['Networking Basics', 'Operating Systems', 'Linux Command Line'],
      },
      {
        phase: 2,
        title: 'Security Core',
        topics: ['Security Fundamentals', 'Cryptography', 'Authentication & Access Control'],
      },
      {
        phase: 3,
        title: 'Offensive & Defensive',
        topics: ['Web Security & OWASP', 'Ethical Hacking', 'Vulnerability Assessment', 'SIEM Tools'],
      },
      {
        phase: 4,
        title: 'Specialisation',
        topics: ['Network Security', 'Penetration Testing', 'Incident Response', 'Certifications (CompTIA, CEH)'],
      },
    ],
  },
];

// ─── Seed Runner ──────────────────────────────────────────────────────────
const seed = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('[Seed] MONGODB_URI is not set. Add it to server/.env');
    process.exit(1);
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log('[Seed] Connected to MongoDB\n');

    const clearFirst = process.argv.includes('--clear');
    if (clearFirst) {
      await Career.deleteMany({});
      console.log('[Seed] Cleared existing career records');
    }

    console.log('[Seed] Upserting career tracks…');
    const results = [];

    for (const career of careers) {
      const doc = await Career.findOneAndUpdate(
        { slug: career.slug },
        { $set: career },
        { upsert: true, new: true, runValidators: true }
      );
      results.push(doc.title);
      console.log(`  ✓ ${doc.title} (${doc.slug})`);
    }

    console.log(`\n[Seed] Done — ${results.length} career tracks seeded.\n`);
  } catch (err) {
    console.error('[Seed] Error:', err.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
};

seed();
