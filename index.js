require('dotenv').config();
const express = require('express');
const app = express();
const port = 4000;
app.get('/', function (req, res) {
  res.send('Hello World');
});

app.listen(process.env.PORT, function () {
  console.log('Example app listening on port 3000!');
});
