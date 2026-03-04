const roupas = [ 'camisas', ' calças', ' bermudas', ' meias', 'tenis', 'acessorios', 'regatas', ' bones']
const valores = [    70 ,       120      , 140        , 30 ,     350,       20,          60,        80, ]
let contador = 0 
while ( contador < roupas.length){
    console.log ( roupas[contador] + ' - R$' + valores[contador])
    contador = contador + 1 
}