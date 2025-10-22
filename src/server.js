import express from 'express';

const app = express();
const PORT = 3000;
app.use((req, res, next) => {
    totalPeticiones++;
    const fecha = new Date().toLocaleDateString('es-ES') + " " + new Date().toLocaleTimeString('es-ES');
    const ip = req.ip;
    const method = req.method;
    const url = req.originalUrl;

    console.log(`Fecha: ${fecha} \nIP: ${ip} \nMethod: ${method} \nURL: ${url}`);
    next();
})



app.get('/', (req, res) => {
    if (res.status(200)) {
        res.send('Hola, este es el endpoint raíz');
    }   
})

app.get('/saludo/:nombre', (req, res) => {
    const {nombre} = req.params;
    if (res.status(200)) {
        res.send(`Hola, ${nombre}`);
    }
})

app.get('/sumar', (req, res) => {
    const {num1, num2} = req.query;
    if (!num1 || !num2) {
        return res.status(400).send('Faltan parámetros');
    }
    if (isNaN(num1) || isNaN(num2)) {
        return res.status(400).send('Los parámetros deben ser números');
    }
    const resultado = Number(num1) + Number(num2);
    if (res.status(200)) {
        res.send(`El resultado de la suma es: ${resultado}`);
    }
})

app.get('/fecha', (req, res) => {
    if (res.status(200)) {
        res.send("Fecha actual" + new Date().toLocaleDateString('es-ES') + " " + new Date().toLocaleTimeString('es-ES'));
    }
})

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
})