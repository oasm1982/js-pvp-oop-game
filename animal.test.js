const { expect } = require('@jest/globals');
const {
    Animal,
} = require('./pvp-object-oriented.js');

describe('Animal', () => {
    test("creation set name, hp and atk", () => {
        const mochi = new Animal(50, 30, "Mochi");
        expect(mochi.name).toBe("Mochi");
        expect(mochi.hp).toBe(50);
        expect(mochi.atk).toBe(30);
    })
    it("can attack another animal", () => {
        const mochi = new Animal(90, 15, "Mochi");
        const paco = new Animal(60, 20, "Paco");
        mochi.ataque(paco)
        expect(mochi.hp).toBe(90)
        expect(paco.hp).toBe(45)
    })
    it("can sleep to recover full hp", () => {
        const mochi = new Animal(200, 15, "Mochi");
        const paco = new Animal(300, 20, "Paco");
        mochi.ataque(paco)
        mochi.ataque(paco)
        paco.sleep()
        expect(paco.hp).toBe(300)
    })
})
