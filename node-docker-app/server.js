const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const port = 3000;
const dataFile = path.join(__dirname, 'data.json');

function writeCurrentDateTime() {
  const timedate = new Date().toLocaleString('pt-BR');
  const data = {
    timedate,
  };

  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2), 'utf8');
}

writeCurrentDateTime();

app.get('/', (req, res) => {
  res.send('Servidor rodando na porta 3000. O arquivo data.json foi gerado.');
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
