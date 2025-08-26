const Gameboard = require('./gameboard');
const Ship = require('../Ship/ship');


test('ship gets placed', () => {
  const ship = new Ship(3);
  const board = new Gameboard();   
  board.placeship(ship,[0,1],"horizontal");

  expect(board.ships.length).toBe(1);
});


test('horizontal coordinates are correct', () => {
  const ship = new Ship(3);
  const board = new Gameboard();   
  board.placeship(ship,[0,1],"horizontal");

  expect(board.ships[0].coordinates).toEqual([[0,1],[0,2],[0,3]]);
});

test('vertical coordinates are correct', () => {
  const ship = new Ship(3);
  const board = new Gameboard();   
  board.placeship(ship,[0,1],"vertical");

  expect(board.ships[0].coordinates).toEqual([[0,1],[1,1],[2,1]]);
});

test('receivingAttack function increments hitCount', () => {
  const ship = new Ship(3);
  const board = new Gameboard();   
  board.placeship(ship,[0,1],"vertical");
  board.receiveAttack([1,1]);
  expect(ship.hitCount).toBe(1);

});

test('missedAttack contains list of missed attacks', () => {
  const ship = new Ship(3);
  const board = new Gameboard();   
  board.placeship(ship,[0,1],"vertical");
  board.receiveAttack([5,1]);
  board.receiveAttack([0,5]);
  board.receiveAttack([0,6]);
  expect(board.missedAttack).toEqual([
    [5,1],
    [0,5],
    [0,6]]);

});

test('check if all ships are sunk', () => {
  const ship = new Ship(3);
  const ship2 = new Ship(3);
  const board = new Gameboard();   
  board.placeship(ship,[0,1],"vertical");
  board.receiveAttack([0,1]);
  board.receiveAttack([1,1]);
  board.receiveAttack([2,1]);

  board.placeship(ship2,[3,1],"horizontal");
  board.receiveAttack([3,1]);
  board.receiveAttack([3,2]);
  board.receiveAttack([3,3]);

 expect(board.allSunk()).toEqual(true);

});

test('allSunk should return false if all ships not sunk', () => {
  const ship = new Ship(3);
  const ship2 = new Ship(3);
  const board = new Gameboard();   
  board.placeship(ship,[0,1],"vertical");
  board.receiveAttack([0,1]);
  board.receiveAttack([1,1]);
  board.receiveAttack([2,1]);

  board.placeship(ship2,[3,1],"horizontal");
  board.receiveAttack([3,1]);
  board.receiveAttack([3,2]);

 expect(board.allSunk()).toEqual(false);

});

