type Sucesso = { tipo: "sucesso"; dados: string[] };
type Erro = { tipo: "erro"; mensagem: string };
type Resultado = Sucesso | Erro;

function exibirResultado(r: Resultado) {
  if (r.tipo === "sucesso") {
    return r.dados;
  }
  return r.mensagem;
}
