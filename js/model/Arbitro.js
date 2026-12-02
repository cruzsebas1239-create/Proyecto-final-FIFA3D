import { Persona } from './Persona.js';

/**
 * CLASE DEL MODELO: Arbitro
 * Juez central del partido que acompaña la jugada manteniendo distancia prudente del balón.
 */
export class Arbitro extends Persona {
    constructor(nombre, x, z) {
        super(nombre, x, z, 11.0);
        this.tarjetasAmarillas = 0;
        this.tarjetasRojas = 0;
    }

    actualizar(dt, balon) {
        if (!balon) return;
        const targetX = balon.posicion.x * 0.75;
        const targetZ = balon.posicion.z * 0.75 + 8;
        this.moverHacia(targetX, targetZ, dt, 0.85);
    }
}
