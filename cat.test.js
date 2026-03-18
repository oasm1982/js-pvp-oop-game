const { expect } = require('@jest/globals');
const {
    Animal,
    Cat,
} = require('./pvp-object-oriented.js');

describe('Cat', () => {
    test("creation set name, hp and atk", () => {
        const minina = new Cat("Minina");
        expect(minina.name).toBe("Minina");
        expect(minina.hp).toBe(90);
        expect(minina.atk).toBe(20);
    })
    it("is an Animal", () => {
        const minina = new Cat("Minina");
        expect(minina).toBeInstanceOf(Animal)
    })
    it("licks its wound", () => {
        const minina = new Cat("Minina");
        const paco = new Animal(90, 20, "Paco");
        paco.ataque(minina);
        minina.lick();
        expect(minina.hp).toBe(80);
    })
})
