// Load environment variables from .env
require('dotenv').config();

// Import Mongoose
const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB Atlas'))
    .catch(err => console.error('❌ Connection error:', err));

// ------------------- Person Schema & Model -------------------
const personSchema = new mongoose.Schema({
    name: { type: String, required: true }, // Required string
    age: Number,                            // Optional number
    favoriteFoods: [String]                  // Array of strings
});

const Person = mongoose.model('Person', personSchema);

// ------------------- Create & Save a Single Person -------------------
const createSinglePerson = async () => {
    try {
        const person = new Person({
            name: 'John Doe',
            age: 30,
            favoriteFoods: ['Pizza', 'Burger']
        });
        const savedPerson = await person.save();
        console.log('✅ Single person saved:', savedPerson);
    } catch (err) {
        console.error('❌ Error saving single person:', err);
    }
};

// ------------------- Create Multiple People -------------------
const createMultiplePeople = async () => {
    const arrayOfPeople = [
        { name: 'Mary', age: 25, favoriteFoods: ['Pasta', 'Ice Cream'] },
        { name: 'Peter', age: 40, favoriteFoods: ['Steak', 'Salad'] },
        { name: 'Lucy', age: 35, favoriteFoods: ['Burritos', 'Tacos'] }
    ];

    try {
        const people = await Person.create(arrayOfPeople);
        console.log('✅ Multiple people created:', people);
    } catch (err) {
        console.error('❌ Error creating multiple people:', err);
    }
};

// ------------------- Find All People -------------------
const findAllPeople = async () => {
    try {
        const people = await Person.find(); // No filter = returns all
        console.log('📋 All people:', people);
    } catch (err) {
        console.error('❌ Error finding people:', err);
    }
};

// ------------------- Find One by Favorite Food -------------------
const findOneByFood = async (food) => {
    try {
        const person = await Person.findOne({ favoriteFoods: food });
        console.log(`🍔 Person who likes ${food}:`, person);
    } catch (err) {
        console.error('❌ Error finding by food:', err);
    }
};

// ------------------- Find by ID -------------------
const findById = async (id) => {
    try {
        const person = await Person.findById(id);
        console.log(`🆔 Person with ID ${id}:`, person);
    } catch (err) {
        console.error('❌ Error finding by ID:', err);
    }
};

// ------------------- Update Person by ID -------------------
const updatePersonById = async (id) => {
    try {
        const updatedPerson = await Person.findByIdAndUpdate(
            id,
            { $set: { age: 35 } }, // change age to 35
            { new: true } // return updated document
        );
        console.log(`✏️ Updated person with ID ${id}:`, updatedPerson);
    } catch (err) {
        console.error('❌ Error updating person:', err);
    }
};

// ------------------- Delete Person by ID -------------------
const deletePersonById = async (id) => {
    try {
        const deletedPerson = await Person.findByIdAndDelete(id);
        console.log(`🗑️ Deleted person with ID ${id}:`, deletedPerson);
    } catch (err) {
        console.error('❌ Error deleting person:', err);
    }
};

// ------------------- Run Functions -------------------
(async () => {
    await createSinglePerson();
    await createMultiplePeople();

    setTimeout(async () => {
        await findAllPeople();
        await findOneByFood('Pizza');
        await findById('68972964a7efa452a6e5bdea'); // Replace with actual ID

        await updatePersonById('68973190db5f4ca15df7aafa'); // Replace with actual ID
        await deletePersonById('68973190db5f4ca15df7aaf9'); // Replace with actual ID
    }, 2000);
})();
