const express = require("express");
const app = express();
const Produto = require("./models/Produtos");
const bodyParser = require("body-parser");
const PORT = process.env.PORT || 8081;

app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json());

app.post("/cadastro", function(req, res){
    Produto.create({
        nome: req.body.nome,
        preco: req.body.preco,
        descricao: req.body.descricao
    }).then(function(){
        res.send("Produto cadastrado com sucesso!");
    }).catch(function(erro){
        res.send("Erro ao cadastrar o Produto" + erro);
    });
});

app.get("/", function(req, res){
    Produto.findAll().then(function(produtos){
        res.send(produtos);
    }).catch(function(erro){
        res.send("Erro ao buscar os dados " + erro);
    });
});

app.get("/:nome", function(req, res){
    Produto.findAll({where: {"nome": req.params.nome}}).then(function(produtos){
        res.send(produtos);
    }).catch(function(erro){
        res.send("Produto não existe na base de dados " + erro);
    });
});

app.patch("/atualizar/:id", function(req, res) {
    Produto.update({
        nome: req.body.nome,
        preco: req.body.preco,
        descricao: req.body.descricao},
        {where: {"id": req.params.id}}
    ).then(function(){
        res.send("Sucesso ao atualizar os dados do produto!");
    }).catch(function(erro){
        res.send("Erro ao atualizar os dados do produto " + erro);
    });
});

app.delete("/deletar/:id", function(req, res){
    Produto.destroy({where: {"id": req.params.id}}).then(function(){
        res.send("Produto deletado com sucesso!");
    }).catch(function(erro){
        res.send("Erro ao deletar produto " + erro);
    });
});

app.listen(PORT,"0.0.0.0",function(){
    console.log("Servidor está rodando...");
});