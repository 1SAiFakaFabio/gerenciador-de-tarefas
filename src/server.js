require('dotenv').config({ quiet: true });

const app = require('./app');
const conectarBanco = require('./config/database');

const PORT = process.env.PORT || 3000;

async function iniciar() {
  try {
    await conectarBanco();
    console.log('MongoDB conectado.');
    app.listen(PORT, () => console.log(`Servidor em http://localhost:${PORT}`));
  } catch (erro) {
    console.error('Não foi possível iniciar a aplicação:', erro.message);
    process.exit(1);
  }
}

iniciar();
