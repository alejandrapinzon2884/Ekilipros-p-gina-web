// 1. NAVEGACIÓN POR VENTANAS SEPARADAS
const enlacesNavegacion = document.querySelectorAll('.nav-link');
const vistas = document.querySelectorAll('.vista');
const bannerVideo = document.querySelector('.banner-video');

enlacesNavegacion.forEach(enlace => {
    enlace.addEventListener('click', (e) => {
        e.preventDefault();
        const vistaObjetivo = enlace.getAttribute('data-vista');

        vistas.forEach(vista => {
            vista.classList.remove('activa');
        });
        document.getElementById(vistaObjetivo).classList.add('activa');

        document.querySelectorAll('nav a').forEach(a => a.classList.remove('activo'));
        const enlaceMenu = document.querySelector(`nav a[data-vista="${vistaObjetivo}"]`);
        if (enlaceMenu) enlaceMenu.classList.add('activo');

        if (vistaObjetivo !== 'vista-inicio') {
            document.querySelectorAll('video').forEach(v => v.pause());
        } else if (bannerVideo) {
            bannerVideo.play().catch(() => {});
        }
    });
});

// 2. MODO OSCURO
const btnModo = document.getElementById('btn-modo');

btnModo.addEventListener('click', () => {
    document.body.classList.toggle('modo-oscuro');
    btnModo.textContent = document.body.classList.contains('modo-oscuro') 
        ? 'Modo Claro' 
        : 'Modo Oscuro';
});

// 3. LÓGICA DEL CARRITO DE COMPRAS
const PRODUCTO_KEFIR = {
    id: 'kefir-750',
    nombre: 'Kéfir Natural Ekilipros (750 ml)',
    precio: 35000
};

let carrito = JSON.parse(localStorage.getItem('carritoEkilipros')) || [];

const inputCantidad = document.getElementById('input-cantidad');
const btnRestar = document.getElementById('btn-restar');
const btnSumar = document.getElementById('btn-sumar');
const btnAgregarCarrito = document.getElementById('btn-agregar-carrito');

const panelCarrito = document.getElementById('panel-carrito');
const overlayCarrito = document.getElementById('overlay-carrito');
const btnAbrirCarrito = document.getElementById('btn-abrir-carrito');
const btnCerrarCarrito = document.getElementById('btn-cerrar-carrito');
const listaCarrito = document.getElementById('lista-carrito');
const contadorCarrito = document.getElementById('contador-carrito');
const totalCarrito = document.getElementById('total-carrito');
const btnVaciarCarrito = document.getElementById('btn-vaciar-carrito');
const btnFinalizarCompra = document.getElementById('btn-finalizar-compra');

btnRestar.addEventListener('click', () => {
    let valor = parseInt(inputCantidad.value);
    if (valor > 1) inputCantidad.value = valor - 1;
});

btnSumar.addEventListener('click', () => {
    let valor = parseInt(inputCantidad.value);
    inputCantidad.value = valor + 1;
});

function abrirCarrito() {
    panelCarrito.classList.add('abierto');
    overlayCarrito.classList.add('activo');
}

function cerrarCarrito() {
    panelCarrito.classList.remove('abierto');
    overlayCarrito.classList.remove('activo');
}

btnAbrirCarrito.addEventListener('click', abrirCarrito);
btnCerrarCarrito.addEventListener('click', cerrarCarrito);
overlayCarrito.addEventListener('click', cerrarCarrito);

function formatearCOP(valor) {
    return '$' + valor.toLocaleString('es-CO') + ' COP';
}

btnAgregarCarrito.addEventListener('click', () => {
    const cantidad = parseInt(inputCantidad.value);
    const existente = carrito.find(item => item.id === PRODUCTO_KEFIR.id);

    if (existente) {
        existente.cantidad += cantidad;
    } else {
        carrito.push({ ...PRODUCTO_KEFIR, cantidad });
    }

    inputCantidad.value = 1;
    actualizarCarrito();
    abrirCarrito();
});

