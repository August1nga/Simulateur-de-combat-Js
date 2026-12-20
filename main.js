
let guerrier1 = {
    nom: "Maximus",
    pointsDeVie: 100,
    attaque: 15,
    precision: 0.7
}

let guerrier2 = {
    nom: "Brutus",
    pointsDeVie: 100,
    attaque: 12,
    precision: 0.8
}


function verifierPrecision(combattant) {
    let nombreAleatoire = Math.random()
    if (nombreAleatoire < combattant.precision) {
    return true
    } else {
    return false
}
}


function attaquer(attaquant, defenseur) {
    console.log(attaquant.nom + " attaque " + defenseur.nom)

    if (verifierPrecision(attaquant) == true) {
    
    defenseur.pointsDeVie = defenseur.pointsDeVie - attaquant.attaque
    console.log("Touché ! " + defenseur.nom + " a maintenant " + defenseur.pointsDeVie + " PV")
    } else {
    console.log(attaquant.nom + " a raté son coup !")
}
}


let tour = 1


while (guerrier1.pointsDeVie > 0 && guerrier2.pointsDeVie > 0) {
    console.log("--- Tour " + tour + " ---")

    attaquer(guerrier1, guerrier2)


    if (guerrier2.pointsDeVie > 0) {
    attaquer(guerrier2, guerrier1)
}

tour++
}


if (guerrier1.pointsDeVie > 0) {
    console.log(guerrier1.nom + " remporte le combat !")
} else {
    console.log(guerrier2.nom + " remporte le combat !")
}