const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require('./keys').mongoURL; 
const app = express();
const port = process.env.PORT || 5000;

const mongoose = require("mongoose");

mongoose.connect(db)
  .then(() => console.log('Connection to Mongo DB established'))
  .catch(err => console.log(err));

app.use(bodyParser.json());

app.use(
  bodyParser.urlencoded({
    extended: true
  })
);

app.use(cors());

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.use('/cities', require('./routes/cities'))

app.listen(port, () => {
  console.log("Server is running on " + port);
});