// Esperamos a que el DOM se cargue completamente
document.addEventListener('DOMContentLoaded', () => {

    // ========================================================
    // SECCIÓN 1: HU002 - ESTIMACIÓN DE IMPACTO ENERGÉTICO
    // ========================================================
    
    // 1. Selección de elementos del DOM
    const formEstimacion = document.getElementById('form-estimacion');
    const selectEnergia = document.getElementById('tipo-energia');
    const selectConsumo = document.getElementById('nivel-consumo');
    const contenedorResultadoImpacto = document.getElementById('resultado-impacto');
    const txtKwh = document.getElementById('valor-kwh');
    const txtCo2 = document.getElementById('valor-co2');
    const barraProgreso = document.getElementById('barra-progreso');
    const textoEficiencia = document.getElementById('texto-eficiencia');

    // Tablas de cálculo según nivel de consumo ($kWh$ estimado mensual)
    const datosConsumo = {
        bajo: { kwh: 120, co2Factor: 0.23 },
        medio: { kwh: 250, co2Factor: 0.23 },
        alto: { kwh: 450, co2Factor: 0.23 }
    };

    // Escuchador de evento submit para HU002
    formEstimacion.addEventListener('submit', (evento) => {
        evento.preventDefault(); // Previene recarga de página

        const tipoEnergia = selectEnergia.value;
        const nivelConsumo = selectConsumo.value;

        if (!datosConsumo[nivelConsumo]) return;

        // Cálculo de consumo e impacto
        let kwhMensual = datosConsumo[nivelConsumo].kwh;
        
        // Ajuste según tipo de energía (Paneles solares reducen impacto de red)
        if (tipoEnergia === 'mixto') {
            kwhMensual = Math.round(kwhMensual * 0.6); // 40% ahorro por solar
        }

        // Cálculo aproximado de emisiones de CO2 (factor prom. 0.23 kg CO2/kWh)
        const kgCo2 = (kwhMensual * datosConsumo[nivelConsumo].co2Factor).toFixed(1);

        // Actualización de valores en la pantalla (DOM)
        txtKwh.textContent = `${kwhMensual} kWh/mes`;
        txtCo2.textContent = `${kgCo2} kg CO₂`;

        // Lógica para actualizar la barra de eficiencia energética
        let porcentajeEficiencia = 50;
        let colorBarra = '#f39c12'; // Amarillo por defecto
        let etiqueta = 'Eficiencia Promedio';

        if (nivelConsumo === 'bajo' || tipoEnergia === 'mixto') {
            porcentajeEficiencia = 85;
            colorBarra = '#2ecc71'; // Verde
            etiqueta = '¡Alta Eficiencia Energética!';
        } else if (nivelConsumo === 'alto') {
            porcentajeEficiencia = 30;
            colorBarra = '#e74c3c'; // Rojo
            etiqueta = 'Elevado consumo. Requiere atención.';
        }

        barraProgreso.style.width = `${porcentajeEficiencia}%`;
        barraProgreso.style.backgroundColor = colorBarra;
        textoEficiencia.textContent = etiqueta;

        // Mostrar tarjeta de resultados
        contenedorResultadoImpacto.classList.remove('resultado-oculto');
    });


    // ========================================================
    // SECCIÓN 2: HU001 - RECOMENDACIONES PERSONALIZADAS
    // ========================================================

    // 1. Selección de elementos del DOM
    const formHabitos = document.getElementById('form-habitos');
    const checksHabitos = document.querySelectorAll('.habito-check');
    const contenedorConsejos = document.getElementById('contenedor-consejos');
    const listaConsejos = document.getElementById('lista-consejos');

    // Diccionario de consejos automáticos vinculados al hábito
    const baseConsejos = {
        luces: 'Luces encendidas: Reemplaza focos por tecnología LED de alto rendimiento y aprovecha la luz natural durante el día.',
        vampiro: 'Consumo Vampiro:Utiliza multicontactos con interruptor para apagar completamente televisores y cargadores al terminar de usarlos.',
        terma: 'Calentador/Terma:Instala un temporizador (timer) digital para encender la terma solo 1 o 2 horas antes de usarla.',
        refrigerador: 'Refrigerador: Mantén el empaque de la puerta limpio y ajustado, y evita introducir alimentos calientes.'
    };

    // Escuchador de evento submit para HU001
    formHabitos.addEventListener('submit', (evento) => {
        evento.preventDefault();

        // Limpiar recomendaciones anteriores
        listaConsejos.innerHTML = '';

        let habitosSeleccionados = 0;

        // Recorremos los checkboxes seleccionados por el usuario
        checksHabitos.forEach((check) => {
            if (check.checked) {
                habitosSeleccionados++;
                const itemLi = document.createElement('li');
                itemLi.innerHTML = baseConsejos[check.value];
                listaConsejos.appendChild(itemLi);
            }
        });

        // Si no seleccionó ninguno, se le entrega un consejo general por defecto
        if (habitosSeleccionados === 0) {
            const itemLi = document.createElement('li');
            itemLi.innerHTML = 'Buen trabajo: Continúa manteniendo tus buenos hábitos diarios de consumo consciente en el hogar.';
            listaConsejos.appendChild(itemLi);
        }

        // Mostrar contenedor de consejos en pantalla
        contenedorConsejos.classList.remove('resultado-oculto');
    });

    // Esperar a que el DOM esté completamente cargado (garantizado también por el uso de 'defer')
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. SELECCIÓN DE ELEMENTOS DEL DOM
    const formChecklist = document.getElementById('form-checklist');
    const inputHora = document.getElementById('hora-alerta');
    const checkActivar = document.getElementById('activar-checklist');
    const mensajeConfirmacion = document.getElementById('mensaje-confirmacion');
    const panelTareas = document.getElementById('panel-tareas');

    // Variable para almacenar el temporizador activo
    let temporizadorAlerta = null;

    // 2. ESCUCHA DE EVENTOS
    // Escuchamos el evento 'submit' del formulario al guardar la configuración
    formChecklist.addEventListener('submit', (evento) => {
        // Prevenir la recarga de la página por defecto al enviar el formulario
        evento.preventDefault();

        // Obtener los valores ingresados por el usuario
        const horaSeleccionada = inputHora.value;
        const estaActivado = checkActivar.checked;

        if (!estaActivado) {
            // Si el usuario desmarca la opción, limpiamos alertas existentes
            if (temporizadorAlerta) clearTimeout(temporizadorAlerta);
            
            // Mostrar mensaje informando la desactivación
            mostrarMensaje('El checklist de descanso ha sido desactivado.', 'info');
            panelTareas.classList.remove('panel-tareas-visible');
            panelTareas.classList.add('panel-tareas-oculto');
            return;
        }

        // 3. REGISTRO Y CONFIGURACIÓN DEL SISTEMA
        // Guardar la configuración en localStorage para persistencia básica
        const configuracion = {
            hora: horaSeleccionada,
            activado: estaActivado
        };
        localStorage.setItem('configuracionChecklist', JSON.stringify(configuracion));

        // Programar la alerta diaria según la hora seleccionada
        programarAlertaDiaria(horaSeleccionada);

        // 4. CAMBIOS EN LA PÁGINA (MENSAJE DE CONFIRMACIÓN Y VISUALIZACIÓN)
        mostrarMensaje(`Configuración guardada correctamente. Alerta programada diariamente a las ${horaSeleccionada} hs.`, 'exito');
        
        // Mostrar el panel interactivo de tareas
        panelTareas.classList.remove('panel-tareas-oculto');
        panelTareas.classList.add('panel-tareas-visible');
    });

    // Función para mostrar mensajes de confirmación dinámicos
    function mostrarMensaje(texto, tipo) {
        mensajeConfirmacion.textContent = texto;
        mensajeConfirmacion.className = 'mensaje-exito'; // Aplica la clase visible en CSS
    }

    // Función para calcular y programar el aviso o recordatorio a la hora establecida
    function programarAlertaDiaria(horaString) {
        if (temporizadorAlerta) clearTimeout(temporizadorAlerta);

        const ahora = new Date();
        const [horas, minutos] = horaString.split(':');
        const horaAlerta = new Date();

        horaAlerta.setHours(parseInt(horas, 10));
        horaAlerta.setMinutes(parseInt(minutos, 10));
        horaAlerta.setSeconds(0);

        // Si la hora definida ya pasó hoy, se programa para el día siguiente
        if (horaAlerta <= ahora) {
            horaAlerta.setDate(horaAlerta.getDate() + 1);
        }

        const tiempoRestanteMs = horaAlerta - ahora;

        // Establecer el temporizador
        temporizadorAlerta = setTimeout(() => {
            alert('¡Es hora del Checklist de Descanso! Por favor verifica el apagado de luces y dispositivos.');
            // Re-programar para el siguiente día (ciclo diario de 24 horas)
            programarAlertaDiaria(horaString);
        }, tiempoRestanteMs);
    }

    document.addEventListener("DOMContentLoaded", () => {
  const searchForm = document.getElementById("ecoSearchForm");
  const searchInput = document.getElementById("ecoSearchInput");
  const clearBtn = document.getElementById("ecoClearBtn");
  const voiceBtn = document.getElementById("ecoVoiceBtn");
  const feedbackBox = document.getElementById("ecoFeedback");
  const feedbackText = document.getElementById("ecoFeedbackText");
  const cancelNavBtn = document.getElementById("ecoCancelNav");

  let navTimeout = null;

  // 1. Mapa predecible de intenciones -> destinos (Confianza)
  const destinosEcoengy = [
    {
      nombre: "Consejos de Ahorro (HU001)",
      destino: "#consejos",
      palabrasClave: ["consejo", "consejos", "tip", "tips", "ahorro", "hu001", "recomendacion"]
    },
    {
      nombre: "Calculadora de Estimación (HU002)",
      destino: "#estimacion",
      palabrasClave: ["estimacion", "estimar", "calcular", "calculadora", "consumo", "kwh", "hu002"]
    },
    {
      nombre: "Checklist del Hogar (HU003)",
      destino: "#checklist",
      palabrasClave: ["checklist", "lista", "revision", "tareas", "hogar", "hu003"]
    },
    {
      nombre: "Sobre Nosotros y Contacto",
      destino: "nosotros.html",
      palabrasClave: ["nosotros", "equipo", "contacto", "proyecto", "ods", "ods 7"]
    }
  ];

  // Función auxiliar para normalizar texto (quita tildes y mayúsculas)
  const normalizar = (texto) =>
    texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

  // Mostrar mensajes claros al usuario
  function mostrarFeedback(mensaje, esError = false, permitirCancelar = false) {
    feedbackText.textContent = mensaje;
    feedbackBox.classList.remove("hidden", "error");
    if (esError) feedbackBox.classList.add("error");
    cancelNavBtn.classList.toggle("hidden", !permitirCancelar);
  }

  function limpiarTodo() {
    clearTimeout(navTimeout);
    searchInput.value = "";
    clearBtn.classList.add("hidden");
    feedbackBox.classList.add("hidden");
  }

  // Procesar la búsqueda con transparencia antes de redirigir
  function ejecutarBusqueda(consultaOriginal) {
    clearTimeout(navTimeout);
    const consulta = normalizar(consultaOriginal);

    if (!consulta) {
      mostrarFeedback("Escribe o di una palabra como 'consejos', 'calculadora' o 'checklist'.", true);
      return;
    }

    const coincidencia = destinosEcoengy.find((item) =>
      item.palabrasClave.some((clave) => consulta.includes(clave))
    );

    if (!coincidencia) {
      // Confianza y Recuperación: no redirige al azar si no entiende
      mostrarFeedback(
        `No encontramos "${consultaOriginal}". Prueba con: Consejos, Calculadora o Checklist.`,
        true,
        false
      );
      return;
    }

    // Transparencia + Control: anuncia el destino y da 1.8s para cancelar
    mostrarFeedback(
      `Reconocido: "${consultaOriginal}" → Yendo a ${coincidencia.nombre}...`,
      false,
      true
    );

    navTimeout = setTimeout(() => {
      feedbackBox.classList.add("hidden");
      if (coincidencia.destino.startsWith("#")) {
        const seccion = document.querySelector(coincidencia.destino);
        if (seccion) {
          seccion.scrollIntoView({ behavior: "smooth" });
          seccion.focus({ preventScroll: true });
        }
      } else {
        window.location.href = coincidencia.destino;
      }
    }, 1800);
  }

  // Eventos de texto y botones
  searchInput.addEventListener("input", () => {
    clearBtn.classList.toggle("hidden", searchInput.value.length === 0);
  });

  clearBtn.addEventListener("click", limpiarTodo);
  cancelNavBtn.addEventListener("click", () => {
    clearTimeout(navTimeout);
    mostrarFeedback("Navegación cancelada. Puedes editar tu búsqueda.", false, false);
  });

  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    ejecutarBusqueda(searchInput.value);
  });

  // 2. Interfaz emergente: Web Speech API con manejo robusto de errores
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    // Recuperación ante falta de soporte del navegador
    voiceBtn.disabled = true;
    voiceBtn.title = "Tu navegador no soporta búsqueda por voz. Usa el texto.";
    voiceBtn.style.opacity = "0.4";
  } else {
    const recognition = new SpeechRecognition();
    recognition.lang = "es-ES"; // Adaptado al español
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    let escuchando = false;

    voiceBtn.addEventListener("click", () => {
      if (escuchando) {
        recognition.stop();
        return;
      }
      clearTimeout(navTimeout);
      recognition.start();
    });

    recognition.onstart = () => {
      escuchando = true;
      voiceBtn.classList.add("listening");
      mostrarFeedback("Escuchando... Di 'Consejos', 'Calculadora' o 'Checklist'.");
    };

    recognition.onresult = (event) => {
      const transcripcion = event.results[0][0].transcript;
      searchInput.value = transcripcion;
      clearBtn.classList.remove("hidden");
      ejecutarBusqueda(transcripcion);
    };

    recognition.onerror = (event) => {
      let mensajeAmable = "No pudimos escucharte. Usa el cuadro de texto o los enlaces.";
      if (event.error === "not-allowed") {
        mensajeAmable = "Permiso de micrófono denegado. Puedes escribir tu búsqueda aquí arriba.";
      } else if (event.error === "no-speech") {
        mensajeAmable = "No detectamos voz. Intenta de nuevo o escribe lo que buscas.";
      }
      mostrarFeedback(mensajeAmable, true, false);
    };

    recognition.onend = () => {
      escuchando = false;
      voiceBtn.classList.remove("listening");
    };
  }
});
    });
});

