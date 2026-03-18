const { expect } = require('@jest/globals');
const {
    Animal,
    Dog,
} = require('./pvp-object-oriented.js');

describe('Dog', () => {
    test("creation set name, hp and atk", () => {
        const layca = new Dog("Layca");
        expect(layca.name).toBe("Layca");
        expect(layca.hp).toBe(100);
        expect(layca.atk).toBe(30);
    })
    it("is an Animal", () => {
        const layca = new Dog("Layca");
        expect(layca).toBeInstanceOf(Animal);
    })
    it("can bark", () => {
        const mochi = new Dog("Mochi");
        const paco = new Animal(300, 20, "Paco");
        mochi.bark(paco);
        expect(paco.atk).toBe(15);
    })
})
