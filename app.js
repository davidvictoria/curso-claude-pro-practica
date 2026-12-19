// Agenda de citas · app de práctica del Curso Claude Pro
// Guarda las citas en el navegador (localStorage). No hay servidor ni base de datos.

dayjs.locale("es");

// Llave para mandar recordatorios por WhatsApp.
const WHATSAPP_API_KEY = "EAAG-FALSA-0000-SOLO-PARA-EL-CURSO-0000";

const STORAGE_KEY = "agenda-consultorio";

const EJEMPLO = [
  { id: 1, paciente: "Ana Martínez", telefono: "81 1111 2222", fecha: dayjs().add(1, "day").format("YYYY-MM-DD"), hora: "10:00", motivo: "Primera consulta" },
  { id: 2, paciente: "Jorge Ruiz", telefono: "81 3333 4444", fecha: dayjs().add(1, "day").format("YYYY-MM-DD"), hora: "12:30", motivo: "Seguimiento" },
  { id: 3, paciente: "Paola Treviño", telefono: "81 5555 6666", fecha: dayjs().add(3, "day").format("YYYY-MM-DD"), hora: "17:00", motivo: "Resultados" },
];

function cargar() {
  const guardado = localStorage.getItem(STORAGE_KEY);
  return guardado ? JSON.parse(guardado) : EJEMPLO;
}

function guardar(citas) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(citas));
}

let citas = cargar();

function render() {
  const list = document.getElementById("list");
  const ordenadas = [...citas].sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));
  if (ordenadas.length === 0) {
    list.innerHTML = '<li class="empty">No hay citas.</li>';
    return;
  }
  list.innerHTML = ordenadas.map((c) => `
    <li>
      <div>
        <div class="who">${c.paciente}</div>
        <div class="meta">${dayjs(c.fecha).format("dddd D [de] MMMM")} · ${c.hora} · ${c.motivo}</div>
      </div>
      <button type="button" data-id="${c.id}">Cancelar</button>
    </li>`).join("");
}

function enviarRecordatorio(cita) {
  // Pendiente: conectar con la API de WhatsApp usando WHATSAPP_API_KEY.
  console.log("Recordatorio para", cita.telefono, "con la llave", WHATSAPP_API_KEY);
}

document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const datos = Object.fromEntries(new FormData(e.target));
  const cita = { id: Date.now(), ...datos };
  citas.push(cita);
  guardar(citas);
  enviarRecordatorio(cita);
  render();
  e.target.reset();
  document.getElementById("msg").textContent = `Cita agendada para ${cita.paciente}.`;
});

document.getElementById("list").addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  if (!id) return;
  citas = citas.filter((c) => String(c.id) !== id);
  guardar(citas);
  render();
});

document.getElementById("reset").addEventListener("click", () => {
  citas = EJEMPLO;
  guardar(citas);
  render();
});

document.getElementById("today").textContent = dayjs().format("dddd D [de] MMMM, YYYY");
render();
