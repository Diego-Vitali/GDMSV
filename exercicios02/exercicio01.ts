interface Livro {
  titulo: string;
  autor: string;
  ano: number;
  disponivel: boolean;
}

let biblioteca: Livro[] = [
  {
    titulo: "Eu, Robo",
    autor: "isaac Asimov",
    ano: 1950,
    disponivel: false,
  },
  {
    titulo: "Dom Casmurro",
    autor: "Machado de Assis",
    ano: 1899,
    disponivel: true,
  },
  {
    titulo: "1984",
    autor: "George Orwell",
    ano: 1949,
    disponivel: true,
  },
  {
    titulo: "Grande Sertão: Veredas",
    autor: "João Guimarães Rosa",
    ano: 1956,
    disponivel: false,
  },
  {
    titulo: "O Pequeno Príncipe",
    autor: "Antoine de Saint-Exupéry",
    ano: 1943,
    disponivel: true,
  },
];

function listarTitulosDisponiveis(livros: Livro[]): string[] {
  let livrosDisponiveis = livros.filter((livro) => livro.disponivel === true);
  return livrosDisponiveis.map((nomes) => nomes.titulo);
}

console.log(listarTitulosDisponiveis(biblioteca));
