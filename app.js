// app.js
const express = require('express');
const path = require('path');
const app = express();

// 1. Configuración
app.set('views', path.join(__dirname, 'views')); // Dice dónde están las vistas
app.set('view engine', 'pug'); // Dice que usaremos Pug

app.use(express.static(path.join(__dirname, 'public'))); // Archivos públicos (CSS, imgs)
app.use(express.urlencoded({ extended: true })); // Para leer datos de formularios

// 2. Importar Rutas (Los "Gerentes")
const indexRouter = require('./routes/index');
const cotizacionesRouter = require('./routes/cotizaciones');

// 3. Usar las Rutas
app.use('/', indexRouter); // Página principal (Dashboard)
app.use('/cotizaciones', cotizacionesRouter); // Sección de cotizaciones

// 4. Iniciar Servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Sistema San José corriendo en: http://localhost:${PORT}`);
});