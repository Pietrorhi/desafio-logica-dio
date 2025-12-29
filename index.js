let nomeHeroi = "Rhian";
let quantidadeXp = 9450;
let ranking;

if (quantidadeXp < 1000) {
  ranking = "Ferro";
} else if (quantidadeXp >= 1000 && quantidadeXp < 2000) {
  ranking = "Bronze";
} else if (quantidadeXp >= 2000 && quantidadeXp < 5000) {
  ranking = "Prata";
} else if (quantidadeXp >= 5000 && quantidadeXp < 7000) {
  ranking = "Ouro";
} else if (quantidadeXp >= 7000 && quantidadeXp < 8000) {
  ranking = "Platina";
} else if (quantidadeXp >= 8000 && quantidadeXp < 9000) {
  ranking = "Ascendente";
} else if (quantidadeXp >= 9000 && quantidadeXp < 10000) {
  ranking = "Imortal";
} else {
  quantidadeXp > 10000;
  ranking = "Radiante";
}
console.log(`O Herói de nome ${nomeHeroi} está no ranking ${ranking}`);
