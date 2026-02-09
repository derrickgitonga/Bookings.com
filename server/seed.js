import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Tour from './models/Tour.js';
import Program from './models/Program.js';
import Event from './models/Event.js';
import User from './models/User.js';

dotenv.config();

const sampleTours = [
    {
        title: 'Mount Kilimanjaro Summit Expedition',
        description: 'Conquer Africa\'s highest peak with our expert guides. This 7-day adventure will take you through multiple climate zones to the roof of Africa.',
        location: 'Tanzania',
        duration: '7 Days',
        difficulty: 'Challenging',
        price: 2500,
        maxGroupSize: 12,
        images: [],
        highlights: [
            'Reach Uhuru Peak at 5,895m',
            'Experience 5 climate zones',
            'Professional mountain guides',
            'All camping equipment included'
        ],
        included: [
            'Park fees and permits',
            'Professional guide and porters',
            'All meals on the mountain',
            'Camping equipment',
            'Airport transfers'
        ],
        notIncluded: [
            'International flights',
            'Travel insurance',
            'Personal hiking gear',
            'Tips for guides and porters'
        ],
        availableDates: [
            new Date('2026-03-15'),
            new Date('2026-04-10'),
            new Date('2026-05-20')
        ],
        featured: true,
        rating: 4.9,
        reviewCount: 156,
        guideRatio: '7:1',
        hasMedic: true
    },
    {
        title: 'Rwenzori Mountains Trek',
        description: 'Experience the mystical Mountains of the Moon on this challenging 9-day expedition through pristine alpine environments.',
        location: 'Uganda',
        duration: '9 Days',
        difficulty: 'Expert',
        price: 3200,
        maxGroupSize: 10,
        images: [],
        highlights: [
            'Summit Margherita Peak',
            'Unique afro-alpine vegetation',
            'Glacier hiking experience',
            'UNESCO World Heritage Site'
        ],
        included: [
            'All park fees',
            'Expert mountain guides',
            'Full board accommodation',
            'Technical equipment',
            'Ground transportation'
        ],
        notIncluded: [
            'International flights',
            'Visas',
            'Travel insurance',
            'Personal expenses'
        ],
        availableDates: [
            new Date('2026-06-01'),
            new Date('2026-07-15'),
            new Date('2026-08-20')
        ],
        featured: true,
        rating: 4.8,
        reviewCount: 98
    },
    {
        title: 'Great Rift Valley Discovery',
        description: 'Explore the geological wonder of the Great Rift Valley on this moderate 3-day hiking adventure.',
        location: 'Kenya',
        duration: '3 Days',
        difficulty: 'Moderate',
        price: 650,
        maxGroupSize: 15,
        images: [],
        highlights: [
            'Stunning valley viewpoints',
            'Lake Naivasha boat ride',
            'Hell\'s Gate National Park',
            'Local cultural experiences'
        ],
        included: [
            'Park entrance fees',
            'Qualified guide',
            'Meals as indicated',
            'Accommodation',
            'Transportation'
        ],
        notIncluded: [
            'Personal expenses',
            'Optional activities',
            'Travel insurance'
        ],
        availableDates: [
            new Date('2026-02-20'),
            new Date('2026-03-05'),
            new Date('2026-03-25')
        ],
        featured: false,
        rating: 4.7,
        reviewCount: 203
    }
];

