// TODO1: Import Express
const express = require('express'); //express : we import the library to use its routing engine

// TODO2: Import controller functions (getNotes, createNote)
const { getNotes, createNote} = require ('../controllers/notes.controller');
    // { } destructuring : helps to get the specific functions you want : {getNotes, createNote}
    // ../ the path : this tells the node to go up one level out of the roues folder and then into the controllers folder to find the logic

// TODO3: Create router instance
const router = express.Router(); // router : we create an instance of the router - like a mini-app that only handles path related to notes, keeping the project organized

// TODO4: Define GET /notes route → call getNotes
router.get('/', getNotes); // GET all notes route
// router.get : this listens for the "Read" action; when used visits the URL, this line says "execute the getNotes function"

/* '/' : in the Express Router, this means the 'home' of this specific file
       : it tells Express "use the default address assigned to this router"
       : a standard way to handle the primary "GET" (view all) and "POST" (create new) actions for a specific feature like Notes
*/

// TODO5: Define POST /notes route → call createNote
router.post('/', createNote); // POST a new note route
// router.post : this listens for the "Create" action; when user seends data, this line says "execute createNote function "

// TODO6: Export router
module.exports = router;
// module.exports : this means the main server file is now allowed to import and use these specific routes
// router : it contains the map of your GET and POST request