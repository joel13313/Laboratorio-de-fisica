function calcularAceleracion(fuerza, masa) {
    const fuerzaNumerica = Number(fuerza);
    const masaNumerica = Number(masa);

    if (!Number.isFinite(fuerzaNumerica) || !Number.isFinite(masaNumerica)) {
        throw new Error("Ingresa valores numéricos válidos.");
    }

    if (masaNumerica <= 0) {
        throw new Error("La masa debe ser mayor que cero.");
    }

    return fuerzaNumerica / masaNumerica;
}

function formatearAceleracion(valor) {
    const texto = Number(valor).toFixed(3);
    return texto.replace(/\.0+$/, '').replace(/(\.[0-9]*?)0+$/, '$1');
}

const registros = [];

function agregarRegistroExperimento(fuerza, masa, aceleracion) {
    registros.push({ fuerza, masa, aceleracion });

    const fila = `
<tr>
<td>${fuerza} N</td>
<td>${masa} kg</td>
<td>${formatearAceleracion(aceleracion)} m/s²</td>
</tr>
`;

    document.getElementById("tabla").innerHTML += fila;
    actualizarAnalisis();
}

function renderizarGraficoAceleracion(registrosGraficos) {
    const svg = document.getElementById("graficoAceleracion");
    if (!svg) return;

    const ancho = 340;
    const alto = 220;
    const padding = 28;
    const maxValor = Math.max(1, ...registrosGraficos.map((registro) => registro.aceleracion));
    const puntos = registrosGraficos.map((registro, index) => {
        const x = padding + (index / Math.max(1, registrosGraficos.length - 1)) * (ancho - padding * 2);
        const y = alto - padding - ((registro.aceleracion / maxValor) * (alto - padding * 2));
        return { x, y };
    });

    const linePath = puntos.map((punto, index) => `${index === 0 ? "M" : "L"} ${punto.x.toFixed(1)} ${punto.y.toFixed(1)}`).join(" ");
    const areaPath = puntos.length > 0
        ? `${linePath} L ${puntos[puntos.length - 1].x.toFixed(1)} ${alto - padding} L ${puntos[0].x.toFixed(1)} ${alto - padding} Z`
        : "";

    const marcadores = puntos.map((punto, index) => `
        <circle cx="${punto.x.toFixed(1)}" cy="${punto.y.toFixed(1)}" r="4.5" fill="#1b4d89"></circle>
        <text x="${punto.x.toFixed(1)}" y="${alto - 10}" text-anchor="middle" font-size="10" fill="#334">${index + 1}</text>
    `).join("");

    svg.innerHTML = `
        <rect x="0" y="0" width="${ancho}" height="${alto}" rx="12" fill="#f8fbfd"></rect>
        <line x1="${padding}" y1="${alto - padding}" x2="${ancho - padding}" y2="${alto - padding}" stroke="#6c7a89" stroke-width="1.2"></line>
        <line x1="${padding}" y1="${padding}" x2="${padding}" y2="${alto - padding}" stroke="#6c7a89" stroke-width="1.2"></line>
        <path d="${areaPath}" fill="rgba(27, 77, 137, 0.16)" stroke="none"></path>
        <path d="${linePath}" fill="none" stroke="#1b4d89" stroke-width="3"></path>
        ${marcadores}
    `;
}

