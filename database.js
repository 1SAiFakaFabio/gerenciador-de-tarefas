const mongoose = require('mongoose');

async function conectarBanco() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error('Defina a variável de ambiente MONGODB_URI (veja o arquivo .env.example).');
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
}

module.exports = conectarBanco;
