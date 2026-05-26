let usuarios = [];

exports.obterTodos = (req, res) => {
    res.json(usuarios);
}

exports.inserir = (req, res) => {
    const novoUsuario = req.body;
    usuarios.push(novoUsuario);
    res.status(201).json(novoUsuario);
}