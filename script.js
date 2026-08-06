document.addEventListener("DOMContentLoaded", () => {
  
  // 1. CUENTA REGRESIVA AL 18/12/2026 21:00 HS
  const fechaEvento = new Date("Dec 18, 2026 21:00:00").getTime();

  const contadorInterval = setInterval(() => {
    const ahora = new Date().getTime();
    const diferencia = fechaEvento - ahora;

    if (diferencia < 0) {
      clearInterval(contadorInterval);
      document.getElementById("contador").innerHTML = "<p style='color:#f7df8b; font-family:Cinzel'>¡LLEGÓ EL GRAN DÍA! 🎉</p>";
      return;
    }

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    document.getElementById("dias").innerText = dias < 10 ? "0" + dias : dias;
    document.getElementById("horas").innerText = horas < 10 ? "0" + horas : horas;
    document.getElementById("minutos").innerText = minutos < 10 ? "0" + minutos : minutos;
    document.getElementById("segundos").innerText = segundos < 10 ? "0" + segundos : segundos;
  }, 1000);

  // 2. CONFIRMAR POR WHATSAPP CON NOMBRE Y APELLIDO
  const btnWhatsapp = document.getElementById("btn-whatsapp");
  if (btnWhatsapp) {
    btnWhatsapp.addEventListener("click", () => {
      const nombreInput = document.getElementById("nombre-invitado").value.trim();
      
      if (nombreInput === "") {
        alert("Por favor, ingresá tu Nombre y Apellido antes de confirmar.");
        return;
      }

      const miNumero = "5491140737009"; // Tu número asignado
      const mensaje = `¡Hola! Soy ${nombreInput} y quiero confirmar mi asistencia para los XV de Maria Antonia ❤️✨`;
      const urlWhatsapp = `https://wa.me/${miNumero}?text=${encodeURIComponent(mensaje)}`;

      window.open(urlWhatsapp, "_blank");
    });
  }

  // 3. COPIAR ALIAS
  const btnCopiar = document.getElementById("btn-copiar");
  if (btnCopiar) {
    btnCopiar.addEventListener("click", () => {
      const alias = document.getElementById("alias-texto").innerText;
      navigator.clipboard.writeText(alias).then(() => {
        alert("¡Alias '" + alias + "' copiado al portapapeles! 📋");
      }).catch(() => {
        alert("Copia manualmente el alias: " + alias);
      });
    });
  }

  // 4. AGENDAR EVENTO (.ICS)
  const btnAgendar = document.getElementById("btn-agendar");
  if (btnAgendar) {
    btnAgendar.addEventListener("click", () => {
      const title = "Mis XV Años - Maria Antonia 🎉";
      const description = "¡Te espero para festejar juntos mis XV! Confirmar asistencia antes del 18/11/2026.";
      const location = "IRISLAY Salón Multieventos, Mercedes 3409 entre Castillo, Moreno";
      const startDate = "20261218T210000"; 
      const endDate = "20261219T050000";

      const icsData = 
`BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Invitacion Digital XV//ES
BEGIN:VEVENT
SUMMARY:${title}
DESCRIPTION:${description}
LOCATION:${location}
DTSTART:${startDate}
DTEND:${endDate}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

      const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.setAttribute('download', 'Mis_XV_Maria_Antonia.ics');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  }
});

// SCROLL SUAVE DESDE LA PORTADA
function scrollHaciaAbajo() {
  document.querySelector('.contador-section').scrollIntoView({
    behavior: 'smooth'
  });
}