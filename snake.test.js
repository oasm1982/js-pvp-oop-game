const { expect } = require('@jest/globals');
const {
    Animal,
    Snake,
} = require('./pvp-object-oriented.js');

describe('Snake', () => {
    test("creation set name, hp and atk", () => {
        const cascabel = new Snake("Cascabel");
        expect(cascabel.name).toBe("Cascabel");
        expect(cascabel.hp).toBe(80);
        expect(cascabel.atk).toBe(40);
    })
    it("is an Animal", () => {
        const cascabel = new Snake("Cascabel");
        expect(cascabel).toBeInstanceOf(Animal)
    })
    it("level up its attak", () => {
        const cascabel = new Snake("Cascabel");
        cascabel.poison();
        expect(cascabel.atk).toBe(50);
    })
})
