const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Event = require('./models/Event');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const seedEvents = [
  {
    name: 'React Mastery Workshop',
    organizer: 'Tech Academy',
    location: 'San Francisco, CA',
    date: new Date('2026-03-15'),
    time: '10:00 AM',
    description: 'Learn advanced React concepts including hooks, context, and state management.',
    capacity: 50,
    category: 'Technology',
    image: 'https://via.placeholder.com/400x200?text=React+Workshop',
  },
  {
    name: 'Digital Marketing Summit 2026',
    organizer: 'Marketing Masters',
    location: 'New York, NY',
    date: new Date('2026-03-20'),
    time: '9:00 AM',
    description: 'Discover the latest trends in digital marketing and SEO strategies.',
    capacity: 100,
    category: 'Business',
    image: 'https://via.placeholder.com/400x200?text=Marketing+Summit',
  },
  {
    name: 'Annual Music Festival',
    organizer: 'Music Events Inc',
    location: 'Los Angeles, CA',
    date: new Date('2026-04-10'),
    time: '5:00 PM',
    description: 'Experience live performances from top artists and bands.',
    capacity: 500,
    category: 'Music',
    image: 'https://via.placeholder.com/400x200?text=Music+Festival',
  },
  {
    name: 'Node.js Backend Development',
    organizer: 'Code Institute',
    location: 'Chicago, IL',
    date: new Date('2026-03-22'),
    time: '2:00 PM',
    description: 'Master Node.js and Express for backend development.',
    capacity: 40,
    category: 'Technology',
    image: 'https://via.placeholder.com/400x200?text=NodeJS+Dev',
  },
  {
    name: 'Startup Pitch Competition',
    organizer: 'Innovation Hub',
    location: 'Boston, MA',
    date: new Date('2026-04-05'),
    time: '6:00 PM',
    description: 'Watch innovative startups pitch their ideas to investors.',
    capacity: 150,
    category: 'Business',
    image: 'https://via.placeholder.com/400x200?text=Startup+Pitch',
  },
  {
    name: 'Fitness Challenge 2026',
    organizer: 'Health & Wellness',
    location: 'Miami, FL',
    date: new Date('2026-03-25'),
    time: '7:00 AM',
    description: 'Join our 30-day fitness challenge and win amazing prizes.',
    capacity: 200,
    category: 'Health',
    image: 'https://via.placeholder.com/400x200?text=Fitness+Challenge',
  },
  {
    name: 'AI & Machine Learning Conference',
    organizer: 'Tech Innovations',
    location: 'Seattle, WA',
    date: new Date('2026-04-12'),
    time: '9:00 AM',
    description: 'Explore the future of AI and machine learning with industry experts.',
    capacity: 300,
    category: 'Technology',
    image: 'https://via.placeholder.com/400x200?text=AI+Conference',
  },
  {
    name: 'Art Exhibition Opening',
    organizer: 'Modern Art Gallery',
    location: 'Denver, CO',
    date: new Date('2026-03-28'),
    time: '6:00 PM',
    description: 'View contemporary art from emerging artists around the world.',
    capacity: 120,
    category: 'Arts',
    image: 'https://via.placeholder.com/400x200?text=Art+Exhibition',
  },
  {
    name: 'Business Analytics Workshop',
    organizer: 'Data Academy',
    location: 'Austin, TX',
    date: new Date('2026-04-08'),
    time: '10:00 AM',
    description: 'Learn data analysis and business intelligence tools.',
    capacity: 60,
    category: 'Business',
    image: 'https://via.placeholder.com/400x200?text=Analytics+Workshop',
  },
  {
    name: 'Web Development Bootcamp',
    organizer: 'Dev Training Center',
    location: 'Portland, OR',
    date: new Date('2026-03-30'),
    time: '8:00 AM',
    description: 'Intensive bootcamp covering HTML, CSS, JavaScript, and full-stack development.',
    capacity: 35,
    category: 'Technology',
    image: 'https://via.placeholder.com/400x200?text=Web+Bootcamp',
  },
  {
    name: 'Education Innovation Summit',
    organizer: 'Future Learning',
    location: 'Washington, DC',
    date: new Date('2026-04-15'),
    time: '9:30 AM',
    description: 'Explore innovative teaching methods and educational technology.',
    capacity: 180,
    category: 'Education',
    image: 'https://via.placeholder.com/400x200?text=Education+Summit',
  },
  {
    name: 'Marathon 2026',
    organizer: 'Sports Events',
    location: 'Philadelphia, PA',
    date: new Date('2026-04-20'),
    time: '7:00 AM',
    description: 'Run a 26.2-mile marathon with thousands of participants.',
    capacity: 5000,
    category: 'Sports',
    image: 'https://via.placeholder.com/400x200?text=Marathon+2026',
  },
  {
    name: 'Cybersecurity Masterclass',
    organizer: 'Security Pro',
    location: 'Atlanta, GA',
    date: new Date('2026-04-02'),
    time: '1:00 PM',
    description: 'Learn the latest cybersecurity techniques and best practices.',
    capacity: 75,
    category: 'Technology',
    image: 'https://via.placeholder.com/400x200?text=Cybersecurity',
  },
  {
    name: 'Jazz Night Live',
    organizer: 'Jazz Club Events',
    location: 'New Orleans, LA',
    date: new Date('2026-03-19'),
    time: '8:00 PM',
    description: 'Enjoy live jazz performances from renowned musicians.',
    capacity: 250,
    category: 'Music',
    image: 'https://via.placeholder.com/400x200?text=Jazz+Night',
  },
  {
    name: 'Social Impact Conference',
    organizer: 'Change Makers',
    location: 'San Diego, CA',
    date: new Date('2026-04-18'),
    time: '10:00 AM',
    description: 'Discuss social entrepreneurship and community development.',
    capacity: 200,
    category: 'Social',
    image: 'https://via.placeholder.com/400x200?text=Social+Impact',
  },
];

const seed = async () => {
  try {
    // Clear existing events
    await Event.deleteMany({});
    console.log('Cleared existing events');

    // Insert seed events
    const createdEvents = await Event.insertMany(seedEvents);
    console.log(`✅ ${createdEvents.length} events seeded successfully`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
};

seed();
