class Producto {
    #precio;
    #stock;
    #nombre;
    
    constructor(nombre, precio, stock) {
        this.#nombre = nombre;
        this.#precio = precio;
        this.#stock = stock;
    }
    vender(cantidad) {
        if (cantidad>this.#stock) {
            console.log("No se pudo realizar la venta, no hay stock suficiente.");
            return;
        }
        this.#stock-=cantidad;
        console.log("Se realizó la venta correctamente.");
    }
    set nombre(nombre) {this.#nombre = nombre;}
    get nombre() {return this.#nombre;}
    set precio(precio) {
        parseFloat(precio).toFixed(2);
        if (precio<0) {
            console.log("No se colocó el precio, el valor debe de ser positivo.");
            return; 
        }
        this.#precio = precio;
    }
    get precio() {return "$"+parseFloat(this.#precio).toFixed(2);}
    set stock(cantidad) {
        if (cantidad<0) {
            console.log("No se colocó el stock, el valor debe de ser positivo.");
            return;
        }
        this.#stock = cantidad;
    }
    get stock() {return this.#stock;}
}

let prod = new Producto("Leche", 7, 50);
console.log(prod.precio);

prod.precio = "120.5";
console.log(prod.precio);

