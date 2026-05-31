function obterPrimeiro<T>(lista: T[]): T {
  return lista[0];
}

const nomes = ["Diego", "Giovanna", "Julia"];
const primeiroNome = obterPrimeiro(nomes);

const numeros = [10, 2005, 41023];
const primeiroNumero = obterPrimeiro(numeros);

interface Produto {
  nome: string;
  preco: number;
}

const produtos: Produto[] = [
  { nome: "Computador", preco: 6000 },
  { nome: "Mouse", preco: 80 },
];

const primeiroProduto = obterPrimeiro(produtos);

console.log(primeiroNome.toUpperCase());
console.log(primeiroNumero.toFixed(2));
console.log(primeiroProduto.nome, primeiroProduto.preco);
