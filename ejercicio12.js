class Usuario {
    nombre;
    correo;

    constructor(nombre, correo) {
        this.nombre = nombre;
        this.correo = correo;
    }
    mostrarInfo() {
        console.log("Nombre: "+this.nombre+"\nEmail: "+this.correo);
    }
}

class Cliente extends Usuario {
    #fidelidad;
    
    constructor(nombre, correo, fidelidad) {
        super(nombre, correo);
        this.#fidelidad = fidelidad;
    }
    mostrarInfo() {
        console.log("Nombre: "+this.nombre+"\nEmail: "+this.correo+"\nFidelidad: "+this.#fidelidad);
    }
}

class Administrador extends Usuario {
    constructor(nombre, correo) {
        super(nombre, correo);
    }
    mostrarInfo() {
        console.log("Nombre: "+this.nombre+"\nEmail: "+this.correo+"\nFidelidad: ");
    }

    crear() {}
    editar() {}
    eliminar() {}
}