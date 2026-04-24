const express = require("express");
const app = express();

app.use(express.json());

let personajes = [];
let idActual = 1;

// Ruta principal
app.get("/", (req, res) => {
    res.send("API RPG funcionando");
});

// Crear personaje
app.post("/personajes", (req, res) => {

    const nuevo = {
        id: idActual++,
        nombre: req.body.nombre,
        colorPiel: req.body.colorPiel,
        raza: req.body.raza,
        fuerza: req.body.fuerza,
        agilidad: req.body.agilidad,
        magia: req.body.magia,
        conocimiento: req.body.conocimiento
    };

    personajes.push(nuevo);

    res.json(nuevo);
});

// Listar personajes
app.get("/personajes", (req, res) => {
    res.json(personajes);
});

// Buscar personaje por ID
app.get("/personajes/:id", (req, res) => {

    const personaje = personajes.find(p => p.id == req.params.id);

    if (!personaje) {
        return res.status(404).json({
            mensaje: "Personaje no encontrado"
        });
    }

    res.json(personaje);
});

// Actualizar personaje
app.put("/personajes/:id", (req, res) => {

    const personaje = personajes.find(p => p.id == req.params.id);

    if (!personaje) {
        return res.status(404).json({
            mensaje: "Personaje no encontrado"
        });
    }

    personaje.nombre = req.body.nombre;
    personaje.colorPiel = req.body.colorPiel;
    personaje.raza = req.body.raza;
    personaje.fuerza = req.body.fuerza;
    personaje.agilidad = req.body.agilidad;
    personaje.magia = req.body.magia;
    personaje.conocimiento = req.body.conocimiento;

    res.json(personaje);
});

// Eliminar personaje
app.delete("/personajes/:id", (req, res) => {

    const personaje = personajes.find(p => p.id == req.params.id);

    if (!personaje) {
        return res.status(404).json({
            mensaje: "Personaje no encontrado"
        });
    }

    personajes = personajes.filter(p => p.id != req.params.id);

    res.json({
        mensaje: "Personaje eliminado"
    });
});

// Sistema de batalla
app.post("/batalla", (req, res) => {

    const { id1, id2 } = req.body;

    const p1 = personajes.find(p => p.id == id1);
    const p2 = personajes.find(p => p.id == id2);

    if (!p1 || !p2) {
        return res.status(404).json({
            mensaje: "Uno o ambos personajes no existen"
        });
    }

    const puntaje1 =
        (p1.fuerza * 2) +
        (p1.agilidad * 1.5) +
        (p1.magia * 2) +
        (p1.conocimiento);

    const puntaje2 =
        (p2.fuerza * 2) +
        (p2.agilidad * 1.5) +
        (p2.magia * 2) +
        (p2.conocimiento);

    let ganador = "";

    if (puntaje1 > puntaje2) {
        ganador = p1.nombre;
    } else if (puntaje2 > puntaje1) {
        ganador = p2.nombre;
    } else {
        ganador = "Empate";
    }

    res.json({
        personaje1: p1.nombre,
        personaje2: p2.nombre,
        puntaje1,
        puntaje2,
        ganador
    });
});

app.listen(3000, () => {
    console.log("Servidor corriendo en puerto 3000");
});