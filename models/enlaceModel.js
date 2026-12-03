// LADO: SERVIDOR (Node)
// Traer la conexión a la base de datos
const db = require("./db");

// Traer los enlaces de UN tema, el más votado primero
function porTema(temaId) {
  const consulta = db.prepare("SELECT * FROM enlaces WHERE tema_id = ? ORDER BY votos DESC, id DESC"); ///*=todas las columnas 
  const lista = consulta.all(temaId);
  return lista;
}

// Guardar un enlace nuevo dentro de un tema
function crear(temaId, titulo, url) {
  const consulta = db.prepare("INSERT INTO enlaces (tema_id, titulo, url) VALUES (?, ?, ?)");
  consulta.run(temaId, titulo, url);
}

// Cambiar el título y la URL de un enlace
function actualizar(id, titulo, url) {
  const consulta = db.prepare("UPDATE enlaces SET titulo = ?, url = ? WHERE id = ?");
  consulta.run(titulo, url, id);
}

// Borrar un enlace
function eliminar(id) {
  const consulta = db.prepare("DELETE FROM enlaces WHERE id = ?");
  consulta.run(id);
}

// Sumar un voto y devolver el enlace ya actualizado
function votar(id) {
  const sumar = db.prepare("UPDATE enlaces SET votos = votos + 1 WHERE id = ?");
  sumar.run(id);

  const buscar = db.prepare("SELECT * FROM enlaces WHERE id = ?");
  const enlace = buscar.get(id);
  return enlace;
}

// Entregar las funciones a quien las pida
module.exports = {
  porTema: porTema,
  crear: crear,
  actualizar: actualizar,
  eliminar: eliminar,
  votar: votar
};