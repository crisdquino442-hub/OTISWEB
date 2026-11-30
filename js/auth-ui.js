document.addEventListener('DOMContentLoaded', function () {
    const nav = document.querySelector('header .navbar-nav');
    if (!nav) return;

    const btnNavSesion = document.createElement('a');
    btnNavSesion.href = '#';
    btnNavSesion.id = 'nav-sesion-btn';
    btnNavSesion.className = 'nav-link-sesion';
    const itemSesion = document.createElement('li');
    itemSesion.className = 'nav-item ms-lg-2 mt-2 mt-lg-0';
    itemSesion.appendChild(btnNavSesion);
    nav.appendChild(itemSesion);

    const modalHTML = `
    <div class="modal fade" id="modalAuthOtis" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content otis-modal-card">
          <div class="modal-header otis-modal-header">
            <h5 class="modal-title" id="modalAuthTitulo">Cuenta OTIS Store</h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Cerrar"></button>
          </div>
          <div class="modal-body" id="modalAuthCuerpo"></div>
        </div>
      </div>
    </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modalEl = document.getElementById('modalAuthOtis');
    const modalInstance = window.bootstrap ? new bootstrap.Modal(modalEl) : null;

    function actualizarBotonNav() {
        const sesion = OTIS_DB.getSesionActiva();
        if (sesion) {
            const primerNombre = sesion.nombre.split(' ')[0];
            btnNavSesion.textContent = '👤 ' + primerNombre;
        } else {
            btnNavSesion.textContent = 'Iniciar sesión';
        }
    }

    function renderContenidoModal(modo = 'login') {
        const cuerpo = document.getElementById('modalAuthCuerpo');
        const sesion = OTIS_DB.getSesionActiva();

        if (sesion) {
            const compras = OTIS_DB.getComprasUsuario();
            const listaComprasHTML = compras.length === 0
                ? '<p class="text-muted small mb-0">Aún no tienes compras registradas en esta cuenta.</p>'
                : compras.map(c => `
                    <div class="otis-orden-item">
                        <div><strong>${c.idOrden}</strong> · ${c.producto} (Talla ${c.talla} x${c.cantidad})</div>
                        <div class="small text-muted">${c.fecha} · Pago: ${c.metodoPago === 'qr' ? 'QR' : 'Efectivo contra entrega'} · <strong>${c.total}</strong></div>
                    </div>`).join('');

            cuerpo.innerHTML = `
                <div class="mb-3">
                    <p class="mb-1"><strong>Conectado como:</strong> ${sesion.nombre}</p>
                    <p class="mb-1 small text-muted">${sesion.correo} · ${sesion.ciudad || 'La Paz'}</p>
                </div>
                <h6 class="fw-bold mb-2">Mis compras registradas (${compras.length})</h6>
                <div class="otis-lista-ordenes mb-3">${listaComprasHTML}</div>
                <div class="d-flex gap-2">
                    <a href="catalogo.html" class="btn otis-btn-azul w-50">Ir a Tienda</a>
                    <button type="button" id="btnCerrarSesionOtis" class="btn otis-btn-rosa w-50">Cerrar sesión</button>
                </div>
            `;

            document.getElementById('btnCerrarSesionOtis').addEventListener('click', function () {
                OTIS_DB.cerrarSesion();
                actualizarBotonNav();
                if (modalInstance) modalInstance.hide();
                window.dispatchEvent(new Event('otis:sesion-cambiada'));
            });
            return;
        }

        if (modo === 'login') {
            cuerpo.innerHTML = `
                <div id="authAlerta"></div>
                <form id="formLoginOtis">
                    <div class="mb-3">
                        <label class="form-label fw-bold">Correo electrónico</label>
                        <input type="email" class="form-control" id="loginCorreo" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label fw-bold">Contraseña</label>
                        <input type="password" class="form-control" id="loginPass" required>
                    </div>
                    <button type="submit" class="btn otis-btn-rosa w-100 mb-2">Ingresar</button>
                    <button type="button" id="irRegistroBtn" class="btn btn-outline-secondary w-100 btn-sm">¿No tienes cuenta? Regístrate</button>
                </form>
            `;

            document.getElementById('irRegistroBtn').addEventListener('click', () => renderContenidoModal('registro'));
            document.getElementById('formLoginOtis').addEventListener('submit', function (e) {
                e.preventDefault();
                const res = OTIS_DB.iniciarSesion(
                    document.getElementById('loginCorreo').value,
                    document.getElementById('loginPass').value
                );
                if (!res.ok) {
                    document.getElementById('authAlerta').innerHTML = `<div class="alert alert-danger py-2">${res.mensaje}</div>`;
                    return;
                }
                actualizarBotonNav();
                if (modalInstance) modalInstance.hide();
                window.dispatchEvent(new Event('otis:sesion-cambiada'));
            });
        } else {
            cuerpo.innerHTML = `
                <div id="authAlerta"></div>
                <form id="formRegistroOtis">
                    <div class="mb-2">
                        <label class="form-label fw-bold">Nombre completo</label>
                        <input type="text" class="form-control" id="regNombre" placeholder="Ej: Sara Pérez" required>
                    </div>
                    <div class="mb-2">
                        <label class="form-label fw-bold">Correo electrónico</label>
                        <input type="email" class="form-control" id="regCorreo" placeholder="sara@ejemplo.com" required>
                    </div>
                    <div class="row g-2 mb-2">
                        <div class="col-6">
                            <label class="form-label fw-bold">Contraseña</label>
                            <input type="password" class="form-control" id="regPass" minlength="4" required>
                        </div>
                        <div class="col-6">
                            <label class="form-label fw-bold">Teléfono</label>
                            <input type="text" class="form-control" id="regTelefono" placeholder="70012345">
                        </div>
                    </div>
                    <div class="mb-3">
                        <label class="form-label fw-bold">Dirección (La Paz / ciudad)</label>
                        <input type="text" class="form-control" id="regDireccion" placeholder="Zona, calle, número">
                    </div>
                    <button type="submit" class="btn otis-btn-azul w-100 mb-2">Crear cuenta e iniciar sesión</button>
                    <button type="button" id="irLoginBtn" class="btn btn-outline-secondary w-100 btn-sm">Ya tengo cuenta</button>
                </form>
            `;

            document.getElementById('irLoginBtn').addEventListener('click', () => renderContenidoModal('login'));
            document.getElementById('formRegistroOtis').addEventListener('submit', function (e) {
                e.preventDefault();
                const res = OTIS_DB.registrarUsuario({
                    nombre: document.getElementById('regNombre').value,
                    correo: document.getElementById('regCorreo').value,
                    password: document.getElementById('regPass').value,
                    telefono: document.getElementById('regTelefono').value,
                    direccion: document.getElementById('regDireccion').value,
                    ciudad: 'La Paz'
                });
                if (!res.ok) {
                    document.getElementById('authAlerta').innerHTML = `<div class="alert alert-danger py-2">${res.mensaje}</div>`;
                    return;
                }
                actualizarBotonNav();
                if (modalInstance) modalInstance.hide();
                window.dispatchEvent(new Event('otis:sesion-cambiada'));
            });
        }
    }

    btnNavSesion.addEventListener('click', function (e) {
        e.preventDefault();
        renderContenidoModal('login');
        if (modalInstance) modalInstance.show();
    });

    window.abrirModalAuthOtis = function (modo = 'login') {
        renderContenidoModal(modo);
        if (modalInstance) modalInstance.show();
    };

    actualizarBotonNav();
});
