'use strict';

const secretNumber = Math.trunc(Math.random() * 20) + 1;

const input = document.querySelector('.guess');
const button = document.querySelector('.check');
const message = document.querySelector('.message');
const score = document.querySelector('.score');
const highScore = document.querySelector('.highscore');
const body = document.querySelector('body');
const n = document.querySelector('.number');
let s = 20;

button.addEventListener('click', function () {
  const num = Number(input.value);
  if (!num) {
    message.textContent = 'No number!!!';
  } else if (num > secretNumber) {
    message.textContent = 'Too high';
    s--;
    score.textContent = s;
  } else if (num < secretNumber) {
    message.textContent = 'too low !!!';
    s--;
    score.textContent = s;
  } else if (num === secretNumber) {
    message.textContent = 'You win!!!';
    highScore.textContent = s;
    body.style.backgroundColor = 'green';
    n.textContent = secretNumber;
  }
});
