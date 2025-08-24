//Operadores de atribuição, concatenação, aritiméticos e de incremento

const exemplo = "João"  //O sinal de igual(=) sozinho significa Atribuição
console.log("João" + " é libriano") //O sinal de mais(+) unondo strings significa concatenação

const numero1 = 5 //number
const numero2 = "10" //string
console.log(numero1 + numero2) //exibe a concatenação de 5 e "10" = 510


// + soma
const numero3 = 10 //number
const numero4 = 5 //number
console.log(numero3 + numero4) //exibe a soma dos numeros 10 e 5 = 15

// - subtracao
console.log(numero3 - numero4) //exibe a subtração dos numeros 10 e 5 = 5
// / divisao
console.log(numero3 / numero4) //exibe a divisao dos numeros 10 e 5 = 2
// * multiplicacao
console.log(numero3 * numero4) //exibe a multiplicacao dos numeros 10 e 5 = 50
// % resto da divisao
console.log(numero3 % numero4) //exibe a divisao dos numeros 10 e 5 = 0
// ** potencia
console.log(numero3 ** numero4) //exibe a potencia dos numeros 10 e 5 = 100000

/*
Ordem de precedencia:
1º ()
2º **
3º *
4º /
5º %
6º +
7º -
*/

//Operadores de incremento
let numeroIncremental = 5
numeroIncremental++ //os sinais de ++ juntos representam incremento + 1
//++numeroIncremental 
console.log(numeroIncremental)
numeroIncremental += 5 // significa numeroIncremental = numeroIncremental + 5, valor 10 
console.log(numeroIncremental)

//Operadores de decremento
let numeroDecremental = 5
numeroDecremental-- //os sinais de -- juntos representam decremento - 1
//--numeroDecremental 
console.log(numeroDecremental)
numeroDecremental -= 5 // significa numeroDecremental = numeroDecremental - 5, valor 0 
console.log(numeroIncremental)