document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-chip");
  const cards = document.querySelectorAll(".eco-card");
  const statusBar = document.getElementById("filterStatus");
  const statusText = document.getElementById("filterStatusText");
  const resetBtn = document.getElementById("resetFilterBtn");

  // 1. Filtrado transparente con recuperación ante vista vacía
  function aplicarFiltro(categoria) {
    let visibles = 0;

    filterButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === categoria);
    });

    cards.forEach((card) => {
      const categoriasCard = card.dataset.category || "";
      const coincide = categoria === "todos" || categoriasCard.includes(categoria);
      card.classList.toggle("hidden", !coincide);
      if (coincide) visibles++;
    });

    // Transparencia y recuperación: informa cuántas tarjetas hay o permite restablecer
    if (visibles === 0) {
      statusText.textContent = "No hay tarjetas disponibles para este filtro.";
      statusBar.classList.remove("hidden");
    } else if (categoria !== "todos") {
      statusText.textContent = `Mostrando ${visibles} tarjeta(s) filtradas por "${categoria.toUpperCase()}".`;
      statusBar.classList.remove("hidden");
    } else {
      statusBar.classList.add("hidden");
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => aplicarFiltro(btn.dataset.filter));
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => aplicarFiltro("todos"));
  }

  // 2. Control del usuario: Abrir/cerrar detalles bajo demanda
  document.querySelectorAll(".btn-toggle-detail").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;
      const extraBox = document.getElementById(targetId);
      if (!extraBox) return;

      const estaOculto = extraBox.classList.toggle("hidden");
      btn.setAttribute("aria-expanded", String(!estaOculto));
      btn.textContent = estaOculto ? "+ Ver más detalle" : "− Ocultar detalle";
    });
  });

  // 3. Interfaz multimodal ligera: Lectura rápida en voz alta (Web Speech Synthesis)
  const speakButtons = document.querySelectorAll(".btn-speak");

  if (!("speechSynthesis" in window)) {
    // Recuperación limpia si el navegador no soporta síntesis de voz
    speakButtons.forEach((btn) => btn.classList.add("hidden"));
  } else {
    speakButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".eco-card");
        const yaEstabaHablando = btn.classList.contains("speaking");

        // Detener cualquier lectura previa
        window.speechSynthesis.cancel();
        speakButtons.forEach((b) => b.classList.remove("speaking"));

        // Si el usuario volvió a pulsar el mismo botón, se detiene (Control)
        if (yaEstabaHablando) return;

        const titulo = card.querySelector(".card-title").textContent;
        const puntos = Array.from(card.querySelectorAll(".card-bullets li"))
          .map((li) => li.textContent)
          .join(". ");

        const locucion = new SpeechSynthesisUtterance(`${titulo}. ${puntos}`);
        locucion.lang = "es-ES";
        locucion.rate = 1.0;

        locucion.onstart = () => btn.classList.add("speaking");
        locucion.onend = () => btn.classList.remove("speaking");
        locucion.onerror = () => {
          btn.classList.remove("speaking");
          statusText.textContent = "No se pudo reproducir el audio, pero puedes leer la tarjeta normalmente.";
          statusBar.classList.remove("hidden");
        };

        window.speechSynthesis.speak(locucion);
      });
    });
  }
});