const samplePrograms = [
    {
        title: 'Beginner Hiking Fundamentals',
        description: 'Perfect introduction to hiking for complete beginners. Learn essential skills and build confidence.',
        category: 'Beginner',
        duration: '4 Weeks',
        price: 299,
        modules: [
            {
                title: 'Week 1: Hiking Basics',
                description: 'Introduction to hiking equipment, clothing, and basic techniques',
                duration: '2 hours'
            },
            {
                title: 'Week 2: Trail Navigation',
                description: 'Learn to read maps, use compass, and basic GPS navigation',
                duration: '3 hours'
            },
            {
                title: 'Week 3: Safety & First Aid',
                description: 'Wilderness first aid, risk assessment, and emergency procedures',
                duration: '3 hours'
            },
            {
                title: 'Week 4: Practice Hike',
                description: 'Guided day hike applying all learned skills',
                duration: 'Full day'
            }
        ],
        benefits: [
            'Comprehensive beginner training',
            'Expert instruction',
            'All materials included',
            'Certificate of completion'
        ],
        requirements: [
            'No prior experience needed',
            'Basic fitness level',
            'Commitment to attend all sessions'
        ],
        startDate: new Date('2026-03-01'),
        endDate: new Date('2026-03-28'),
        capacity: 20,
        enrolled: 8
    },
    {
        title: 'Advanced Mountain Techniques',
        description: 'Master technical skills for challenging mountain environments and high-altitude hiking.',
        category: 'Advanced',
        duration: '8 Weeks',
        price: 599,
        modules: [
            {
                title: 'High Altitude Physiology',
                description: 'Understanding altitude effects and acclimatization',
                duration: '2 hours'
            },
            {
                title: 'Technical Climbing Basics',
                description: 'Introduction to ropes, harnesses, and basic climbing techniques',
                duration: '4 hours'
            },
            {
                title: 'Glacier Travel',
                description: 'Safe glacier navigation and crevasse rescue',
                duration: '4 hours'
            },
            {
                title: 'Weather & Route Planning',
                description: 'Advanced weather interpretation and route selection',
                duration: '3 hours'
            }
        ],
        benefits: [
            'Advanced skill development',
            'Experienced instructors',
            'Small group sizes',
            'Hands-on practice'
        ],
        requirements: [
            'Previous hiking experience',
            'Good physical fitness',
            'Completed beginner program or equivalent'
        ],
        startDate: new Date('2026-04-01'),
        endDate: new Date('2026-05-24'),
        capacity: 12,
        enrolled: 5
    }
];

const sampleEvents = [
    {
        title: 'Weekend Valley Explorer',
        description: 'Join us for a breathtaking weekend hike through the Great Rift Valley',
        location: 'Great Rift Valley, Kenya',
        date: new Date('2026-02-15'),
        time: '6:00 AM',
        duration: '2 Days',
        difficulty: 'Moderate',
        price: 75,
        capacity: 30,
        registered: 12,
        meetingPoint: 'Nairobi Central Bus Station',
        whatToBring: [
            'Hiking boots',
            'Water bottle (2L)',
            'Sun protection',
            'Personal medication',
            'Light rain jacket'
        ],
        category: 'Hike'
    },
    {
        title: 'Community Trail Cleanup Day',
        description: 'Give back to nature while enjoying the outdoors. Help maintain our beautiful trails.',
        location: 'Aberdare Forest Reserve',
        date: new Date('2026-02-22'),
        time: '8:00 AM',
        duration: '4 Hours',
        difficulty: 'Easy',
        price: 0,
        capacity: 50,
        registered: 23,
        meetingPoint: 'Aberdare Forest Gate',
        whatToBring: [
            'Work gloves',
            'Comfortable shoes',
            'Water bottle',
            'Snacks'
        ],
        category: 'Community'
    },
    {
        title: 'Navigation Skills Workshop',
        description: 'Learn map reading, compass use, and GPS navigation from experts',
        location: 'Training Center, Nairobi',
        date: new Date('2026-03-01'),
        time: '2:00 PM',
        duration: '3 Hours',
        difficulty: 'Easy',
        price: 50,
        capacity: 25,
        registered: 18,
        meetingPoint: 'Adventure Trails Training Center',
        whatToBring: [
            'Notebook',
            'Pen',
            'Personal compass if you have one'
        ],
        category: 'Workshop'
    }
];

const sampleUsers = [
    {
        name: 'Admin User',
        email: 'admin@adventuretrails.com',
        password: 'Admin@12345',
        role: 'admin'
    },
    {
        name: 'John Hiker',
        email: 'john@example.com',
        password: 'Password123',
        role: 'user',
        fitnessLevel: 'Intermediate'
    }
];

async function seedDatabase() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/adventure-trails');
        console.log('MongoDB connected');

        await Tour.deleteMany({});
        await Program.deleteMany({});
        await Event.deleteMany({});
        await User.deleteMany({});
        console.log('Cleared existing data');

        const tours = await Tour.insertMany(sampleTours);
        console.log(`Created ${tours.length} tours`);

        const programs = await Program.insertMany(samplePrograms);
        console.log(`Created ${programs.length} programs`);

        const events = await Event.insertMany(sampleEvents);
        console.log(`Created ${events.length} events`);

        const users = await User.insertMany(sampleUsers);
        console.log(`Created ${users.length} users`);

        console.log('\nSample data seeded successfully!');
        console.log('\nYou can login with:');
        console.log('Email: admin@adventuretrails.com');
        console.log('Password: Admin@12345');
        console.log('\nOr:');
        console.log('Email: john@example.com');
        console.log('Password: Password123');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

seedDatabase();
