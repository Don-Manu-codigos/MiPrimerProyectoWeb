// routes/index.js
const express = require('express');
const router = express.Router();

// Ruta para la página principal (Dashboard)
router.get('/', (req, res) => {
    res.render('dashboard', { 
        titulo: 'Panel Principal - Consultora San José',
        moduloActivo: 'inicio'
    });
});

module.exports = router;