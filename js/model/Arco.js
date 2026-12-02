import { ComponenteEstadio } from './ComponenteEstadio.js';

/**
 * CLASE DEL MODELO: Arco
 * Modela cada portería y detecta si el balón cruza completamente la línea de gol.
 */
export class Arco extends ComponenteEstadio {
    constructor(nombre, x, z, ancho, alto) {
        super(nombre, x, 0, z);
        this.ancho = ancho;
        this.alto = alto;
    }

    obtenerDimensiones() {
        return { ancho: this.ancho, alto: this.alto };
    }

    verificarGol(balon) {
        const enRangoZ = Math.abs(balon.posicion.z - this.posicion.z) < (this.ancho / 2);
        const enRangoY = balon.posicion.y <= this.alto;
        if (!enRangoZ || !enRangoY) return false;

        if (this.posicion.x < 0) {
            return balon.posicion.x < this.posicion.x - 0.2;
        } else {
            return balon.posicion.x > this.posicion.x + 0.2;
        }
    }
}
