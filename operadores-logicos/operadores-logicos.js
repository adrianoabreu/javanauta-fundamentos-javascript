/*
Devolve um resultado logico: true or false

&& and (e)
|| or (ou)
! not (não)

*/

const saldoContaBancaria = 7.00
const vontadeDeComerSorvete = false
const precoDoSorvete = 5.00
const comproOuNaoCompro = saldoContaBancaria >= precoDoSorvete && vontadeDeComerSorvete
console.log(comproOuNaoCompro)

const saldoContaBancaria2 = 2.00
const vontadeDeComerSorvete2 = true
const precoDoSorvete2 = 5.00
const comproOuNaoCompro2 = saldoContaBancaria2 >= precoDoSorvete2 || vontadeDeComerSorvete2
console.log(comproOuNaoCompro2)