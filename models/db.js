// LADO: SERVIDOR (Node)
// ===== 1. TRAER LAS HERRAMIENTAS =====
const Database = require("better-sqlite3");
const path = require("path");

// ===== 2. ABRIR LA BASE DE DATOS =====
// Si el archivo database.db no existe, se crea solo
const rutaBaseDeDatos = path.join(__dirname, "..", "database.db");///codigo de contencion d ecarpetass
const db = new Database(rutaBaseDeDatos);

// Encender la regla que une cada enlace con su tema
db.pragma("foreign_keys = ON");///pragma es la configuracion de sqlite que aca ajusta que exisitran las llaves de segurirada

// ===== 3. CREAR LA TABLA DE TEMAS =====
// "IF NOT EXISTS" significa: créala solo si todavía no existe
const sqlTemas = `
  CREATE TABLE IF NOT EXISTS temas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    votos INTEGER NOT NULL DEFAULT 0
  )
`;
db.exec(sqlTemas);/// se ejecuta la tabla

// ===== 4. CREAR LA TABLA DE ENLACES =====
// tema_id dice a qué tema pertenece cada enlace
// ON DELETE CASCADE: si borro un tema, se borran sus enlaces
const sqlEnlaces = `
  CREATE TABLE IF NOT EXISTS enlaces (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tema_id INTEGER NOT NULL,
    titulo TEXT NOT NULL,
    url TEXT NOT NULL,
    votos INTEGER NOT NULL DEFAULT 0,
    FOREIGN KEY (tema_id) REFERENCES temas(id) ON DELETE CASCADE 
)

`;
db.exec(sqlEnlaces); ///se ejecuta la tabla

// ===== 5. ENTREGAR LA CONEXIÓN =====
module.exports = db;