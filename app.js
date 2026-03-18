var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

//var indexRouter = require('./routes/index');
//var usersRouter = require('./routes/users');

var app = express();

app.use(logger('dev'));
app.use(express.json());

let randomNumber = Math.floor(Math.random() * 100) + 1;

app.post('/guess', (req, res) => {
  const guess = Number(req.body.guess);

  // Input validation
  if (!guess || guess < 1 || guess > 100) {
    return res.json({ message: "Enter a valid number between 1 and 100 " });
  }

  const diff = Math.abs(guess - randomNumber);

  if (guess === randomNumber) {
    return res.json({ message: "Correct Guess" });
  }

  if (guess > randomNumber) {
    if (diff <= 2) {
      return res.json({ message: "High Guess, but you are VERY close" });
    } else if (diff <= 5) {
      return res.json({ message: "High Guess, but you are close" });
    } else {
      return res.json({ message: "Too High Guess " });
    }
  } else {
    if (diff <= 2) {
      return res.json({ message: "Low Guess, but you are VERY close" });
    } else if (diff <= 5) {
      return res.json({ message: "Low Guess, but you are close" });
    } else {
      return res.json({ message: "Too Low Guess " });
    }
  }
});

// Reset
app.post('/reset', (req, res) => {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  res.json({ message: "Game Reset" });
});

app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Serve UI
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

// app.use('/', indexRouter);
// app.use('/users', usersRouter);

module.exports = app;