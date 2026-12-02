import { EntidadJuego } from './EntidadJuego.js';

/**
 * CLASE ABSTRACTA DEL MODELO: Persona
 * Extiende EntidadJuego para representar a cualquier ser humano dentro del terreno de juego.
 */
export class Persona extends EntidadJuego {
    constructor(nombre, x, z, velocidadMaxima = 12) {
        if (new.target === Persona) {
            throw new TypeError("No se puede instanciar la clase abstracta Persona.");
        }
        super(`persona_${nombre}_${Math.random().toString(36).substr(2, 5)}`, x, 0, z);
        this.nombre = nombre;
        this.velocidadMaxima = velocidadMaxima;
        this.resistencia = 100;
    }

    moverHacia(destinoX, destinoZ, dt, factorVelocidad = 1.0) {
        const dx = destinoX - this.posicion.x;
        const dz = destinoZ - this.posicion.z;
        const dist = Math.sqrt(dx * dx + dz * dz);

        if (dist > 0.25) {
            const vel = this.velocidadMaxima * factorVelocidad;
            this.velocidad.x = (dx / dist) * vel;
            this.velocidad.z = (dz / dist) * vel;
            this.posicion.x += this.velocidad.x * dt;
            this.posicion.z += this.velocidad.z * dt;
            this.rotacionY = Math.atan2(this.velocidad.x, this.velocidad.z);
        } else {
            this.velocidad.establecer(0, 0, 0);
        }
    }
}
