let usuarios = {
  "loja-demo": "1234",
  "empresa-x": "1234"
};
const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.json());
app.use(express.static("public"));

/* ======================
   CARREGAR DADOS
====================== */

let dados = {};

try {
  dados = JSON.parse(
    fs.readFileSync("./data/produtos.json")
  );
} catch {
  dados = {};
}

/* ======================
   SALVAR DADOS
====================== */

function salvarDados() {
  fs.writeFileSync(
    "./data/produtos.json",
    JSON.stringify(dados, null, 2)
  );
}

/* ======================
   CADASTRAR PRODUTO
====================== */

app.post("/produto", (req, res) => {

  const { loja, nome, quantidade } = req.body;

  if (!dados[loja]) {
    dados[loja] = [];
  }

  dados[loja].push({
    nome,
    quantidade
  });

  salvarDados();

  res.json({ ok: true });

});

/* ======================
   LISTAR PRODUTOS
====================== */

app.get("/produtos/:loja", (req, res) => {

  const loja = req.params.loja;

  res.json(dados[loja] || []);

});

/* ======================
   REGISTRAR VENDA
====================== */

app.post("/venda", (req, res) => {

  const { loja, nome } = req.body;

  const produtos = dados[loja] || [];

  const produto = produtos.find(p => p.nome === nome);

  if (produto && produto.quantidade > 0) {

    produto.quantidade--;

    salvarDados();

    res.json({ ok: true });

  } else {
    res.json({ ok: false });
  }

});


/* ======================
  ROTA LOGIN
====================== */
app.post("/login", (req,res)=>{

 const { loja, senha } = req.body;

 if(usuarios[loja] === senha){
   res.json({ok:true});
 }else{
   res.json({ok:false});
 }

});
/* ======================
  ROTA DASHBOARD
====================== */
app.get("/dashboard/:loja",(req,res)=>{

 const loja = req.params.loja;

 const produtos = dados[loja] || [];

 const totalProdutos = produtos.length;

 const estoqueTotal =
   produtos.reduce((s,p)=>s+p.quantidade,0);

 res.json({
   totalProdutos,
   estoqueTotal
 });

});
/* ======================
   SERVIDOR
====================== */

app.listen(3003, () => {
  console.log("Sistema de Estoque rodando 🚀");
});