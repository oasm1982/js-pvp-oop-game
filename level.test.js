const { expect } = require('@jest/globals');
const {
    Animal,
} = require('./pvp-object-oriented.js');

describe('Levels', () => {
    test("Animals starts on lvl 1", () => {
        const kobu = new Animal(200, 10, "Kobu");
        const minina = new Animal(200, 10, "Minina");
        expect(kobu.lvl).toBe(1);
        expect(minina.lvl).toBe(1);
    })
    test("When an animal win a duel, it earns the lvl of the enemy", () => {
        const shako = new Animal(1, 9999999999, "Shako");
        const kobu = new Animal(1, 9999999999, "Kobu");
        const minina = new Animal(1, 9999999999, "Minina");
        shako.ataque(kobu)
        expect(shako.lvl).toBe(2);
        minina.ataque(shako)
        expect(minina.lvl).toBe(3);
    })
    test("An animal shouldn't earn levels if they doesn't kill an enemy", () => {
        const shako = new Animal(10000, 10, "Shako");
        const kobu = new Animal(10000, 10, "Kobu");
        shako.ataque(kobu)
        expect(shako.lvl).toBe(1);
    })
    test("When an animal gains a lvl, it turns more powerful", () => {
        const initialAtk = 100
        const initialHp = 100
        const minina = new Animal(initialHp, initialAtk, "Minina");
        const shako = new Animal(initialHp, initialAtk, "Shako");
        minina.ataque(shako)
        expect(minina.hp).toBeGreaterThan(initialHp);
        expect(minina.atk).toBeGreaterThan(initialAtk);
    })
})
