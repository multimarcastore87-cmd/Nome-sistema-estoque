const express = require("express");
const app = express();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const SECRET = "minha-chave-secreta";
app.use(express.json());
app.use(express.static("public"));
app.post("/login", async (req, res) => {
  const { loja, senha } = req.body;

  const user = usuarios.find(u => u.loja === loja);

  if (!user) {
    return res.json({ ok: false, msg: "Usuário não encontrado" });
  }

  const senhaOk = await bcrypt.compare(senha, user.senha);

  if (!senhaOk) {
    return res.json({ ok: false, msg: "Senha inválida" });
  }

  const token = jwt.sign({ loja }, SECRET, { expiresIn: "1h" });

  res.json({ ok: true, token });
});
});
// "banco de dados" simples (temporário)
let usuarios = [
  {
    loja: "admin",
    senha: bcrypt.hashSync("1234", 10)
  }
];
let produtos = [];
let usuarioLogado = "loja-demo";
let dados = {
  "loja-demo": []
};
// cadastrar produto
app.post("/produtos", (req, res) => {
  const produto = req.body;
  produtos.push(produto);
  res.json({ ok: true, produtos });
});

// listar produtos
app.get("/produtos", (req, res) => {
  res.json(produtos);
});
// registrar venda e diminuir estoque
app.post("/venda", (req, res) => {
  const { nome, quantidade } = req.body;

  const produto = produtos.find(p => p.nome === nome);

  if (!produto) {
    return res.json({ ok: false, msg: "Produto não encontrado" });
  }

  if (produto.estoque < quantidade) {
    return res.json({ ok: false, msg: "Estoque insuficiente" });
  }

  produto.estoque -= quantidade;

  res.json({ ok: true, produto });
});
app.listen(3003, () => {
  console.log("Sistema de Estoque rodando 🚀");
});