require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const alunoRoutes = require('./aluno-routes'); // Mudamos de user para aluno

app.use(cors()); // Permite que o Front-end faça requisições
app.use(express.json());

// Conexão com o MongoDB (Com fallback para In-Memory se o Atlas estiver bloqueado pela rede)
const connectDB = async () => {
    if (process.env.USE_MEMORY_DB === 'true') {
        console.log('⏳ Iniciando MongoDB Em Memória...');
        const { MongoMemoryServer } = require('mongodb-memory-server');
        const mongoServer = await MongoMemoryServer.create();
        const uri = mongoServer.getUri();
        await mongoose.connect(uri);
        console.log('✅ Conectado ao MongoDB Em Memória (Local/Offline)!');
        await popularBancoSeVazio();
    } else {
        try {
            // Define timeout curto para não travar o boot se a porta 27017 estiver bloqueada
            await mongoose.connect(process.env.MONGODB_URI, {
                serverSelectionTimeoutMS: 5000 
            });
            console.log('✅ Conectado ao MongoDB Atlas!');
        } catch (err) {
            console.warn('⚠️ Erro ao conectar no MongoDB Atlas:', err.message);
            console.log('🔄 Rede bloqueada ou offline. Iniciando fallback para MongoDB Em Memória...');
            const { MongoMemoryServer } = require('mongodb-memory-server');
            const mongoServer = await MongoMemoryServer.create();
            const uri = mongoServer.getUri();
            await mongoose.connect(uri);
            console.log('✅ Conectado ao MongoDB Em Memória de fallback!');
            await popularBancoSeVazio();
        }
    }
};

const popularBancoSeVazio = async () => {
    const Aluno = require('./models/Aluno');
    const count = await Aluno.countDocuments();
    if (count === 0) {
        const alunosIniciais = [
          {
            "_id": "6a0bb982fac0fe2b12f0ab78",
            "ra": "1",
            "nome": "João Pedreiro",
            "disciplinas": [
              { "codigo": "MAT101", "nome": "Matemática", "professor": "Prof. Carlos" },
              { "codigo": "HIS101", "nome": "História", "professor": "Prof. Ana" },
              { "codigo": "POR101", "nome": "Português", "professor": "Prof. João" },
              { "codigo": "GEO101", "nome": "Geografia", "professor": "Prof. Ana" }
            ]
          },
          {
            "_id": "6a0bb98ffac0fe2b12f0ab7a",
            "ra": "2",
            "nome": "Eliney Albino",
            "disciplinas": [
              { "codigo": "MAT101", "nome": "Matemática", "professor": "Prof. Carlos" },
              { "codigo": "HIS101", "nome": "História", "professor": "Prof. Ana" },
              { "codigo": "GEO101", "nome": "Geografia", "professor": "Prof. Ana" }
            ]
          },
          {
            "_id": "6a0bb99afac0fe2b12f0ab7c",
            "ra": "3",
            "nome": "Pedro de 4",
            "disciplinas": [
              { "codigo": "CIE101", "nome": "Ciências", "professor": "Prof. João" },
              { "codigo": "HIS101", "nome": "História", "professor": "Prof. Ana" },
              { "codigo": "POR101", "nome": "Português", "professor": "Prof. João" },
              { "codigo": "GEO101", "nome": "Geografia", "professor": "Prof. Ana" },
              { "codigo": "EDF101", "nome": "Educação Física", "professor": "Prof. Carlos" }
            ]
          }
        ];
        await Aluno.insertMany(alunosIniciais);
        console.log('🌱 Banco em memória populado automaticamente com os dados oficiais do professor!');
    }
};

connectDB();

// Usando as novas rotas de aluno (Atividade 3)
app.use('/alunos', alunoRoutes);

app.get('/', (req, res) => {
    res.send('Servidor Rodando, André! Bora Dev!');
});

// Ajustando a soma para POST com JSON no Body
app.post("/soma", (req, res) => {
    const { n1, n2 } = req.body;

    const num1 = parseInt(n1);
    const num2 = parseInt(n2);

    if (isNaN(num1) || isNaN(num2)) {
        return res.status(400).send("Por favor, insira números válidos.");
    }

    const soma = num1 + num2;

    return res.send(`A soma de ${n1} e ${n2} é ${soma}`);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor rodando na porta: ${PORT}`));
