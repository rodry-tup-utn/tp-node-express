import express from "express";

const app = express();
const PORT = 3000;
let totalPeticiones = 0;

app.use((req, res, next) => {
  totalPeticiones++;
  console.log(`Total peticiones: ${totalPeticiones}`);
  next();
});

const validarEdad = (req, res, next) => {
  const edad = req.query.edad;
  if (!edad) {
    return res.status(400).send("Falta el parámetro edad");
  }
  if (isNaN(edad)) {
    return res.status(400).send("El parámetro edad debe ser un número");
  }
  if (edad < 18) {
    return res.status(403).send("Acceso no autorizado");
  }
  next();
};

app.get("/", (req, res) => {
  if (res.status(200)) {
    res.send("Bienvendi a la API del TP2");
  }
});

app.get("/hora", (req, res) => {
  if (res.status(200)) {
    res.send("Hora actual " + new Date().toLocaleTimeString("es-ES"));
  }
});

app.get("/edad", (req, res) => {
  const edad = req.query.edad;
  if (!edad) {
    return res.status(400).send("Falta el parámetro edad");
  }
  if (isNaN(edad)) {
    return res.status(400).send("El parámetro edad debe ser un número");
  }
  if (edad < 18) {
    return res.status(403).send("Acceso no autorizado");
  }
  if (res.status(200)) {
    res.send("Acceso autorizado");
  }
});

app.get("/producto/:id", (req, res) => {
  const id = req.params.id;
  if (isNaN(id)) {
    return res.status(400).send("El id debe ser numérico");
  }
  res.status(200).send(`Id de producto: ${id} `);
});

app.get("/promedio", (req, res) => {
  const { nota1, nota2, nota3 } = req.query;
  const totalNotas = 3;

  if (!nota1 || !nota2 || !nota3) {
    return res
      .status(400)
      .send("Faltan parámetros de nota (nota1, nota2, nota3)");
  }

  if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
    return res.status(400).send("Las notas deben ser numéricas");
  }

  const promedio = (parseFloat(nota1) + parseFloat(nota2) + parseFloat(nota3)) / totalNotas;
  res.status(200).send(`El promedio de las notas es ${promedio.toFixed(2)} `);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
