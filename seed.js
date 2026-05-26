require('dotenv').config();
const mongoose = require('mongoose');
const Aluno = require('./models/Aluno');

const alunosIniciais = [
  {
    "_id": "6a0bb982fac0fe2b12f0ab78",
    "ra": "1",
    "nome": "João Pedreiro",
    "disciplinas": [
      {
        "codigo": "MAT101",
        "nome": "Matemática",
        "professor": "Prof. Carlos"
      },
      {
        "codigo": "HIS101",
        "nome": "História",
        "professor": "Prof. Ana"
      },
      {
        "codigo": "POR101",
        "nome": "Português",
        "professor": "Prof. João"
      },
      {
        "codigo": "GEO101",
        "nome": "Geografia",
        "professor": "Prof. Ana"
      }
    ]
  },
  {
    "_id": "6a0bb98ffac0fe2b12f0ab7a",
    "ra": "2",
    "nome": "Eliney Albino",
    "disciplinas": [
      {
        "codigo": "MAT101",
        "nome": "Matemática",
        "professor": "Prof. Carlos"
      },
      {
        "codigo": "HIS101",
        "nome": "História",
        "professor": "Prof. Ana"
      },
      {
        "codigo": "GEO101",
        "nome": "Geografia",
        "professor": "Prof. Ana"
      }
    ]
  },
  {
    "_id": "6a0bb99afac0fe2b12f0ab7c",
    "ra": "3",
    "nome": "Pedro de 4",
    "disciplinas": [
      {
        "codigo": "CIE101",
        "nome": "Ciências",
        "professor": "Prof. João"
      },
      {
        "codigo": "HIS101",
        "nome": "História",
        "professor": "Prof. Ana"
      },
      {
        "codigo": "POR101",
        "nome": "Português",
        "professor": "Prof. João"
      },
      {
        "codigo": "GEO101",
        "nome": "Geografia",
        "professor": "Prof. Ana"
      },
      {
        "codigo": "EDF101",
        "nome": "Educação Física",
        "professor": "Prof. Carlos"
      }
    ]
  }
];

const seedDB = async () => {
    try {
        console.log('⏳ Conectando ao MongoDB...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Conectado ao MongoDB!');

        console.log('🧹 Limpando dados antigos...');
        await Aluno.deleteMany({});
        console.log('✅ Coleção de alunos limpa!');

        console.log('🌱 Inserindo alunos oficiais do professor...');
        await Aluno.insertMany(alunosIniciais);
        console.log('🚀 Banco de dados populado com os dados oficiais!');
        
    } catch (error) {
        console.error('❌ Erro ao popular banco de dados:', error);
    } finally {
        mongoose.connection.close();
        console.log('🔌 Conexão encerrada.');
    }
};

seedDB();