function renderizarGraficoRelacion(registrosGraficos) {
    const svg = document.getElementById("graficoRelacion");
    if (!svg) return;

    const ancho = 340;
    const alto = 220;
    const padding = 28;
    const maxValor = Math.max(1, ...registrosGraficos.map((registro) => registro.aceleracion));
    const anchoBarra = (ancho - padding * 2) / Math.max(1, registrosGraficos.length) - 12;

    const barras = registrosGraficos.map((registro, index) => {
        const x = padding + index * ((ancho - padding * 2) / Math.max(1, registrosGraficos.length)) + 6;
        const alturaBarra = (registro.aceleracion / maxValor) * (alto - padding * 2);
        const y = alto - padding - alturaBarra;
        return `
            <rect x="${x}" y="${y}" width="${anchoBarra}" height="${alturaBarra}" rx="6" fill="#e67e22"></rect>
            <text x="${x + anchoBarra / 2}" y="${alto - 10}" text-anchor="middle" font-size="10" fill="#334">${index + 1}</text>
        `;
    }).join("");

    svg.innerHTML = `
        <rect x="0" y="0" width="${ancho}" height="${alto}" rx="12" fill="#f8fbfd"></rect>
        <line x1="${padding}" y1="${alto - padding}" x2="${ancho - padding}" y2="${alto - padding}" stroke="#6c7a89" stroke-width="1.2"></line>
        <line x1="${padding}" y1="${padding}" x2="${padding}" y2="${alto - padding}" stroke="#6c7a89" stroke-width="1.2"></line>
        ${barras}
    `;
}

function actualizarAnalisis() {
    const resumenAnalisis = document.getElementById("resumenAnalisis");
    if (!resumenAnalisis) return;

    if (registros.length === 0) {
        resumenAnalisis.innerHTML = "<p>Aún no hay datos para analizar.</p>";
        document.getElementById("graficoAceleracion").innerHTML = "";
        document.getElementById("graficoRelacion").innerHTML = "";
        return;
    }

    const promedioAceleracion = registros.reduce((total, registro) => total + registro.aceleracion, 0) / registros.length;
    const mayorAceleracion = registros.reduce((maximo, registro) => registro.aceleracion > maximo ? registro.aceleracion : maximo, registros[0].aceleracion);
    const primeraAceleracion = registros[0].aceleracion;
    const ultimaAceleracion = registros[registros.length - 1].aceleracion;
    const tendencia = ultimaAceleracion > primeraAceleracion ? "creciente" : ultimaAceleracion < primeraAceleracion ? "decreciente" : "estable";
    const promedioFuerzaMasa = registros.reduce((total, registro) => total + (registro.fuerza / registro.masa), 0) / registros.length;

    resumenAnalisis.innerHTML = `
        <p><strong>Experimentos registrados:</strong> ${registros.length}</p>
        <p><strong>Aceleración promedio:</strong> ${formatearAceleracion(promedioAceleracion)} m/s²</p>
        <p><strong>Mayor aceleración:</strong> ${formatearAceleracion(mayorAceleracion)} m/s²</p>
        <p><strong>Tendencia:</strong> ${tendencia}</p>
        <p><strong>Promedio de F/m:</strong> ${formatearAceleracion(promedioFuerzaMasa)}</p>
    `;

    renderizarGraficoAceleracion(registros);
    renderizarGraficoRelacion(registros);
}

