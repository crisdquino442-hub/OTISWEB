const OTIS_DB = (function () {
    const KEYS = {
        PRODUCTOS: 'otis_db_productos_v2',
        USUARIOS: 'otis_db_usuarios_v1',
        SESION: 'otis_db_sesion_v1',
        COMPRAS: 'otis_db_compras_v1'
    };

    const PRODUCTOS_INICIALES = [
            {
                    "id": "prod-1",
                    "nombre": "Smoking Negro Elegante",
                    "categoria": "Smoking",
                    "rangoTalla": "1-5",
                    "precioBase": 85,
                    "imagen": "negro-frente",
                    "galeria": [
                            "negro-frente",
                            "negro-trasera",
                            "detalle-mono",
                            "frank-negro"
                    ],
                    "descripcion": "Smoking de gala con moño rojo intercambiable y tela respirable. Corte ergonómico que no limita el movimiento.",
                    "tallas": [
                            {
                                    "talla": "2",
                                    "precio": 70,
                                    "stock": 5
                            },
                            {
                                    "talla": "3",
                                    "precio": 85,
                                    "stock": 10
                            },
                            {
                                    "talla": "4",
                                    "precio": 100,
                                    "stock": 3
                            },
                            {
                                    "talla": "5",
                                    "precio": 115,
                                    "stock": 0
                            }
                    ]
            },
            {
                    "id": "prod-2",
                    "nombre": "Smoking Azul Real",
                    "categoria": "Smoking",
                    "rangoTalla": "1-5",
                    "precioBase": 95,
                    "imagen": "azul-frente",
                    "galeria": [
                            "azul-frente",
                            "frank-azul"
                    ],
                    "descripcion": "Traje azul real con acabados satinados, ideal para bodas, sesiones de fotos y eventos formales.",
                    "tallas": [
                            {
                                    "talla": "2",
                                    "precio": 80,
                                    "stock": 4
                            },
                            {
                                    "talla": "3",
                                    "precio": 95,
                                    "stock": 6
                            },
                            {
                                    "talla": "4",
                                    "precio": 110,
                                    "stock": 2
                            }
                    ]
            },
            {
                    "id": "prod-3",
                    "nombre": "Smoking Guindo Gala",
                    "categoria": "Smoking",
                    "rangoTalla": "6-10",
                    "precioBase": 120,
                    "imagen": "max-guindo",
                    "galeria": [
                            "max-guindo",
                            "promo-colores"
                    ],
                    "descripcion": "Corte clásico reforzado para razas medianas y grandes, con ajuste cómodo en pecho y abdomen.",
                    "tallas": [
                            {
                                    "talla": "6",
                                    "precio": 120,
                                    "stock": 7
                            },
                            {
                                    "talla": "8",
                                    "precio": 135,
                                    "stock": 4
                            },
                            {
                                    "talla": "10",
                                    "precio": 150,
                                    "stock": 2
                            }
                    ]
            },
            {
                    "id": "prod-4",
                    "nombre": "Set Corbatín Gala Tricolor",
                    "categoria": "Accesorios",
                    "rangoTalla": "1-5",
                    "precioBase": 30,
                    "imagen": "corbatines",
                    "galeria": [
                            "corbatines",
                            "detalle-mono"
                    ],
                    "descripcion": "Corbatines intercambiables con elástico suave, ajustables al collar sin incomodar a tu mascota.",
                    "tallas": [
                            {
                                    "talla": "2",
                                    "precio": 25,
                                    "stock": 12
                            },
                            {
                                    "talla": "3",
                                    "precio": 30,
                                    "stock": 15
                            },
                            {
                                    "talla": "4",
                                    "precio": 35,
                                    "stock": 9
                            }
                    ]
            },
            {
                    "id": "prod-5",
                    "nombre": "Smoking Azul Marino con Moño Rojo",
                    "categoria": "Smoking",
                    "rangoTalla": "1-5",
                    "precioBase": 90,
                    "imagen": "frank-azul",
                    "galeria": [
                            "frank-azul",
                            "azul-frente"
                    ],
                    "descripcion": "Saco azul marino con camisa blanca y moño rojo. Confeccionado a medida con costuras suaves.",
                    "tallas": [
                            {
                                    "talla": "2",
                                    "precio": 80,
                                    "stock": 5
                            },
                            {
                                    "talla": "3",
                                    "precio": 90,
                                    "stock": 8
                            },
                            {
                                    "talla": "4",
                                    "precio": 105,
                                    "stock": 4
                            }
                    ]
            },
            {
                    "id": "prod-6",
                    "nombre": "Smoking Gala Talla Grande",
                    "categoria": "Smoking",
                    "rangoTalla": "6-10",
                    "precioBase": 130,
                    "imagen": "promo-colores",
                    "galeria": [
                            "promo-colores",
                            "max-guindo"
                    ],
                    "descripcion": "Conjunto de ceremonia para perros grandes, en azul, negro o guindo, con botones y corbatín desmontables.",
                    "tallas": [
                            {
                                    "talla": "6",
                                    "precio": 130,
                                    "stock": 6
                            },
                            {
                                    "talla": "8",
                                    "precio": 145,
                                    "stock": 3
                            },
                            {
                                    "talla": "10",
                                    "precio": 160,
                                    "stock": 2
                            }
                    ]
            }
    ];

    const USUARIOS_INICIALES = [
        {
            id: 'usr-demo',
            nombre: 'Cliente Demo OTIS',
            correo: 'cliente@otis.com',
            password: '123456',
            telefono: '70012345',
            direccion: 'Zona Sopocachi, La Paz',
            ciudad: 'La Paz'
        }
    ];

    function init() {
        if (!localStorage.getItem(KEYS.PRODUCTOS)) {
            localStorage.setItem(KEYS.PRODUCTOS, JSON.stringify(PRODUCTOS_INICIALES));
        }
        if (!localStorage.getItem(KEYS.USUARIOS)) {
            localStorage.setItem(KEYS.USUARIOS, JSON.stringify(USUARIOS_INICIALES));
        }
        if (!localStorage.getItem(KEYS.COMPRAS)) {
            localStorage.setItem(KEYS.COMPRAS, JSON.stringify([]));
        }
    }

    function getProductos() {
        init();
        return JSON.parse(localStorage.getItem(KEYS.PRODUCTOS)) || [];
    }

    function getProductoById(id) {
        return getProductos().find(p => p.id === id) || getProductos()[0];
    }

    function getUsuarios() {
        init();
        return JSON.parse(localStorage.getItem(KEYS.USUARIOS)) || [];
    }

    function registrarUsuario({ nombre, correo, password, telefono, direccion, ciudad }) {
        const usuarios = getUsuarios();
        const correoNorm = correo.trim().toLowerCase();
        if (usuarios.some(u => u.correo.toLowerCase() === correoNorm)) {
            return { ok: false, mensaje: 'Ese correo ya está registrado. Inicia sesión.' };
        }
        const nuevo = {
            id: 'usr-' + Date.now(),
            nombre: nombre.trim(),
            correo: correoNorm,
            password,
            telefono: (telefono || '').trim(),
            direccion: (direccion || '').trim(),
            ciudad: (ciudad || 'La Paz').trim()
        };
        usuarios.push(nuevo);
        localStorage.setItem(KEYS.USUARIOS, JSON.stringify(usuarios));
        localStorage.setItem(KEYS.SESION, JSON.stringify(nuevo));
        return { ok: true, usuario: nuevo };
    }

    function iniciarSesion(correo, password) {
        const usuarios = getUsuarios();
        const correoNorm = correo.trim().toLowerCase();
        const encontrado = usuarios.find(u => u.correo.toLowerCase() === correoNorm && u.password === password);
        if (!encontrado) {
            return { ok: false, mensaje: 'Correo o contraseña incorrectos.' };
        }
        localStorage.setItem(KEYS.SESION, JSON.stringify(encontrado));
        return { ok: true, usuario: encontrado };
    }

    function cerrarSesion() {
        localStorage.removeItem(KEYS.SESION);
    }

    function getSesionActiva() {
        init();
        const raw = localStorage.getItem(KEYS.SESION);
        return raw ? JSON.parse(raw) : null;
    }

    function registrarCompra(datosCompra) {
        init();
        const compras = JSON.parse(localStorage.getItem(KEYS.COMPRAS)) || [];
        const productos = getProductos();

        const prodIndex = productos.findIndex(p => p.id === datosCompra.productoId || p.nombre === datosCompra.producto);
        if (prodIndex !== -1) {
            const tallaObj = productos[prodIndex].tallas.find(t => String(t.talla) === String(datosCompra.talla));
            if (tallaObj) {
                tallaObj.stock = Math.max(0, tallaObj.stock - parseInt(datosCompra.cantidad, 10));
            }
            localStorage.setItem(KEYS.PRODUCTOS, JSON.stringify(productos));
        }

        const sesion = getSesionActiva();
        const nuevaOrden = {
            idOrden: 'OTIS-' + Math.floor(100000 + Math.random() * 900000),
            usuarioId: sesion ? sesion.id : 'invitado',
            usuarioCorreo: sesion ? sesion.correo : (datosCompra.correo || 'sin-cuenta'),
            productoId: datosCompra.productoId || '',
            producto: datosCompra.producto,
            talla: datosCompra.talla,
            cantidad: parseInt(datosCompra.cantidad, 10),
            total: datosCompra.precio,
            metodoPago: datosCompra.metodoPago,
            cliente: datosCompra.nombre,
            telefono: datosCompra.telefono,
            direccion: datosCompra.direccion,
            ciudad: datosCompra.ciudad || 'La Paz',
            nota: datosCompra.nota || '',
            fecha: new Date().toLocaleString('es-BO'),
            estado: 'Recibido'
        };

        compras.unshift(nuevaOrden);
        localStorage.setItem(KEYS.COMPRAS, JSON.stringify(compras));
        return nuevaOrden;
    }

    function getComprasUsuario() {
        init();
        const compras = JSON.parse(localStorage.getItem(KEYS.COMPRAS)) || [];
        const sesion = getSesionActiva();
        if (!sesion) return compras;
        return compras.filter(c => c.usuarioId === sesion.id || c.usuarioCorreo === sesion.correo);
    }

    function resetDemoDB() {
        localStorage.setItem(KEYS.PRODUCTOS, JSON.stringify(PRODUCTOS_INICIALES));
        localStorage.setItem(KEYS.COMPRAS, JSON.stringify([]));
    }

    function imgAttrs(slug, sizes) {
        return `src="img/${slug}-480.webp" srcset="img/${slug}-480.webp 480w, img/${slug}-960.webp 960w" sizes="${sizes}"`;
    }

    init();

    return {
        imgAttrs,
        getProductos,
        getProductoById,
        registrarUsuario,
        iniciarSesion,
        cerrarSesion,
        getSesionActiva,
        registrarCompra,
        getComprasUsuario,
        resetDemoDB
    };
})();
