let saldoVitorias = saldoRankeadas(20,5)
let nivel = ""

const niveis = [
  { min: 0, max: 10, nome: "Ferro" },
  { min: 11, max: 20, nome: "Bronze" },
  { min: 21, max: 50, nome: "Prata" },
  { min: 51, max: 80, nome: "Ouro" },
  { min: 81, max: 90, nome: "Diamante" },
  { min: 91, max: 100, nome: "Lendário" },
  { min: 101, max: Infinity, nome: "Ferro" }
];

for(let i = 0; i < niveis.length; i++){
  if( saldoVitorias >= niveis[i].min && saldoVitorias <= niveis[i].max ){
      nivel = niveis[i].nome
      break;
  }
}

function saldoRankeadas(vitorias, derrotas) {
    return vitorias - derrotas
}

console.log(
  "O Herói tem de saldo " + saldoVitorias + " vitórias e está no nível de " + nivel
)