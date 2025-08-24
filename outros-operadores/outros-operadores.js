//Operador de Coalescência Nula(??) Serve para verificar se o dado é null ou undefined

let saldoBancario; //undefined

console.log(saldoBancario ?? "Carregando dados...")

saldoBancario = 0

//console.log(saldoBancario ?? `O seu saldo é ${saldoBancario}`)

//Operador Ternario (valor ? valor : valor) - Substitui comando if-else
console.log(saldoBancario === null || saldoBancario === undefined ? "Carregando dados..." : `O seu saldo é ${saldoBancario}`)

//Booleano Explicito (!!)
const nomeUsuario = "Adriano"
console.log(!!nomeUsuario)

const nomeUsuario2 = ""
console.log(!!nomeUsuario2)