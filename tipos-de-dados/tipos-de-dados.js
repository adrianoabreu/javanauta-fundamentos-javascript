//Javascript possui tipagem dinâmica, ou seja, ela assume o valor de acordo com a atribuição da variável.
//Exemplo: Se declarar let teste = 10, a variavel é number. Se let teste = "João", a variável é string.

const nome1 = 'Paulo' //string
const nome2 = "Paulo" //string
const nome3 = `Paulo` //string
const texto = `Conforme disse Paulo: "Não tema, pois um sábio uma vez me disse: 'Você conseguirá aprender a programar'"`

const numero = 10 //number
const outrosNumeros = 10.53 //number

let indefinido; //undefined = não aponta para nenhum local na memoria
const nulo = null //null ou nulo = não aponta para nenhum local na memoria
const booleano = true //boolean que pode ser true ou false (lógico)

console.log(nome1, typeof nome1)
console.log(nome2, typeof nome2)
console.log(nome3, typeof nome3)
console.log(numero, typeof numero)
console.log(outrosNumeros, typeof outrosNumeros)
console.log(indefinido, typeof indefinido)
console.log(nulo, typeof nulo)
console.log(booleano, typeof booleano)