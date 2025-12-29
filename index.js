let nomeHeroi = "Rhian";
let quantidadeXp = 5000;
let classeHeroi = [
  "Ferro",
  "Bronze",
  "Prata",
  "Ouro",
  "Platina",
  "Ascendente",
  "Imortal",
  "Radiante",
];

if (quantidadeXp < 1000) {
  console.log(`Sua classificação é Ferro`);
} else if (quantidadeXp >= 1000 && quantidadeXp < 2000) {
  console.log(`Sua classificação é Bronze`);
} else if (quantidadeXp >= 2000 && quantidadeXp < 5000) {
  console.log(`Sua classificação é Prata`);
} else if (quantidadeXp >= 5000 && quantidadeXp < 7000) {
  console.log(`Sua classificação é Ouro`);
} else if (quantidadeXp >= 7000 && quantidadeXp < 8000) {
  console.log(`Sua classificação é Platina`);
} else if (quantidadeXp >= 8000 && quantidadeXp < 9000) {
  console.log(`Sua classificação é Ascendente`);
} else if (quantidadeXp >= 9000 && quantidadeXp < 10000) {
  console.log(`Sua classificação é Imortal`);
} else {
  quantidadeXp > 10000;
  console.log(`Sua classificação é Radiante`);
}
