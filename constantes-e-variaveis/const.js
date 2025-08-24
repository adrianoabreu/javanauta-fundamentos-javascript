//var evita...

//let nós usamos para variáveis, quando vamos precisar reatribuir valores
let exemplo = "exemplo"
exemplo = "teste de reatribuição"

//const nós usamos para constantes, quando não queremos reatribuir ou modificar o valor
const teste = "teste"
teste = "João"         //da erro.

//A exceção em modificar contantes é para Objetos
const pessoa = {nome: "Ana", idade: 30}
console.log("pessoa", pessoa)
console.log("pessoa.nome ", pessoa.nome)

pessoa.nome = "João"
console.log("pessoa.nome ", pessoa.nome)

//A exceção em modificar contantes é para Arrays também
const numeros = [1,2,3]
console.log(numeros)

numeros.push(4)
console.log(numeros)
