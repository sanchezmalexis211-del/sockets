import { db } from "./firebase.js"; // tu conexión
import { collection, addDoc, getDocs, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

const socket = io(); // Conexión a Socket.IO

const chat = document.getElementById("chat");
const nombreInput = document.getElementById("nombre");
const mensajeInput = document.getElementById("mensaje");
const enviarBtn = document.getElementById("enviar");

let miNombre = "";

// Función para mostrar mensajes en pantalla
function mostrarMensaje(nombre, texto) {
  const div = document.createElement("div");
  div.textContent = `${nombre}: ${texto}`;
  div.classList.add("mensaje");
  div.classList.add(nombre === miNombre ? "yo" : "otro");
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

// Enviar mensaje al presionar botón
enviarBtn.addEventListener("click", async () => {
  if (!miNombre) {
    miNombre = nombreInput.value || "Anonimo";
    nombreInput.disabled = true;
  }

  const texto = mensajeInput.value;
  if (texto.trim() !== "") {
    const msg = {
      nombre: miNombre,
      texto,
      fecha: serverTimestamp()
    };

    // Guardar en Firebase
    await addDoc(collection(db, "mensajes"), msg);

    // Enviar por Socket.IO a otros clientes
    socket.emit("mensaje", msg);

    mensajeInput.value = "";
  }
});

// Escuchar mensajes en tiempo real desde Socket.IO
socket.on("mensaje", (msg) => {
  mostrarMensaje(msg.nombre, msg.texto);
});

// Cargar mensajes previos desde Firebase al iniciar
async function cargarMensajes() {
  const q = query(collection(db, "mensajes"), orderBy("fecha", "asc"));
  const querySnapshot = await getDocs(q);

  querySnapshot.forEach(doc => {
    const msg = doc.data();
    mostrarMensaje(msg.nombre, msg.texto);
  });
}

cargarMensajes();
