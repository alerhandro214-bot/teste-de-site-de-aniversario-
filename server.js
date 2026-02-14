const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const app = express();
const db = new sqlite3.Database("./comentarios.db");

app.use(bodyParser.json());
app.use(express.static("public")); // pasta para o site

// Cria tabela se não existir
db.run("CREATE TABLE IF NOT EXISTS comentarios (id INTEGER PRIMARY KEY, nome TEXT, mensagem TEXT)");

app.post("/comentarios", (req, res) => {
  const { nome, mensagem } = req.body;
  db.run("INSERT INTO comentarios (nome, mensagem) VALUES (?, ?)", [nome, mensagem], function(err) {
    if (err) return res.status(500).send(err);
    res.send({ id: this.lastID, nome, mensagem });
  });
});

app.get("/comentarios", (req, res) => {
  db.all("SELECT * FROM comentarios", [], (err, rows) => {
    if (err) return res.status(500).send(err);
    res.send(rows);
  });
});

app.listen(3000, () => console.log("Servidor rodando em http://localhost:3000"));
