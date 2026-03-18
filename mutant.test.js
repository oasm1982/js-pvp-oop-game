const { expect, it } = require('@jest/globals');
const {
    Mutant, Animal,
} = require('./pvp-object-oriented.js');

const createMutant = () => {
    const kobu = new Animal(100,20,"Kobu");
    const minina = new Animal(90,10, "Minina");
    const newAnimal = kobu.fusion(minina);
    return newAnimal;
}

describe('Mutant', () => {
    test("creation set name, hp and atk", () => {
        const newAnimal = createMutant();
        expect(newAnimal.name).toBe("Kobu-Minina");
        expect(newAnimal.hp).toBe(190);
        expect(newAnimal.atk).toBe(30);
    })
    it("is an Mutant", () => {
        const newAnimal = createMutant();
        expect(newAnimal).toBeInstanceOf(Mutant);
    })
    it("mega charge ability", () => {
        const kobu = new Animal(100,20,"Kobu");
        const newAnimal = createMutant();
        newAnimal.megaCharge(kobu);
        expect(kobu.hp).toBe(40);
        expect(newAnimal.hp).toBe(160);
    })
    it("explote ability", () => {
        const kobu = new Animal(200,20,"Kobu");
        const newAnimal = createMutant();
        newAnimal.explote(kobu);
        expect(kobu.hp).toBe(10);
        expect(newAnimal.hp).toBe(0);
    })
})
