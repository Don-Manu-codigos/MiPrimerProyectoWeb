// routes/cotizaciones.js
const express = require('express');
const router = express.Router();

// Mostrar lista de cotizaciones (http://localhost:3000/cotizaciones)
router.get('/', (req, res) => {
    res.render('cotizaciones', { 
        titulo: 'Gestión de Cotizaciones',
        moduloActivo: 'cotizaciones'
    });
});

// Mostrar formulario de nueva cotización
router.get('/nueva', (req, res) => {
    res.send('Aquí irá el formulario para crear nueva cotización');
});

module.exports = router;