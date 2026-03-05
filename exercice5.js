
let nombres = [
    0, 
    NaN, 
    Infinity, 
    -Infinity, 
    42, 
    3.14, 
    Number.MAX_SAFE_INTEGER + 1, 
    -0];
for (let i = 0; i < nombres.length; i++) {
    let v = nombres[i];
    let typeNombre = "";

    if (Number.isNaN(v)) {
        typeNombre = "INVALIDE";
    } 
    else if (v === Infinity || v === -Infinity) {
        typeNombre = "INFINI";
    } 
    else if (v === 0 && (1 / v === -Infinity)) {
        
        typeNombre = "ZERO NEGATIF";
    } 
    else if (Number.isSafeInteger(v)) {
        typeNombre = "ENTIER SUR";
    } 
    else if (Number.isInteger(v) && !Number.isSafeInteger(v)) {
        typeNombre = "ENTIER HORS LIMITES";
    } 
    else {
        typeNombre = "DECIMAL";
    }

    console.log(v + " -> " + typeNombre);
}