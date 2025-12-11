const path = require('path') // core module
const express = require('express') // 3rd party module
const mongoose = require('mongoose') // 3rd party module
const app = express() // express app instance


// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1/shop_db') // connection string
    .then((result) =>{  // promise
    console.log('Connected to MongoDB')}) // success
    .catch((err) =>  // failure
    console.log(err)); // log error

// Set EJS as templating engine
app.set('views', path.join(__dirname, 'views')); // specify views directory
app.set('view engine', 'ejs'); // set view engine to EJS

app.get('/', (req, res) => { // route handler
  res.send('Hello, World!'); // send response
})

app.listen(3000, () => { // start server
  console.log(`Server is running on port http://localhost:3000`) // log message
});
