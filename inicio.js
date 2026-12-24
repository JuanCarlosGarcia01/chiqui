// Carrusel automático de imágenes de fondo
(function iniciarCarrusel() {
    const fondos = document.querySelectorAll('.inicio-fondo');
    const movimientoReducido = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    let indice = 0;
    let temporizador = null;

    if (fondos.length < 2) {
        return;
    }

    function siguiente() {
        fondos[indice].classList.remove('activo');

        indice = (indice + 1) % fondos.length;

        fondos[indice].classList.add('activo');
    }

    function actualizarTemporizador() {
        clearInterval(temporizador);

        if (!movimientoReducido.matches && !document.hidden) {
            temporizador = setInterval(siguiente, 6000);
        }
    }

    movimientoReducido.addEventListener('change', actualizarTemporizador);
    document.addEventListener('visibilitychange', actualizarTemporizador);

    actualizarTemporizador();
})();