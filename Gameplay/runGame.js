const Ship = require('../Ship/ship');
const Gameboard = require('../Gameboard/gameboard');
const Player = require('./player');

const player1 = new Player();
const player2 = new Player();

const ship1 = new Ship(5);
const ship2 = new Ship(4);


player1.placeship(ship1,[0,0],"horizontal");
player2.placeship(ship2,[0,0],"vertical");

