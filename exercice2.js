
let valeurs = [0, 1, "", "0", null, undefined, NaN, false, [], {}];


for (let i = 0; i < valeurs.length; i++) {
    let element = valeurs[i];
    let nomValeur;

    
    if (element === "") {
        nomValeur = "(chaine vide)";
    } else {
        nomValeur = String(element);
    }

    
    if (element) {
        console.log(nomValeur + " -> truthy");
    } else {
        console.log(nomValeur + " -> falsy");
    }
}