const express = require('express');
const router = express.Router();

// Simulação de "banco de dados"
let usuarios = [
    { id: 1, nome: "André Vitor", email: "andre@teste.com" }
];

// Rota para listar usuários
router.get('/', (req, res) => {
    res.json(usuarios);
});

// Rota para criar um usuário (POST)
router.post('/', (req, res) => {
    const { nome, email } = req.body || {}; // Fallback para não crashar
    
    if (!nome || !email) {
        return res.status(400).json({ error: "Nome e email são obrigatórios!" });
    }
    
    const novoUsuario = {
        id: usuarios.length + 1,
        nome,
        email
    };
    
    usuarios.push(novoUsuario);
    res.status(201).json(novoUsuario);
});

module.exports = router;
