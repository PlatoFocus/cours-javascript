//1-declaration d'un prix unitaire et d'une quantite
let prixUnitaire = 250;
let quantite = 4;

//2- calcul du total et ajout d'une taxe de 10%
let totalHT = prixUnitaire * quantite;
let totalAvecTaxe = totalHT * 1.10;

//3- affichage du resultat
console.log("Total avec taxe : " + totalAvecTaxe.toFixed(2) + " gourdes");

//4- indiquer avec true ou false si le total depasse 1000
let depasse1000 = totalAvecTaxe > 1000;
console.log("Le total depasse 1000 gourdes : " + depasse1000);