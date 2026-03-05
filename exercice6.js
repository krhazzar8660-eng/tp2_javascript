
let nom = null;
let age = 0;
let ville = "";
let score = undefined;
let actif = false;

const DEFAUT = "valeur par défaut";


console.log("--- PARTIE A (??) ---");
console.log(`nom   ?? : ${nom ?? DEFAUT}`);    
console.log(`age   ?? : ${age ?? DEFAUT}`);    
console.log(`ville ?? : ${ville ?? DEFAUT}`);   
console.log(`score ?? : ${score ?? DEFAUT}`);  
console.log(`actif ?? : ${actif ?? DEFAUT}`);   


console.log("\n--- PARTIE B (||) ---");
console.log(`nom   || : ${nom || DEFAUT}`);     
console.log(`age   || : ${age || DEFAUT}`);     
console.log(`ville || : ${ville || DEFAUT}`);   
console.log(`score || : ${score || DEFAUT}`);   
console.log(`actif || : ${actif || DEFAUT}`);   


console.log("\n--- PARTIE C (Comparaison) ---");

const variables = [
    { nomVar: "nom", val: nom },
    { nomVar: "age", val: age },
    { nomVar: "ville", val: ville },
    { nomVar: "score", val: score },
    { nomVar: "actif", val: actif }
];

variables.forEach(v => {
    let resNullish = v.val ?? DEFAUT;
    let resOr = v.val || DEFAUT;
    let comparaison = (resNullish === resOr) ? "même résultat" : "résultat différent";
    console.log(`${v.nomVar.padEnd(6)} : ?? et || -> ${comparaison}`);
});