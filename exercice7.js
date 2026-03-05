
let nomProduit = "Clavier mécanique";
let prix = 89.99;
let quantite = 3;
let codePromo = null;
let reductionPourcentage = 10;
let estMembre = true;
let soldeCompte = 250;


let sousTotal = prix * quantite;
console.log(`Sous-total : ${sousTotal} MAD`);


let montantReduction = (codePromo !== null && estMembre) 
    ? (sousTotal * reductionPourcentage / 100) 
    : 0;
console.log(`Montant de la réduction : ${montantReduction} MAD`);


let totalFinal = sousTotal - montantReduction;
console.log(`Total final : ${totalFinal} MAD`);


let paiementAccepte = soldeCompte >= totalFinal;
let statut = paiementAccepte ? "Paiement accepté" : "Solde insuffisant";
console.log(statut);


let nouveauSolde = soldeCompte;
if (paiementAccepte) {
    nouveauSolde = soldeCompte - totalFinal;
    console.log(`Nouveau solde : ${nouveauSolde} MAD`);
}


console.log("===== RÉCAPITULATIF =====");
console.log(`Produit   : ${nomProduit}`);
console.log(`Quantité  : ${quantite}`);
console.log(`Prix unit.: ${prix} MAD`);
console.log(`Sous-total: ${sousTotal} MAD`);
console.log(`Réduction : ${montantReduction} MAD`);
console.log(`Total     : ${totalFinal} MAD`);
console.log(`Statut    : ${statut}`);
console.log(`Solde     : ${nouveauSolde} MAD`);
console.log("=========================");

