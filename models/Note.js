// TODO1: Import mongoose
// const : short for constant (locked - cannot be changed)
const mongoose = require('mongoose');

// TODO2: Create a new schema for Note
const noteSchema = new mongoose.Schema({
 
// TODO2a: Add 'text' field (String, required)
  text: { // the main content of the note
    type: String, // like the type said - the text should be a string (numbers or letters)
    required: true // the note should have  text when saving otherwise the database will throw an error
  },

// TODO2b: Add 'createdAt' field (Date, default to now)
  createdAt: { // tracks when the note was created
    type: Date, // this tells MongoDB to store this as a timestamp
    default: Date.now // Mongoose will automatically grab the exact time the note hits the database
  }
});

// TODO3: Export Note model
// Explain: This will allow controllers to create/find notes
module.exports = mongoose.model('Note', noteSchema); // Replace null with actual model

//module.exports : exporting the model means that the Controller file is allowed to use the model
/*mongoose.model('Note', noteSchema) : it takes the noteSchema and creates a tool named 'Note'
  - MongoDB will automatically create a collection in the database called notes
*/