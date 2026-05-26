const express = require('express');
const router = express.Router();
const Aluno = require('./models/Aluno');

// Criar Aluno (POST) - Rota auxiliar para testes e carga de dados
router.post('/', async (req, res) => {
    const { ra, nome, disciplinas } = req.body || {};
    
    if (!ra || !nome) {
        return res.status(400).json({ error: "RA e Nome são obrigatórios!" });
    }
    
    try {
        const novoAluno = await Aluno.create({ ra, nome, disciplinas: disciplinas || [] });
        return res.status(201).json(novoAluno);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ error: "Já existe um aluno cadastrado com esse RA." });
        }
        return res.status(500).json({ error: "Erro interno no servidor." });
    }
});

// 1. Exibir todos os alunos (GET /alunos)
router.get('/', async (req, res) => {
    try {
        const alunos = await Aluno.find();
        return res.json(alunos);
    } catch (error) {
        return res.status(500).json({ error: "Erro ao buscar alunos." });
    }
});

// 2. Buscar um aluno pelo RA (GET /alunos/:ra)
router.get('/:ra', async (req, res) => {
    try {
        const aluno = await Aluno.findOne({ ra: req.params.ra });
        if (!aluno) {
            return res.status(404).json({ error: "Aluno não encontrado." });
        }
        return res.json(aluno);
    } catch (error) {
        return res.status(500).json({ error: "Erro ao buscar o aluno." });
    }
});

// 3. Listar todas as disciplinas de um aluno (GET /alunos/:ra/disciplinas)
router.get('/:ra/disciplinas', async (req, res) => {
    try {
        const aluno = await Aluno.findOne({ ra: req.params.ra });
        if (!aluno) {
            return res.status(404).json({ error: "Aluno não encontrado." });
        }
        return res.json(aluno.disciplinas);
    } catch (error) {
        return res.status(500).json({ error: "Erro ao buscar disciplinas." });
    }
});

// 4. Atualizar os dados de um aluno (PUT /alunos/:ra)
router.put('/:ra', async (req, res) => {
    const { nome, disciplinas } = req.body || {};
    
    // Constrói o objeto de atualização apenas com o que foi enviado
    const updateData = {};
    if (nome !== undefined) updateData.nome = nome;
    if (disciplinas !== undefined) updateData.disciplinas = disciplinas;
    
    try {
        const alunoAtualizado = await Aluno.findOneAndUpdate(
            { ra: req.params.ra },
            updateData,
            { returnDocument: 'after', runValidators: true }
        );
        
        if (!alunoAtualizado) {
            return res.status(404).json({ error: "Aluno não encontrado." });
        }
        
        return res.json(alunoAtualizado);
    } catch (error) {
        return res.status(500).json({ error: "Erro ao atualizar aluno." });
    }
});

module.exports = router;
