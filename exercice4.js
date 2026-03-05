const paires = [
[ 0 , ""],
[0   ,"0"],
[0 , false],
["" , false],
[null ,undefined],
[null , false],
[NaN  , NaN],
[1   ,  "1"],
[" \t\n " , 0] ,
];
let differences = 0;



for (let i = 0; i < paires.length; i++) {
    let a = paires[i][0];
    let b = paires[i][1];

    let resDouble = (a == b);
    let resTriple = (a === b);


    let labelA = typeof a === 'string' ? `"${a}"` : a;
    let labelB = typeof b === 'string' ? `"${b}"` : b;

    console.log(`${labelA} == ${labelB} \t -> ${resDouble}    |   ${labelA} === ${labelB} \t -> ${resTriple}`);

    
    if (resDouble !== resTriple) {
        differences++;
    }
}


console.log("---");
console.log(`${differences} paire(s) où == et === donnent des résultats différents`);