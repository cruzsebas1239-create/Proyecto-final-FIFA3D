import { Persona } from './Persona.js';
import { Vector3D } from './Vector3D.js';

/**
 * CLASE DEL MODELO: Jugador
 * Representa un futbolista de campo con atributos técnicos, dorsal y control humano o IA.
 */
export class Jugador extends Persona {
    constructor(nombre, dorsal, posicionCampo, x, z, equipo) {
        super(nombre, x, z, 13.5);
        this.dorsal = dorsal;
        this.posicionCampo = posicionCampo;
        this.posicionInicial = new Vector3D(x, 0, z);
        this.equipo = equipo;
        this.esControladoPorUsuario = false;
        this.potenciaTiro = 34;
        this.precisionPase = 24;
    }

    reiniciarPosicion() {
        this.posicion.establecer(this.posicionInicial.x, 0, this.posicionInicial.z);
        this.velocidad.establecer(0, 0, 0);
    }

    actualizar(dt) {
        // Actualización física básica y límites del campo
        this.posicion.x = Math.max(-52, Math.min(52, this.posicion.x));
        this.posicion.z = Math.max(-33.5, Math.min(33.5, this.posicion.z));
    }
}
