let i = false
let anime
let cnaruto = 0
let cbleach = 0
let cdbz = 0
let conepiece = 0
while(i == false) {
    console.log("1 - Naruto\n2 - Bleach\n3 - DragonBall\n4 - One Piece\n5 - Encerrar Pesquisa")
    let anime = parseInt(prompt("Qual seu anime? "))
    switch (anime) {
        case 1:
            cnaruto = cnaruto + 1
            console.log(`Você votou em Naruto, ele tem ${cnaruto} votos.`)
            break
        case 2:
            cbleach = cbleach + 1
            console.log(`Você votou em Bleach, ele tem ${cbleach} votos.`)
            break
        case 3:
            cdbz = cdbz + 1
            console.log(`Você votou em Dragon Ball, ele tem ${cdbz} votos.`)
            break
        case 4:
            conepiece = conepiece + 1
            console.log(`Você votou em One Piece, ele tem ${conepiece} votos.`)
            break
        case 5:
            i = true
            console.log(`Você encerrou a pesquisa.`)
            break
        default:
            console.log(`Numero inválido`)
        break
    }
}
const ranking = [
    {anime: "Naruto", votos: cnaruto},
    {anime: "Bleach", votos: cbleach},
    {anime: "Dragon Ball", votos: cdbz},
    {anime: "One Piece", votos: conepiece}
] 
ranking.sort((a,b) => b.votos - a.votos)
console.log(`Campeão:${ranking[0].anime} com ${ranking[0].votos} votos `)
console.log(`Vice:${ranking[1].anime} com ${ranking[1].votos} votos `)
console.log(`Terceiro:${ranking[2].anime} com ${ranking[2].votos} votos `)
console.log(`Quarto:${ranking[3].anime} com ${ranking[3].votos} votos `)