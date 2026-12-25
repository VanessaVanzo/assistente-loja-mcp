function autenticarServico(req, res, next) {

    const authHeader = req.headers.authorization;

    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            mensagem: 'Token de serviço não informado'
        });
    }

    if (token !== process.env.SERVICE_TOKEN) {
        return res.status(403).json({
            mensagem: 'Token de serviço inválido'
        });
    }

    next();
}

module.exports = autenticarServico;