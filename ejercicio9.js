class Producto {
    #nombre;
    #precio;
    #stock;

    constructor(nombre, precio, stock) {
        this.#nombre = nombre;
        this.precio = precio; 
        this.stock = stock;  
    }

    set precio(valor) {
        if (valor > 0) {this.#precio = valor;} 
        else {console.log("El precio debe ser mayor a 0");}
    }

    set stock(cantidad) {
        if (cantidad > 0) {this.#stock = cantidad;} 
        else {console.log("El stock debe ser mayor a 0");}
    }

    get precio() {return this.#precio;}
    get stock() {return this.#stock;}
    get nombre() {return this.#nombre;}

    vender(cantidad) {
        if (cantidad <= this.#stock) {
            this.#stock -= cantidad;
            console.log(`Venta realizada. Stock restante: ${this.#stock}`);
        } else {
            console.log("No hay stock suficiente para realizar la venta");
        }
    }
}

const prod = new Producto("Arroz", 2.5, 50);

console.log(prod.stock); 
prod.vender(20);        
console.log(prod.stock); 
prod.vender(40);         
prod.precio = -10;       
prod.stock = -5;         