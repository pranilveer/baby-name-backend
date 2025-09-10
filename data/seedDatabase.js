// data/seedDatabase.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Name = require('../models/Name');
const Category = require('../models/Category');

dotenv.config();

const categories = [
  { name: 'god-mythology', displayName: 'God & Mythology-Inspired', emoji: '🕉️', gender: 'both', displayOrder: 1 },
  { name: 'traditional', displayName: 'Traditional Indian Names', emoji: '🇮🇳', gender: 'both', displayOrder: 2 },
  { name: 'modern', displayName: 'Modern Indian Names', emoji: '🌱', gender: 'both', displayOrder: 3 },
];

const names = [
  {
    name: 'Krishna',
    gender: 'boy',
    subcategories: ['god-mythology', 'traditional'],
    meaning: 'Dark, black, all-attractive',
    origin: 'Sanskrit',
    region: 'All India',
    popularity: 95,
    pronunciation: 'KRISH-na',
  },
  {
    name: 'Lakshmi',
    gender: 'girl',
    subcategories: ['god-mythology', 'traditional'],
    meaning: 'Goddess of wealth',
    origin: 'Sanskrit',
    region: 'All India',
    popularity: 88,
    pronunciation: 'LAKSH-mi',
  },
  {
    name: 'Aarav',
    gender: 'boy',
    subcategories: ['modern'],
    meaning: 'Peaceful, wise',
    origin: 'Sanskrit',
    region: 'North Indian',
    popularity: 92,
    pronunciation: 'AA-rav',
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Category.deleteMany({});
    await Name.deleteMany({});
    console.log('Cleared existing data');

    await Category.insertMany(categories);
    console.log(`Seeded ${categories.length} categories`);

    await Name.insertMany(names);
    console.log(`Seeded ${names.length} names`);

    console.log('Database seeding completed');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();