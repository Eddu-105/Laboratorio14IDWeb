class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = Number(precio);
    }
}

class Carrito {
    constructor() {
        this.listaProductos = []; 
    }

    agregarProducto(producto, cantidad = 1) {
        this.listaProductos.push({ producto, cantidad });
    }

    calcularTotal() {
        let total = 0;
        for (const item of this.listaProductos) {
            total += item.producto.precio * item.cantidad;
        }
        return total;
    }

    mostrarResumen() {
        console.log("=== Carrito de compras ===");
        for (const item of this.listaProductos) {
            const subtotal = item.producto.precio * item.cantidad;
            console.log(`${item.producto.nombre} x ${item.cantidad} = $${subtotal.toFixed(2)}`);
        }
        console.log("--------------------------");
        console.log("TOTAL: $" + this.calcularTotal().toFixed(2));
    }
}