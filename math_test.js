const { addition } = require('./math');

test('addition de 19 et 63 doit être égal à 82', () => {
    expect(addition(19, 63)).toBe(82);
});