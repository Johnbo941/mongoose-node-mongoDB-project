const mongoose = require('mongoose');

// Define the Person schema
const personSchema = new mongoose.Schema({
    name: { type: String, required: true },  // Required string
    age: Number,                             // Optional number
    favoriteFoods: [String]                  // Array of strings
});

// Create the Person model
const Person = mongoose.model('Person', personSchema);

module.exports = Person;
