const bcrypt = require('bcryptjs');

const usuarios = [
    {
        id: 1,
        usuario: 'admin',
        senha: bcrypt.hashSync('admin123', 10),
        perfil: 'admin'
    },
    {
        id: 2,
        usuario: 'consulta',
        senha: bcrypt.hashSync('consulta123', 10),
        perfil: 'consulta'
    }
];

module.exports = usuarios;