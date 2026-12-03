// LADO: NAVEGADOR
// ===== FUNCIÓN 1: qué pasa al hacer clic en EDITAR =====
// Creo una función que espera respuestas del servidor; recibe el clic como "evento"
async function editarTema(evento) { ///async indica que se tendra que esperar a otras funciones 
  // Guardo el botón donde se hizo clic
  const boton = evento.target;  //// evento vien del navegador y targert con el 
  // Subo un nivel para quedarme con la tarjeta (li) que contiene al botón
  const tarjeta = boton.parentElement; /// viene de arriba y estas pidiendo elemento padre
  // Leo el número del tema, que está pegado en la tarjeta
  const id = tarjeta.getAttribute("data-id"); //// leer el atributo de dataid de tarjeta 
  // Leo el título que se ve ahora en la tarjeta
  const tituloActual = tarjeta.querySelector(".titulo").textContent;
  /// busca la tarjeta y lee lo   que dice
  
  const quiereEditar = confirm("¿editar este tema?");
  // Si dijo Cancelar, no hago nada y termino
  if (quiereEditar === false) {
    return;  
  }
  // Abro un cuadro para escribir el título nuevo, con el actual ya escrito
  const tituloNuevo = prompt("Nuevo título:", tituloActual);
  // Si apretó Cancelar, no hago nada y termino
  if (tituloNuevo === null) { ///null es dejarlo asi como esta 
    return;
  }
  // Si lo dejó vacío (solo espacios), no hago nada y termino
  if (tituloNuevo.trim() === "") {     
    return;
  }

  // Le aviso al servidor: PUT /temas/5, con el título nuevo adentro; espero su respuesta
  const respuesta = await fetch("/temas/" + id, { /// se esta esperando la respuesta de la direccion que compone 
    method: "PUT", ///put
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ titulo: tituloNuevo }) ////convierte el titulo en texto json para poder viajar 
  });

  // Si el servidor dijo que todo salió bien...
  if (respuesta.ok) {
    // ...recargo la página para ver el cambio
    location.reload();
  }
}

// ===== FUNCIÓN 2: qué pasa al hacer clic en ELIMINAR =====
async function eliminarTema(evento) {
  // Guardo el botón donde se hizo clic
  const boton = evento.target;
  // Subo un nivel para quedarme con la tarjeta
  const tarjeta = boton.parentElement;
  // Leo el número del tema
  const id = tarjeta.getAttribute("data-id");

  // Pregunto si está seguro; guardo si dijo Aceptar (true) o Cancelar (false)
  const quiereEliminar = confirm("¿Eliminar este tema?");
  // Si dijo Cancelar, no hago nada y termino
  if (quiereEliminar === false) {
    return;
  }

  // Le aviso al servidor: DELETE /temas/5; espero su respuesta
  const respuesta = await fetch("/temas/" + id, { method: "DELETE" }); /// se busca informacion y se anota en el const 

  // Si salió bien, recargo la página
  if (respuesta.ok) { ///si no esta OK n orecarga la pagina 
    location.reload();
  }
}

// ===== FUNCIÓN 3: compara dos tarjetas por sus votos (ayuda a ordenar) =====
function compararPorVotos(tarjetaA, tarjetaB) {
  // Leo los votos de la tarjeta A y los convierto de texto a número
  const votosA = Number(tarjetaA.querySelector(".votos").textContent);///desde el html se traenr los datos y se convierten en numeros 
  // Leo los votos de la tarjeta B y los convierto de texto a número
  const votosB = Number(tarjetaB.querySelector(".votos").textContent);
  // Si el resultado es positivo, B va primero; así quedan de mayor a menor
  return votosB - votosA;
} /// en la resta si es positivo b va antes, si es negativo a va antes y cero da igual 

// ===== FUNCIÓN 4: reordena las tarjetas de mayor a menor votos =====
function reordenar(lista) {
  // Junto todas las tarjetas de la lista en una lista de JavaScript
  const tarjetas = Array.from(lista.querySelectorAll("li")); /// array lo convierte en una lista normal de js 
  // Las ordeno usando la función de comparar
  tarjetas.sort(compararPorVotos);

  // Empiezo a contar desde la posición 0
  for (let i = 0; i < tarjetas.length; i++) {
    // Pongo cada tarjeta al final de la lista, una tras otra, en el orden nuevo
    lista.appendChild(tarjetas[i]);
  }
}

// ===== FUNCIÓN 5: qué pasa al hacer clic en VOTAR =====
async function votarTema(evento) {
  // Guardo el botón donde se hizo clic
  const boton = evento.target;
  // Subo un nivel para quedarme con la tarjeta
  const tarjeta = boton.parentElement;
  // Leo el número del tema
  const id = tarjeta.getAttribute("data-id");

  // Le aviso al servidor: POST /temas/5/votar; espero su respuesta
  const respuesta = await fetch("/temas/" + id + "/votar", { method: "POST" });

  // Si algo falló, no hago nada y termino
  if (respuesta.ok === false) {
    return;
  }

  // Abro la respuesta del servidor, que trae algo como { votos: 21 }
  const datos = await respuesta.json();
  // Cambio el número de votos que se ve en la tarjeta
  tarjeta.querySelector(".votos").textContent = datos.votos;
  // Acomodo las tarjetas; "tarjeta.parentElement" es la lista que las contiene
  reordenar(tarjeta.parentElement);
}

// ===== CONECTAR CADA BOTÓN CON SU FUNCIÓN =====

// Busco todos los botones de editar
const botonesEditar = document.querySelectorAll(".btn-editar"); ///query trae toda la lista de botones 
// Recorro la lista de botones, empezando en la posición 0
for (let i = 0; i < botonesEditar.length; i++) { /// busca btn-editar
  // A cada botón le digo: cuando te hagan clic, ejecuta editarTema
  botonesEditar[i].addEventListener("click", editarTema); ///le da un numeor aboton editar y lo mantiene escichando mas la funcion a poner
}

// Busco todos los botones de eliminar
const botonesEliminar = document.querySelectorAll(".btn-eliminar");
for (let i = 0; i < botonesEliminar.length; i++) {
  // A cada botón le digo: cuando te hagan clic, ejecuta eliminarTema
  botonesEliminar[i].addEventListener("click", eliminarTema);
}

// Busco todos los botones de votar
const botonesVotar = document.querySelectorAll(".btn-votar");
for (let i = 0; i < botonesVotar.length; i++) {
  // A cada botón le digo: cuando te hagan clic, ejecuta votarTema
  botonesVotar[i].addEventListener("click", votarTema);
}