function autorizarPerfil(...perfisPermitidos) {

    return (req, res, next) => {

        if (!perfisPermitidos.includes(req.usuario.perfil)) {
            return res.status(403).json({
                mensagem: 'Você não tem permissão para executar esta operação'
            });
        }

        next();
    };
}

module.exports = autorizarPerfil;