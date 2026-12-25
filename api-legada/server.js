
const express = require('express');
require('dotenv').config();

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const usuarios = require('./config/usuarios');
const autenticarToken = require('./middlewares/autenticarToken');
const autorizarPerfil = require('./middlewares/autorizarPerfil');
const autenticarServico = require('./middlewares/autenticarServico');
const autenticarUsuarioOuServico = require('./middlewares/autenticarUsuarioOuServico');
const limitarRequisicoes = require('./middlewares/limitarRequisicoes');

const app = express();

app.use(express.json());

const PORT = 3000;


const produtos = [
    { id: 1, nome: 'Notebook', preco: 3500 },
    { id: 2, nome: 'Mouse', preco: 80 },
    { id: 3, nome: 'Teclado', preco: 150 }
];

app.post('/login', (req, res) => {
    const { usuario, senha } = req.body;

    const usuarioEncontrado = usuarios.find(
        u => u.usuario === usuario
    );

    if (!usuarioEncontrado) {
        return res.status(401).json({
            mensagem: 'Usuário ou senha inválidos'
        });
    }

    const senhaValida = bcrypt.compareSync(
        senha,
        usuarioEncontrado.senha
    );

    if (!senhaValida) {
        return res.status(401).json({
            mensagem: 'Usuário ou senha inválidos'
        });
    }

    const token = jwt.sign(
        {
            id: usuarioEncontrado.id,
            usuario: usuarioEncontrado.usuario,
            perfil: usuarioEncontrado.perfil
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '1h'
        }
    );

    res.json({
        mensagem: 'Login realizado com sucesso',
        token
    });
});



app.get('/produtos', limitarRequisicoes,autenticarUsuarioOuServico, (req, res) => {
    res.json(produtos);
});


app.get('/produtos/:id',limitarRequisicoes, autenticarUsuarioOuServico, (req, res) => {
   
    const id = Number(req.params.id);

    const produto = produtos.find(p => p.id === id);

    if (!produto) {
        return res.status(404).json({
            mensagem: 'Produto não encontrado'
        });
    }

    res.json(produto);
});

app.post('/produtos', autenticarToken, autorizarPerfil('admin'), (req, res) => {
    const novoProduto = {
        id: produtos.length + 1,
        nome: req.body.nome,
        preco: req.body.preco
    };

    produtos.push(novoProduto);

    res.status(201).json(novoProduto);
});

app.delete('/produtos/:id', autenticarToken, autorizarPerfil('admin'), (req, res) => {
    const id = Number(req.params.id);

    const indice = produtos.findIndex(p => p.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensagem: 'Produto não encontrado'
        });
    }

    const produtoExcluido = produtos.splice(indice, 1);

    res.json({
        mensagem: 'Produto excluído com sucesso',
        produto: produtoExcluido[0]
    });
});

app.listen(PORT, () => {
    console.log(`API executando na porta ${PORT}`);
});
