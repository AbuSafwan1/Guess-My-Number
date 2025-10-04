'use strict';
// document.querySelector('.message').textContent = 'Too low!';
// document.querySelector('.message').textContent = 'Too high!';
// document.querySelector('.message').textContent = 'Correct number!';
// document.querySelector('.message').textContent = 'You are loser HAHA!';
// document.querySelector('.message').textContent = 'No number!';

let secretNumbers = Math.trunc(Math.random() * 20) + 1;
// document.querySelector('.number').textContent = secretNumbers;

let score = 20;
let highscore = 0;

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  //   const number = (document.querySelector('.number').value = Numbers);
  //where there is no input
  if (!guess) {
    document.querySelector('.message').textContent = 'No number!';

    // where the player is right
  } else if (guess === secretNumbers) {
    document.querySelector('.message').textContent = 'Correct number!';
    document.querySelector('body').style.background = '#60b347';
    document.querySelector('.number').textContent = secretNumbers;
    highscore += score;
    document.querySelector('.highscore').textContent = highscore;

    //where the player is wrong
  } else if (guess !== secretNumbers) {
    if (score > 1) {
      document.querySelector('.message').textContent =
        guess > secretNumbers ? 'Too high!' : 'Too low';
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      document.querySelector('.message').textContent = 'You are loser HAHAHA';
      document.querySelector('.score').textContent = 0;
      document.querySelector('body').style.background = '#FF0000';
    }
  }
});

document.querySelector('.again').addEventListener('click', function () {
  score = 20;
  secretNumbers = Math.trunc(Math.random() * 20) + 1;
  // let highscore = 0;
  document.querySelector('.score').textContent = score;
  document.querySelector('.highscore').textContent = 0;
  document.querySelector('body').style.background = '#222';
  document.querySelector('.message').textContent = 'Start guessing...';
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';
});
