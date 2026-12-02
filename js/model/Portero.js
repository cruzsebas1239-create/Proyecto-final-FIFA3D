import { Jugador } from './Jugador.js';

/**
 * CLASE DEL MODELO: Portero
 * Especialización de Jugador con habilidades de atajada dentro del área.
 */
export class Portero extends Jugador {
    constructor(nombre, dorsal, x, z, equipo) {
        super(nombre, dorsal, "PORTERO", x, z, equipo);
        this.velocidadMaxima = 11.5;
        this.reflejos = 0.88;
    }

    intentarAtajar(balon) {
        const distancia = this.posicion.distanciaPlanaA(balon.posicion);
        if (distancia < 2.2 && balon.posicion.y < 2.4) {
            // Despeje del portero hacia adelante
            const direccionDespeje = this.equipo.lado * -1;
            balon.velocidad.establecer(direccionDespeje * 22, 6, (Math.random() - 0.5) * 14);
            balon.ultimoToque = this;
            return true;
        }
        return false;
    }
}
