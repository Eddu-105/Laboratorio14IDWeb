class Notificacion {
  constructor(mensaje = "") {
    this.mensaje = String(mensaje);
  }
  enviar() {
    console.log("Notificación genérica:", this.mensaje);
  }
}

class Email extends Notificacion {
  constructor(destinatario, asunto, mensaje) {
    super(mensaje);
    this.destinatario = destinatario;
    this.asunto = asunto;
  }
  enviar() {
    console.log(`Email.- Para: ${this.destinatario} | Asunto: ${this.asunto} | Mensaje: ${this.mensaje}`);
  }
}

class SMS extends Notificacion {
  constructor(telefono, mensaje) {
    super(mensaje);
    this.telefono = telefono;
  }
  enviar() {
    console.log(`SMS.- Para: ${this.telefono} | Mensaje: ${this.mensaje}`);
  }
}

class Push extends Notificacion {
  constructor(deviceId, mensaje) {
    super(mensaje);
    this.deviceId = deviceId;
  }
  enviar() {
    console.log(`Push.- Dispositivo: ${this.deviceId} | Mensaje: ${this.mensaje}`);
  }
}

function procesarNotificaciones(notificaciones) {
  for (const notificacion of notificaciones) {
    notificacion.enviar();
  }
}

const bandeja = [
  new Email("osmeyer@gmail.com", "Bienvenido", "¡Gracias por registrarte!"),
  new SMS("+51999999999", "Tu código es 123456"),
  new Push("DEVICE-ABC-001", "Tienes una nueva alerta")
];

procesarNotificaciones(bandeja);