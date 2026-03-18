class Animal {
    constructor(initialHp, initialAtk, initialName) {
        this.hp = initialHp;
        this.atk = initialAtk;
        this.name = initialName;
        this.recoveryHp = initialHp;
        this.lvl = 1;
    }

    ataque(instance) {
        instance.hp = instance.hp - this.atk;
        if (instance.hp <= 0) {
            this.lvl = this.lvl + instance.lvl;
            this.hp = this.hp * 2;
            this.atk = this.atk + (this.atk * 0.5);
        }
    }

    sleep() {
        this.hp = this.recoveryHp;
    }

    log() {
        console.log (`El ${this.name} tiene ${this.hp} de vida`);
    }

    fusion(instance) {
        let mutantHP = instance.hp + this.hp;
        let mutantAtk = instance.atk + this.atk;
        let mutante = new Mutant(mutantHP, mutantAtk, `${this.name}-${instance.name}`);
        return mutante;
    }
  
}

class Dog extends Animal {
    constructor(initialName) {
        super(100,30, initialName)
    }

    // bark = ladrar
    bark(instance) {
        instance.atk = instance.atk - 5;
    }
}

class Cat extends Animal {
    constructor(initialName) {
        super(90,20, initialName)
    }
    
    // licks its wound = lamer su herida
    lick() {
        this.hp = this.hp + 10;
    }
}

class Snake extends Animal {
    constructor (initialName) {
        super (80,40, initialName)
    }
    // poison = veneno
    poison() {
        this.atk = this.atk + 10;
    }
}

class Mutant extends Animal {
    constructor (hp, atk, name) {
        super(hp, atk, name)
    }
    megaCharge(instance) {
        instance.hp = instance.hp - (this.atk * 2) ;
        this.hp = this.hp - this.atk;
    }
    explote(instance) {
        instance.hp = instance.hp - this.hp;
        this.hp = 0;
    }
}


module.exports = {
    Animal,
    Dog,
    Cat,
    Snake,
    Mutant,
};
