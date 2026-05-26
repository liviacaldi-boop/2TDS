let distancia = Number(prompt("Informe a distancia a percorrer:"))
let passagem = 0
if(distancia > 200){
    passagem = distancia * 0.50
}else{
    passagem = distancia * 0.45
}
alert(passagem)
document.writeln("O valor da passagem é: " + passagem)
