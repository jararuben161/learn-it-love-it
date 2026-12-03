// LADO: SERVIDOR (Node)
// ===== 1. TRAER LAS HERRAMIENTAS =====
const express = require("express");

// Traer las tareas de temas y las de enlaces
const controller = require("../controllers/temaController");
const enlaceController = require("../controllers/enlaceController");

// ===== 2. CREAR EL MAPA DE RUTAS =====
const router = express.Router();

// ===== 3. ANOTAR LAS RUTAS DE TEMAS =====
// Cada línea dice: método + dirección + tarea a ejecutar

// Ver la lista de temas      →  GET /temas
router.get("/", controller.listar);

// Crear un tema              →  POST /temas
router.post("/", controller.crear);

// Ver un tema con enlaces    →  GET /temas/5
router.get("/:id", controller.ver);

// Editar un tema             →  PUT /temas/5
router.put("/:id", controller.actualizar);

// Eliminar un tema           →  DELETE /temas/5
router.delete("/:id", controller.eliminar);

// Votar un tema              →  POST /temas/5/votar
router.post("/:id/votar", controller.votar);

// ===== 4. ANOTAR LA RUTA DE CREAR ENLACES =====
// Crear un enlace dentro del tema 5  →  POST /temas/5/enlaces
// Está aquí porque la dirección empieza con /temas
router.post("/:temaId/enlaces", enlaceController.crear);

// ===== 5. ENTREGAR EL MAPA =====
module.exports = router;