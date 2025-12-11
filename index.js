const express = require('express');
const app = express();
const db = require('./models');

app.use(express.json());

// Rutas
app.use('/api/authors', require('./routes/authorRoutes'));
app.use('/api/posts', require('./routes/postRoutes'));

db.sequelize.sync().then(() => {
  app.listen(3000, () => console.log("Servidor en puerto 3000"));
});
