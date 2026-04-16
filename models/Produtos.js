const db = require("./db");

const Produto = db.sequelize.define("produtos", {
    nome: {
        type: db.Sequelize.STRING,
        allowNull: false
    },
    preco: {
        type: db.Sequelize.DOUBLE,
        allowNull: false
    },
    descricao: {
        type: db.Sequelize.TEXT,
        allowNull: false
    }
});

Produto.create({
    nome: "Ryzen 7 9600",
    preco: "980.99",
    descricao: "Processador da Serie 7 Ryzen."
});

Produto.sync({force: false});

module.exports = Produto;