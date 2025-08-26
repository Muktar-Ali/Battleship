const Ship = require('./ship');

test('new ship starts with 0 hits', () => {
  const ship = new Ship(3);   
  expect(ship.hitCount).toBe(0);

});

test('hit function works properly', () => {

    const ship = new Ship(3);
    ship.hit();
    expect(ship.hitCount).toBe(1);
});

test('isSunk returns false initially', () => {

    const ship = new Ship(3);
    expect(ship.isSunk()).toBe(false);
});

test('isSunk returns true if hitCount equals length', () => {

    const ship = new Ship(3);
    ship.hit();
    ship.hit();
    ship.hit();
    expect(ship.isSunk()).toBe(true);  
});