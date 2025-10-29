function clique() {

window.alert("Bem vindo professor, digite as notas do aluno.")

let nota = Number (prompt("Digite a primeira nota: "))
let nota2 = Number (prompt("Digite a segunda nota: "))
let nota3 = Number (prompt("Digite a terceira nota: "))

let calculo = nota + nota2 + nota3
let media = calculo / 3

if (media >= 7) {
    window.alert(`Parabéns, esse aluno passou de ano com ${media} de média.`)
}
else
 {
    window.alert(`Péssimas notícias esse aluno reprovou com ${media} de média.`)
}
}
