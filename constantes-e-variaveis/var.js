//Este arquivo explica o por que não se deve mais utilizar var para declaração de variaveis.

//No exemplo abaixo mostra que variaveis declaradas como var podem ser alteradas com qualquer valor.
var teste = "Ana"
function exemplo(){
    if(true){
        console.log("passou aqui")
        var teste = 10
    }
    console.log(teste)
}
exemplo()

//Antes de 2015 ou do ECMAScript 6(ES6) usava-se muito o var
//var tem problemas de escopo, hoisting ou içamento e de re-declaração. Var é inseguro.