function iniciarExperimento(){


let fuerza =
Number(document.getElementById("fuerza").value);


let masa =
Number(document.getElementById("masa").value);



if(masa <=0){

alert("La masa debe ser mayor que cero");
return;

}


// Segunda ley de Newton

let aceleracion;

try {
    aceleracion = calcularAceleracion(fuerza, masa);
} catch (error) {
    alert(error.message);
    return;
}


let resultadoFuerza = document.getElementById("resultadoFuerza");
let resultadoMasa = document.getElementById("resultadoMasa");
let resultadoAceleracion = document.getElementById("resultadoAceleracion");
let resultadoFormula = document.getElementById("formulaAceleracion");
let mensaje = document.getElementById("mensajeExperimento");
let resumen = document.getElementById("resumenProceso");

resultadoFuerza.innerHTML = fuerza;
resultadoMasa.innerHTML = masa;
resultadoAceleracion.innerHTML = formatearAceleracion(aceleracion);
resultadoFormula.innerHTML = `a = ${fuerza} / ${masa} = ${formatearAceleracion(aceleracion)} m/s²`;



let carrito = document.getElementById("carrito");
let pista = document.querySelector(".pista");
let moneda = document.getElementById("moneda");
let marcadorRegla = document.getElementById("marcadorRegla");
let valorMetro = document.getElementById("valorMetro");
let meta = document.getElementById("metaCarrera");


// Movimiento del carro hasta la meta

let posicionInicial = 10;
let posicionFinal = Math.max(posicionInicial + 100, pista.clientWidth - 120);
let distanciaMetros = Math.max(0.1, posicionFinal / 100);

carrito.style.left = posicionInicial + "px";
carrito.style.transform = "scale(1)";
meta.style.opacity = "1";
meta.style.right = "20px";
moneda.style.left = (posicionInicial + 10) + "px";
moneda.style.top = "8px";
moneda.innerHTML = `🪙 <span id="valorMasa">${masa} kg</span>`;

marcadorRegla.style.height = "8%";
valorMetro.textContent = "0.0 m";

let inicioAnimacion = performance.now();
let duracionAnimacion = 1800;

function animarCarro(now){
    let progreso = Math.min(1, (now - inicioAnimacion) / duracionAnimacion);
    let easing = 1 - Math.pow(1 - progreso, 3);
    let posicionActual = posicionInicial + (posicionFinal - posicionInicial) * easing;

    carrito.style.left = posicionActual + "px";
    moneda.style.left = (posicionActual + 10) + "px";

    let distanciaRecorrida = Math.max(0.1, posicionActual / 100);
    let alturaActual = Math.min(100, Math.max(8, distanciaRecorrida * 10));
    marcadorRegla.style.height = alturaActual + "%";
    valorMetro.textContent = `${distanciaRecorrida.toFixed(1)} m`;

    if(progreso < 1){
        requestAnimationFrame(animarCarro);
    } else {
        carrito.style.left = posicionFinal + "px";
        moneda.style.left = (posicionFinal + 10) + "px";
        marcadorRegla.style.height = "100%";
        valorMetro.textContent = `${distanciaMetros.toFixed(1)} m`;

        let explicacion = aceleracion > 4
            ? "La fuerza aplicada fue suficiente para acelerar rápidamente el carro hasta la meta."
            : aceleracion > 2
                ? "El carro avanzó con una aceleración moderada y llegó a la meta con un recorrido equilibrado."
                : "La masa del objeto fue alta, por lo que el carro necesitó más esfuerzo para completar el recorrido.";

        mensaje.innerHTML = `El carro llegó a la meta con aceleración ${formatearAceleracion(aceleracion)} m/s² y recorrió ${distanciaMetros.toFixed(1)} m.`;
        resumen.innerHTML = `<strong>Proceso completado</strong><br>Fuerza: ${fuerza} N<br>Masa: ${masa} kg<br>Aceleración: ${formatearAceleracion(aceleracion)} m/s²<br>Distancia: ${distanciaMetros.toFixed(1)} m<br><br>${explicacion}`;
        carrito.style.transform = "scale(1.08)";
        setTimeout(() => {
            carrito.style.transform = "scale(1)";
        }, 250);
    }
}

requestAnimationFrame(animarCarro);



// Guardar datos
agregarRegistroExperimento(fuerza, masa, aceleracion);

}

function limpiarRegistro(){
    document.getElementById("tabla").innerHTML = "";
    registros.length = 0;
    actualizarAnalisis();
    document.getElementById("mensajeExperimento").innerHTML = "Registro borrado. Puedes iniciar un nuevo experimento.";
    reiniciarCarrera();
}

function reiniciarCarrera(){
    document.getElementById("carrito").style.left = "10px";
    document.getElementById("carrito").style.transform = "scale(1)";
    document.getElementById("moneda").style.left = "20px";
    document.getElementById("marcadorRegla").style.height = "0%";
    document.getElementById("valorMetro").textContent = "0.0 m";
    document.getElementById("resumenProceso").innerHTML = "Aquí aparecerá el resumen del recorrido.";
    document.getElementById("mensajeExperimento").innerHTML = "El carro ha sido reiniciado. Puedes iniciar un nuevo experimento.";
}

actualizarAnalisis();