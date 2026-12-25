const rateLimit = require('express-rate-limit');

const limitarRequisicoes = rateLimit({
    windowMs: 60 * 1000,
    max: 5,
    message: {
        mensagem: 'Muitas requisições. Tente novamente mais tarde.'
    },
    standardHeaders: true,
    legacyHeaders: false
});

module.exports = limitarRequisicoes;