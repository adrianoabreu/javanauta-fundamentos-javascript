/*
Servem para devolver um dado verdadeiro ou falso: boolean true or false

> maior que
>= maior ou igual a
< menor que
<= menor ou igual a
== igualdade (de valor) // Não utilizamos mais o ==
=== igualdade (de valor e tipo - igualdade estrita)  //boa pratica
!= diferente de valor
!== diferença estrita (valor e tipo) //boa pratica

*/

const numero1 = "10" //String
const numero2 = 10 //number

console.log(numero1 == numero2) //true
console.log(numero1 === numero2) //false

console.log(numero1 != numero2) //false
console.log(numero1 !== numero2) //true

const numero3 = 10
const numero4 = 11
console.log(numero3 < numero4) //true