function actualizarCarrito() {
    localStorage.setItem('carritoEkilipros', JSON.stringify(carrito));
    listaCarrito.innerHTML = '';

    let totalUnidades = 0;
    let totalDinero = 0;

    if (carrito.length === 0) {
        listaCarrito.innerHTML = '<p class="carrito-vacio">Tu carrito está vacío.</p>';
    } else {
        carrito.forEach((item, index) => {
            totalUnidades += item.cantidad;
            totalDinero += item.precio * item.cantidad;

            const div = document.createElement('div');
            div.className = 'item-carrito';
            div.innerHTML = `
                <div>
                    <strong>${item.nombre}</strong>
                    <p>${formatearCOP(item.precio)} c/u</p>
                </div>
                <div class="item-carrito-controles">
                    <button onclick="cambiarCantidad(${index}, -1)">-</button>
                    <span>${item.cantidad}</span>
                    <button onclick="cambiarCantidad(${index}, 1)">+</button>
                </div>
            `;
            listaCarrito.appendChild(div);
        });
    }

    contadorCarrito.textContent = totalUnidades;
    totalCarrito.textContent = formatearCOP(totalDinero);
}

window.cambiarCantidad = function(index, cambio) {
    carrito[index].cantidad += cambio;
    if (carrito[index].cantidad <= 0) {
        carrito.splice(index, 1);
    }
    actualizarCarrito();
};

btnVaciarCarrito.addEventListener('click', () => {
    carrito = [];
    actualizarCarrito();
});

btnFinalizarCompra.addEventListener('click', () => {
    if (carrito.length === 0) {
        alert('Agrega al menos un Kéfir Ekilipros antes de finalizar tu pedido.');
        return;
    }
    const item = carrito[0];
    const total = formatearCOP(item.precio * item.cantidad);
    alert(`¡Gracias por tu pedido en Ekilipros!\n\nResumen: ${item.cantidad}x ${item.nombre}\nTotal a pagar: ${total}`);
    carrito = [];
    actualizarCarrito();
    cerrarCarrito();
});

actualizarCarrito();

// 4. REPRODUCCIÓN DE REELS AL PASAR EL CURSOR (CON VOLUMEN ACTIVADO)
const tarjetasReels = document.querySelectorAll('.reel-card');

tarjetasReels.forEach(card => {
    const video = card.querySelector('.reel-video');
    if (!video) return;

    video.volume = 1.0;

    card.addEventListener('mouseenter', () => {
        document.querySelectorAll('.reel-video').forEach(otroVideo => {
            if (otroVideo !== video) otroVideo.pause();
        });

        video.muted = false;
        video.volume = 1.0;

        video.play().catch(() => {
            video.muted = true;
            video.play().catch(() => {});
        });
    });

    card.addEventListener('mouseleave', () => {
        video.pause();
    });
});

document.addEventListener('click', () => {
    document.querySelectorAll('.reel-video').forEach(video => {
        video.muted = false;
        video.volume = 1.0;
    });
}, { once: true });

// 5. PUNTOS PROBIÓTICOS FLOTANTES EN EL FONDO
const contenedorPuntos = document.getElementById('fondo-probioticos');

if (contenedorPuntos) {
    const cantidadPuntos = 36;

    for (let i = 0; i < cantidadPuntos; i++) {
        const punto = document.createElement('span');
        const esVerde = i % 2 === 0;
        const tamano = Math.floor(Math.random() * 6) + 4;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const dx = (Math.random() * 36 - 18).toFixed(1) + 'px';
        const dy = (Math.random() * 36 - 18).toFixed(1) + 'px';
        const duracion = (Math.random() * 7 + 7).toFixed(1) + 's';

        punto.classList.add('punto-probiotico', esVerde ? 'verde' : 'morado');
        punto.style.width = `${tamano}px`;
        punto.style.height = `${tamano}px`;
        punto.style.left = `${left}%`;
        punto.style.top = `${top}%`;
        punto.style.setProperty('--dx', dx);
        punto.style.setProperty('--dy', dy);
        punto.style.setProperty('--duracion', duracion);

        contenedorPuntos.appendChild(punto);
    }
}

// 6. FORMULARIO DE CONTACTO
const formContacto = document.getElementById('form-contacto');
if (formContacto) {
    formContacto.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('¡Gracias por escribirnos! Pronto nos pondremos en contacto contigo.');
        formContacto.reset();
    });
}