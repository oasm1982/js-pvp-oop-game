let hpGato = 100;
let hpPerro = 100;
let hpNewPerro1 = 100;
let hpNewPerro2 = 100;
let atkNewPerro1 = 30;
let atkNewPerro2 = 30;
let atkGato = 20
let atkPerro = 30

function ataquePerro() {
    let newHpGato = hpGato - atkPerro
    hpGato = newHpGato
}

function ataqueGato() {
    let newHpPerro = hpPerro - atkGato
    hpPerro = newHpPerro
}

function log() {
    console.log(`Al perro le queda ${hpPerro} de vida`)
    console.log(`Al gato le queda ${hpGato} de vida`)
}

function ataqueNewPerro1() {
    let newHpPerro2 = hpNewPerro2 - atkNewPerro1
    hpNewPerro2= newHpPerro2;
}
function ataqueNewPerro2() {
    let newHpPerro1 = hpNewPerro1 - atkNewPerro2
    hpNewPerro1= newHpPerro1;
}
function logPerros() {
    console.log(`Al perro1  le queda ${hpNewPerro1} de vida`)
    console.log(`Al perro2  le queda ${hpNewPerro2} de vida`)
}