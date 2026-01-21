// controllers/notes.controller.js

// TODO1: Import Note model
const Note = require('../models/Note'); // the variable name is capitalized because it represents a model
                  // '../models/Note' : this path tells the node to go up one folder(..) and look inside the models folder for the Note file

// TODO2: Create a function to GET all notes
// Explain: Fetch all notes from MongoDB and send as JSON
// exports.getNotes : this makes the function available for the Routes file 
/* async (req, res) : async is used because databases are "slow"
                    : req is the Request (what the users ask for)
                    : resis the Response (what tge server sends back) */
exports.getNotes = async (req, res) => {
  try{
    const notes = await Note.find(); // await Note.find() : tells the database to get everything
                                                      //  : await makes the code pause until the data arrives     
    res.status(200).json(notes); // 200 means "OK", we send the notes back as a JSON list 

  } catch (error) { // this block catches the error so that the whole server doesn't crash
                    // the (error) variable holds the details of what went wront
    res.status(500).json({message: "Could not fetch notes"});
      /* .status(500) : is the HTTP Status Code for "Internal Server Error"
                      : tells the user's browser that the problem is not with the user's end but the server itself */
  }

};

// TODO3: Create a function to POST a new note
// Explain: Get 'text' from request body, save to MongoDB, return created note
exports.createNote = async (req, res) => {
  try {
    // Get 'text' from request body and save to MongoDB
    const newNote = await Note.create({ /* Note.create({...}) : a Mongoose method that takes the text you grabbed and uses yuor model
                                                                to build a new document and save it into MongoDB */
      text: req.body.text // req.body.text : this line extracts the text so that we can use it
    });

    // Return the created note with status 201 (Created)
    res.status(201).json(newNote); // 201 : a standard way to tell the frontend that a new piece of data was successfully added in the database

  } catch (error) {
    // If the data is wrong, send status 400 (Bad Request)
    // 400 : when "POST" usually fails it is because the user forgot to provide a text (a validation error) and not because the server is broken
    res.status(400).json({ message: "Error creating note" }); 
  }
};

