// &&
// ||

const usuario = "João"
let estaAutenticado = true 
console.log(estaAutenticado && `${usuario} pode ter acesso à Aplicação`)

estaAutenticado = false 
console.log(estaAutenticado && `${usuario} pode ter acesso à Aplicação`)

/*
No Javascript existe, dados que são falsos porém não são o boolean "false"
Esses dados são considerados "falsy"
false
0
""
''
``
null
undefined
NaN
*/

console.log(estaAutenticado && 0 && `${usuario} pode ter acesso à Aplicação`)

let saldoBancario; //undefined

console.log(saldoBancario || "Carregando dados...")

saldoBancario = 0

console.log(saldoBancario && `O seu saldo é ${saldoBancario}`)
console.log(saldoBancario || "Carregando dados...")