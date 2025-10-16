import express from 'express';

const app = express();
const PORT = 3000;
let totalPeticiones  = 0;

app.use((req, res, next) => {
    totalPeticiones++;
    console.log(`Total peticiones: ${totalPeticiones}`);
    next();
})

const validarEdad = (req, res, next) => {
    const edad = req.query.edad;
    if (!edad) {
        return res.status(400).send('Falta el parámetro edad');
    }
    if (isNaN(edad)) {
        return res.status(400).send('El parámetro edad debe ser un número');
    }
    if (edad < 18) {
        return res.status(403).send('Acceso no autorizado');
    }
    next();
}

app.get('/', (req, res) => {
    if (res.status(200)) {
        res.send('Bienvendi a la API del TP2');
    }
})

app.get('/hora', (req, res) => {
    if (res.status(200)) {
        res.send("Hora actual" + new Date().toLocaleTimeString('es-ES'));
    }
})

app.get('/edad', (req, res) => {
    const edad = req.query.edad;
    if (!edad) {
        return res.status(400).send('Falta el parámetro edad');
    }
    if (isNaN(edad)) {
        return res.status(400).send('El parámetro edad debe ser un número');
    }
    if (edad < 18) {
        return res.status(403).send('Acceso no autorizado');
    }
    if (res.status(200)) {
        res.send('Acceso autorizado');
    }
})

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
})