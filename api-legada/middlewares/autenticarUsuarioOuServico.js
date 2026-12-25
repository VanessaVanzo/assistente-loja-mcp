const autenticarToken = require('./autenticarToken');
const autenticarServico = require('./autenticarServico');

function autenticarUsuarioOuServico(req, res, next) {

    const authHeader = req.headers.authorization;


    if (!authHeader) {
        return res.status(401).json({
            mensagem: 'Token não informado'
        });
    }

    const token = authHeader.split(' ')[1];

    if (token === process.env.SERVICE_TOKEN) {
        return autenticarServico(req, res, next);
    }

    return autenticarToken(req, res, next);
}

module.exports = autenticarUsuarioOuServico;