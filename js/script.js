const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

document.addEventListener('DOMContentLoaded', function () {
    const splash = document.getElementById('pantalla-bienvenida');
    if (splash) {
        if (sessionStorage.getItem('otis_splash_visto')) {
            splash.style.display = 'none';
        } else {
            sessionStorage.setItem('otis_splash_visto', '1');
            setTimeout(() => {
                splash.style.opacity = '0';
                setTimeout(() => { splash.style.display = 'none'; }, 700);
            }, 1400);
        }
    }

    const contenedorProductos = document.getElementById('cuadrilla-productos');
    if (contenedorProductos && typeof OTIS_DB !== 'undefined') {
        const checkboxesTalla = document.querySelectorAll('.filtro-talla');
        const selectCategoria = document.getElementById('filtro-categoria');
        const inputBuscar = document.getElementById('filtro-buscar');
        const esHome = contenedorProductos.getAttribute('data-vista') === 'home';

        function renderProductos() {
            let lista = OTIS_DB.getProductos();

            const rangosActivos = Array.from(checkboxesTalla)
                .filter(cb => cb.checked)
                .map(cb => cb.value);

            if (rangosActivos.length > 0) {
                lista = lista.filter(p => rangosActivos.includes(p.rangoTalla));
            }

            if (selectCategoria && selectCategoria.value !== 'todas') {
                lista = lista.filter(p => p.categoria === selectCategoria.value);
            }

            if (inputBuscar && inputBuscar.value.trim() !== '') {
                const q = inputBuscar.value.trim().toLowerCase();
                lista = lista.filter(p =>
                    p.nombre.toLowerCase().includes(q) ||
                    p.descripcion.toLowerCase().includes(q)
                );
            }

            if (esHome) {
                lista = lista.slice(0, 6);
            }

            if (lista.length === 0) {
                contenedorProductos.innerHTML = `
                    <div class="col-12">
                        <div class="alert alert-warning mb-0">No se encontraron prendas con los filtros seleccionados.</div>
                    </div>`;
                return;
            }

            contenedorProductos.innerHTML = lista.map(prod => {
                const stockTotal = prod.tallas.reduce((acc, t) => acc + t.stock, 0);
                return `
                <div class="col-12 col-sm-6 col-lg-4">
                    <article class="tarjeta-producto">
                        <div class="media-producto"><img ${OTIS_DB.imgAttrs(prod.imagen, '(min-width: 992px) 280px, (min-width: 576px) 45vw, 92vw')} alt="${prod.nombre}" loading="lazy" width="480" height="480"></div>
                        <span class="categoria-badge">${prod.categoria} · Tallas ${prod.rangoTalla}</span>
                        <span class="nombre-producto">${prod.nombre}</span>
                        <p class="desc-producto">${prod.descripcion}</p>
                        <span class="precio-producto">Desde Bs. ${prod.precioBase}</span>
                        <small class="text-muted">${stockTotal > 0 ? 'Stock disponible: ' + stockTotal + ' unid.' : 'Sin stock'}</small>
                        <div class="d-flex gap-2 w-100 mt-2">
                            <button type="button" class="btn btn-outline-secondary btn-sm w-50 btn-vista-rapida" data-id="${prod.id}">Vista rápida</button>
                            <a href="producto.html?id=${prod.id}" class="boton-ver-detalles-producto w-50">Ver detalles</a>
                        </div>
                    </article>
                </div>`;
            }).join('');

            document.querySelectorAll('.btn-vista-rapida').forEach(btn => {
                btn.addEventListener('click', function () {
                    const p = OTIS_DB.getProductoById(this.getAttribute('data-id'));
                    const modalBody = document.getElementById('modalDetalleProductoBody');
                    const modalTitle = document.getElementById('modalDetalleProductoTitulo');
                    if (modalBody && modalTitle && window.bootstrap) {
                        modalTitle.textContent = p.nombre;
                        modalBody.innerHTML = `
                            <div class="row g-3 align-items-center">
                                <div class="col-md-5 text-center">
                                    <div class="media-producto"><img ${OTIS_DB.imgAttrs(p.imagen, '(min-width: 768px) 320px, 90vw')} alt="${p.nombre}"></div>
                                </div>
                                <div class="col-md-7">
                                    <span class="categoria-badge mb-2 d-inline-block">${p.categoria}</span>
                                    <p class="text-muted small">${p.descripcion}</p>
                                    <p class="fw-bold fs-5 mb-2" style="color:#e91e63;">Desde Bs. ${p.precioBase}.00</p>
                                    <p class="small mb-3"><strong>Tallas disponibles:</strong> ${p.tallas.map(t => `Talla ${t.talla} (Bs.${t.precio} - ${t.stock} disp.)`).join(' | ')}</p>
                                    <a href="producto.html?id=${p.id}" class="btn otis-btn-rosa w-100">Elegir talla y comprar</a>
                                </div>
                            </div>`;
                        new bootstrap.Modal(document.getElementById('modalDetalleProducto')).show();
                    }
                });
            });
        }

        checkboxesTalla.forEach(cb => cb.addEventListener('change', renderProductos));
        if (selectCategoria) selectCategoria.addEventListener('change', renderProductos);
        if (inputBuscar) inputBuscar.addEventListener('input', renderProductos);
        renderProductos();
    }

    const detalleContainer = document.getElementById('detalle-producto-dinamico');
    if (detalleContainer && typeof OTIS_DB !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        const idProd = params.get('id') || 'prod-1';
        const producto = OTIS_DB.getProductoById(idProd);

        document.title = producto.nombre + ' | OTIS Store';
        document.getElementById('breadcrumb-nombre').textContent = producto.nombre;
        document.getElementById('titulo-producto').textContent = producto.nombre;
        document.getElementById('descripcion-producto').textContent = producto.descripcion;

        const imgPrincipal = document.getElementById('imagen-principal');
        const thumbsBox = document.getElementById('thumbnails-box');
        function mostrarImagen(slug) {
            imgPrincipal.src = `img/${slug}-960.webp`;
            imgPrincipal.srcset = `img/${slug}-480.webp 480w, img/${slug}-960.webp 960w`;
            imgPrincipal.sizes = '(min-width: 992px) 520px, 92vw';
            imgPrincipal.dataset.slug = slug;
        }
        mostrarImagen(producto.galeria[0]);
        imgPrincipal.alt = producto.nombre;

        thumbsBox.innerHTML = producto.galeria.map((src, i) => `
            <img src="img/${src}-480.webp" data-slug="${src}" alt="Vista ${i + 1}" class="thumb ${i === 0 ? 'active' : ''}" width="65" height="65">
        `).join('');

        thumbsBox.querySelectorAll('.thumb').forEach(thumb => {
            thumb.addEventListener('click', function () {
                mostrarImagen(this.dataset.slug);
                thumbsBox.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
                this.classList.add('active');
            });
        });

        const zoomBtn = document.getElementById('zoom-toggle');
        const imgBox = document.getElementById('imagen-principal-box');
        let zoomActivo = false;
        if (zoomBtn && imgBox) {
            zoomBtn.addEventListener('click', function () {
                zoomActivo = !zoomActivo;
                zoomBtn.classList.toggle('active', zoomActivo);
                imgBox.classList.toggle('zoom-enabled', zoomActivo);
                zoomBtn.innerHTML = zoomActivo ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-zoom-in"></i>';
                if (!zoomActivo) imgPrincipal.style.transform = 'scale(1)';
            });
            imgBox.addEventListener('mousemove', function (e) {
                if (!zoomActivo) return;
                const rect = imgBox.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                imgPrincipal.style.transformOrigin = `${x}% ${y}%`;
                imgPrincipal.style.transform = 'scale(2.2)';
            });
            imgBox.addEventListener('mouseleave', function () {
                imgPrincipal.style.transform = 'scale(1)';
            });
        }

        const sizesBox = document.getElementById('sizes-box');
        const sizeName = document.getElementById('size-name');
        const mainPrice = document.getElementById('main-price');
        const stockStatus = document.getElementById('stock-status');
        const qtyInput = document.getElementById('quantity');

        let tallaSeleccionada = producto.tallas.find(t => t.stock > 0) || producto.tallas[0];

        sizesBox.innerHTML = producto.tallas.map(t => `
            <button type="button" class="size-btn ${t.talla === tallaSeleccionada.talla ? 'active' : ''}" data-talla="${t.talla}">
                ${t.talla}
            </button>
        `).join('');

        function actualizarUIProducto() {
            sizeName.textContent = tallaSeleccionada.talla;
            const cant = parseInt(qtyInput.value, 10) || 0;
            const total = tallaSeleccionada.precio * cant;
            mainPrice.textContent = 'Bs. ' + total.toFixed(2);
            if (tallaSeleccionada.stock > 0) {
                stockStatus.textContent = `En Stock (${tallaSeleccionada.stock} disponibles)`;
                stockStatus.style.color = '#2ecc71';
            } else {
                stockStatus.textContent = 'Agotado';
                stockStatus.style.color = '#e74c3c';
            }
        }

        sizesBox.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                sizesBox.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                const tVal = this.getAttribute('data-talla');
                tallaSeleccionada = producto.tallas.find(t => String(t.talla) === String(tVal));
                qtyInput.value = tallaSeleccionada.stock > 0 ? 1 : 0;
                actualizarUIProducto();
            });
        });

        document.getElementById('btn-menos').addEventListener('click', function () {
            const actual = parseInt(qtyInput.value, 10);
            if (actual > 1) {
                qtyInput.value = actual - 1;
                actualizarUIProducto();
            }
        });

        document.getElementById('btn-mas').addEventListener('click', function () {
            const actual = parseInt(qtyInput.value, 10);
            if (actual < tallaSeleccionada.stock) {
                qtyInput.value = actual + 1;
                actualizarUIProducto();
            }
        });

        document.getElementById('btn-comprar').addEventListener('click', function () {
            const cant = parseInt(qtyInput.value, 10);
            if (cant < 1 || tallaSeleccionada.stock < 1) {
                alert('No hay stock disponible para esta talla.');
                return;
            }
            const query = new URLSearchParams({
                id: producto.id,
                producto: producto.nombre,
                talla: tallaSeleccionada.talla,
                cantidad: cant,
                precio: mainPrice.textContent
            });
            window.location.href = 'pago.html?' + query.toString();
        });

        qtyInput.value = tallaSeleccionada.stock > 0 ? 1 : 0;
        actualizarUIProducto();
    }

    const checkoutForm = document.getElementById('formCheckoutOtis');
    if (checkoutForm && typeof OTIS_DB !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        const prodId = params.get('id') || 'prod-1';
        const prodNombre = params.get('producto') || 'Smoking Negro Elegante';
        const prodTalla = params.get('talla') || '3';
        const prodCant = params.get('cantidad') || '1';
        const prodPrecio = params.get('precio') || 'Bs. 85.00';

        document.getElementById('r-producto').textContent = prodNombre;
        document.getElementById('r-talla').textContent = prodTalla;
        document.getElementById('r-cantidad').textContent = prodCant;
        document.getElementById('r-precio').textContent = prodPrecio;

        function autocompletarConSesion() {
            const sesion = OTIS_DB.getSesionActiva();
            const avisoSesion = document.getElementById('aviso-sesion-checkout');
            if (sesion) {
                document.getElementById('nombre').value = sesion.nombre || '';
                document.getElementById('telefono').value = sesion.telefono || '';
                document.getElementById('direccion').value = sesion.direccion || '';
                document.getElementById('ciudad').value = sesion.ciudad || 'La Paz';
                document.getElementById('correo').value = sesion.correo || '';
                if (avisoSesion) {
                    avisoSesion.innerHTML = `<div class="alert alert-success py-2 small">Conectado como <strong>${sesion.nombre}</strong>. Tu compra quedará vinculada a tu cuenta.</div>`;
                }
            } else if (avisoSesion) {
                avisoSesion.innerHTML = `<div class="alert alert-info py-2 small">¿Tienes cuenta? <a href="#" onclick="abrirModalAuthOtis('login'); return false;" class="fw-bold">Inicia sesión aquí</a> para guardar el pedido en tu historial.</div>`;
            }
        }

        autocompletarConSesion();
        window.addEventListener('otis:sesion-cambiada', autocompletarConSesion);

        const opcionesPago = document.querySelectorAll('.metodo-item');
        const qrBox = document.getElementById('qr-preview-box');

        opcionesPago.forEach(opcion => {
            opcion.addEventListener('click', function () {
                opcionesPago.forEach(o => o.classList.remove('activo'));
                this.classList.add('activo');
                const radio = this.querySelector('input[type="radio"]');
                if (radio) {
                    radio.checked = true;
                    if (qrBox) {
                        qrBox.style.display = radio.value === 'qr' ? 'block' : 'none';
                    }
                }
            });
        });

        checkoutForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const nombre = document.getElementById('nombre').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            const direccion = document.getElementById('direccion').value.trim();
            const ciudad = document.getElementById('ciudad').value.trim() || 'La Paz';
            const correo = document.getElementById('correo').value.trim();
            const nota = document.getElementById('nota').value.trim();
            const metodoRadio = document.querySelector('input[name="pago"]:checked');
            const metodoPago = metodoRadio ? metodoRadio.value : 'qr';

            if (!nombre || !telefono || !direccion) {
                document.getElementById('checkoutAlerta').innerHTML =
                    '<div class="alert alert-danger">Por favor completa nombre, teléfono y dirección de entrega.</div>';
                return;
            }

            const ordenGuardada = OTIS_DB.registrarCompra({
                productoId: prodId,
                producto: prodNombre,
                talla: prodTalla,
                cantidad: prodCant,
                precio: prodPrecio,
                metodoPago,
                nombre,
                telefono,
                direccion,
                ciudad,
                correo,
                nota
            });

            document.getElementById('checkout-panel-form').style.display = 'none';
            const exitoBox = document.getElementById('mensaje-exito');
            exitoBox.style.display = 'block';
            document.getElementById('orden-codigo').textContent = ordenGuardada.idOrden;
            document.getElementById('orden-fecha').textContent = ordenGuardada.fecha;
            document.getElementById('orden-metodo').textContent = ordenGuardada.metodoPago === 'qr' ? 'Pago con QR' : 'Efectivo contra entrega';
        });
    }

    const formContacto = document.getElementById('formContactoOtis');
    if (formContacto) {
        formContacto.addEventListener('submit', function (e) {
            e.preventDefault();
            const nombre = document.getElementById('contactoNombre').value.trim();
            const correo = document.getElementById('contactoCorreo').value.trim();
            const asunto = document.getElementById('contactoAsunto').value.trim();
            const mensaje = document.getElementById('contactoMensaje').value.trim();
            const alerta = document.getElementById('alertaContacto');

            const okNombre = nombre.length >= 3;
            const okCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo);
            const okMensaje = mensaje.length >= 10;
            document.getElementById('contactoNombre').classList.toggle('is-invalid', !okNombre);
            document.getElementById('contactoCorreo').classList.toggle('is-invalid', !okCorreo);
            document.getElementById('contactoMensaje').classList.toggle('is-invalid', !okMensaje);
            if (!(okNombre && okCorreo && okMensaje)) {
                alerta.innerHTML = `<div class="alert alert-danger">Verifica tus datos: ingresa un nombre válido, correo electrónico y un mensaje de al menos 10 caracteres.</div>`;
                return;
            }

            alerta.innerHTML = `<div class="alert alert-success">¡Gracias, <strong>${esc(nombre)}</strong>! Tu consulta sobre <em>"${asunto}"</em> fue enviada correctamente. Te responderemos a <strong>${esc(correo)}</strong>.</div>`;
            formContacto.reset();
        });
    }
});
