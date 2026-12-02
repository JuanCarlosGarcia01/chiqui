// Contacto y WhatsApp
const whatsapp = mensaje =>
    'https://wa.me/5493482333092?text=' + encodeURIComponent(mensaje);

document.querySelector('#btnContacto').onclick = () => {
    document.querySelector('#contacto').scrollIntoView({ behavior: 'smooth' });
};

document.querySelector('#formContacto').onsubmit = e => {
    e.preventDefault();

    const nombre = document.querySelector('#nombre').value;
    const email = document.querySelector('#email').value;
    const mensaje = document.querySelector('#mensaje').value;

    window.open(
        whatsapp('Hola, soy ' + nombre + ' (correo: ' + email + '). ' + mensaje),
        '_blank',
        'noopener,noreferrer'
    );
};

// Configuración del catálogo
const buscar = document.querySelector('#buscar');
const categoria = document.querySelector('#categoria');
const lista = document.querySelector('#productos');
const limite = 18;
let pagina = 0;

const normalizar = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

for (const c of new Set(productos.map(p => p.category))) {
    categoria.add(new Option(c, c));
}

// Funciones auxiliares para crear elementos
function elemento(tag, txt, clase) {
    const e = document.createElement(tag);
    e.textContent = txt;
    if (clase) e.className = clase;
    return e;
}

function enlace(txt, url, clase) {
    const e = elemento('a', txt, clase);
    e.href = url;
    e.target = '_blank';
    e.rel = 'noopener noreferrer';
    return e;
}

// Filtrado y renderizado de productos
function render() {
    const q = normalizar(buscar.value.trim());
    const filtrados = productos.filter(p =>
        (!categoria.value || p.category === categoria.value) &&
        normalizar([p.code, p.description, p.detail, p.category].join(' ')).includes(q)
    );

    const total = Math.max(1, Math.ceil(filtrados.length / limite));
    pagina = Math.min(pagina, total - 1);
    lista.replaceChildren();
    document.querySelector('#cantidad').textContent = filtrados.length + ' productos encontrados';

    for (const p of filtrados.slice(pagina * limite, (pagina + 1) * limite)) {
        const card = elemento('article', '', 'producto');
        card.append(
            elemento('small', p.category),
            elemento('h3', p.code),
            elemento('p', p.description)
        );

        if (p.detail) {
            card.append(elemento('p', p.detail, 'detalle'));
        }

        const acciones = elemento('div', '', 'acciones');

        if (p.links.length) {
            p.links.forEach((url, i) => {
                acciones.append(enlace(
                    p.links.length > 1 ? 'Ver ficha técnica ' + (i + 1) : 'Ver ficha técnica / catálogo',
                    url,
                    'boton ficha'
                ));
            });
        } else {
            acciones.append(elemento('span', 'Ficha técnica: solicitar al asesor', 'sin-ficha'));
        }

        acciones.append(enlace(
            'Consultar con un asesor',
            whatsapp('Hola, quisiera consultar disponibilidad, precio y ficha técnica de ' + p.code + ' — ' + p.description),
            'boton asesor'
        ));

        card.append(acciones);
        lista.append(card);
    }

    if (!filtrados.length) {
        lista.append(elemento('p', 'No se encontraron productos. Probá otra búsqueda.'));
    }

    document.querySelector('#pagina').textContent = `Página ${pagina + 1} de ${total}`;
    document.querySelector('#anterior').disabled = pagina === 0;
    document.querySelector('#siguiente').disabled = pagina >= total - 1;
}

// Eventos de búsqueda y paginación
buscar.oninput = categoria.onchange = () => {
    pagina = 0;
    render();
};

document.querySelector('#anterior').onclick = () => {
    pagina--;
    render();
    lista.scrollIntoView({ block: 'start' });
};

document.querySelector('#siguiente').onclick = () => {
    pagina++;
    render();
    lista.scrollIntoView({ block: 'start' });
};

render();
