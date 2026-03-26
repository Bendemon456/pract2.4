// Clase Producto
class Producto {
    constructor(nombre, cantidad, precio, imagen) {
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.precio = precio;
        this.imagen = imagen;
    }

    get subtotal() {
        return this.cantidad * this.precio;
    }

    set cambiarCantidad(nuevaCantidad) {
        this.cantidad = nuevaCantidad;
    }

    set cambiarPrecio(nuevoPrecio) {
        this.precio = nuevoPrecio;
    }

    set cambiarImagen(nuevaImagen) {
        this.imagen = nuevaImagen;
    }
}

// Clase Carrito
class CarritoItem {
    constructor(producto, cantidad) {
        this.producto = producto;
        this.cantidad = cantidad;
    }

    get subtotal() {
        return this.producto.precio * this.cantidad;
    }
}


let productos = JSON.parse(localStorage.getItem("productos")) || [];
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Guardar datos
function guardarInventario() {
    localStorage.setItem("productos", JSON.stringify(productos));
}

function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Agregar producto
function agregarProducto() {
    let nombre = document.getElementById("nombre").value.trim();
    let cantidad = parseInt(document.getElementById("cantidad").value);
    let precio = parseFloat(document.getElementById("precio").value);
    let imagen = document.getElementById("imagen").value.trim();

    if (!nombre || cantidad <= 0 || precio <= 0) {
        alert("Por favor ingresa valores válidos (cantidad y precio positivos).");
        return;
    }

    // Verificar si el producto ya existe
    let existing = productos.find(p => p.nombre.toLowerCase() === nombre.toLowerCase());
    if (existing) {
        existing.cantidad += cantidad; // solo aumentamos cantidad
        existing.precio = precio;      // opcional: actualizar precio si quieres
        existing.imagen = imagen;      // opcional: actualizar imagen
    } else {
        let p = new Producto(nombre, cantidad, precio, imagen);
        productos.push(p);
    }

    guardarInventario();
    mostrarInventario();
}

// Mostrar inventario
function mostrarInventario() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";
    productos.forEach((p, i) => {
        lista.innerHTML += `
        <li>
            <div>
                ${p.nombre} - Cantidad: ${p.cantidad} - Precio: $${p.precio} - Subtotal: $${p.subtotal}
                <br>
                <img src="${p.imagen}" width="50">
            </div>
            <div class="btn-group">
                <button onclick="agregarAlCarrito(${i})">Agregar al carrito</button>
                <button onclick="eliminarProducto(${i})">Eliminar</button>
            </div>
        </li>
        `;
    });
}


function eliminarProducto(index) {
    if (confirm(`¿Eliminar ${productos[index].nombre} del inventario?`)) {
        productos.splice(index, 1);
        guardarInventario();
        mostrarInventario();
    }
}


function agregarAlCarrito(index) {
    let producto = productos[index];
    let cantidad = parseInt(prompt(`Cantidad a agregar de ${producto.nombre}:`, "1"));

    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Cantidad inválida, debe ser un número positivo.");
        return;
    }

    if (cantidad > producto.cantidad) {
        alert("No hay suficiente stock disponible");
        return;
    }

    let item = carrito.find(i => i.producto.nombre === producto.nombre);
    if (item) {
        if (item.cantidad + cantidad > producto.cantidad) {
            alert("No hay suficiente stock disponible");
            return;
        }
        item.cantidad += cantidad;
    } else {
        carrito.push(new CarritoItem(producto, cantidad));
    }

    guardarCarrito();
    mostrarCarrito();
}

// Mostrar carrito
function mostrarCarrito() {
    let lista = document.getElementById("carrito-lista");
    lista.innerHTML = "";
    let total = 0;
    carrito.forEach((item, i) => {
        lista.innerHTML += `
        <li>
            ${item.producto.nombre} - Cantidad: ${item.cantidad} - Precio: $${item.producto.precio} - Subtotal: $${item.subtotal}
            <button onclick="eliminarDelCarrito(${i})">Eliminar</button>
        </li>
        `;
        total += item.subtotal;
    });
    document.getElementById("total").textContent = total.toFixed(2);
}

// Eliminar del carrito
function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    guardarCarrito();
    mostrarCarrito();
}

// Vender productos
function vender() {
    if (carrito.length === 0) {
        alert("El carrito está vacío");
        return;
    }

    carrito.forEach(item => {
        let prod = productos.find(p => p.nombre === item.producto.nombre);
        prod.cantidad -= item.cantidad;
    });
    carrito = [];
    guardarInventario();
    guardarCarrito();
    mostrarInventario();
    mostrarCarrito();
    alert("Venta realizada correctamente");
    if (productos.length === 0) {
        eliminarProducto(0); 
    }
}

// Inicializar
mostrarInventario();
mostrarCarrito();