// Carrusel decorativo: cambia de fotografía cada seis segundos.
(function iniciarCarrusel() {
    const fondos = Array.from(document.querySelectorAll('#inicio .inicio-fondo'));
    const control = document.getElementById('pausarFondos');

    if (fondos.length < 2 || !control) {
        return;
    }

    const movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)');
    let indice = 0;
    let temporizador = null;
    let pausado = false;

    function mostrar(indiceNuevo) {
        fondos.forEach((fondo, posicion) => {
            fondo.classList.toggle('activo', posicion === indiceNuevo);
        });

        indice = indiceNuevo;
    }

    function siguiente() {
        // Evita mostrar imágenes que todavía no cargaron o que fallaron.
        for (let paso = 1; paso < fondos.length; paso++) {
            const candidato = (indice + paso) % fondos.length;
            const imagen = fondos[candidato];

            if (imagen.complete && imagen.naturalWidth > 0) {
                mostrar(candidato);
                return;
            }
        }
    }

    function actualizarTemporizador() {
        window.clearInterval(temporizador);
        temporizador = null;

        control.hidden = movimientoReducido.matches;
        control.textContent = pausado ? 'Reanudar imágenes' : 'Pausar imágenes';

        if (movimientoReducido.matches || pausado || document.hidden) {
            return;
        }

        temporizador = window.setInterval(siguiente, 6000);
    }

    control.addEventListener('click', () => {
        pausado = !pausado;
        actualizarTemporizador();
    });

    movimientoReducido.addEventListener('change', actualizarTemporizador);
    document.addEventListener('visibilitychange', actualizarTemporizador);

    actualizarTemporizador();
})();

