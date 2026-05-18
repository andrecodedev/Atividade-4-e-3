const express = require('express');
const app = express();
const userRoutes = require('./user-routes'); // Importando as rotas

app.use(express.json());

// Usando as rotas de usuário
app.use('/usuarios', userRoutes);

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

app.listen(3000, () => console.log('Servidor rodando na porta: 3000'));
