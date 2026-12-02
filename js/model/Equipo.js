import { EstrategiaOfensiva } from '../patterns/EstrategiaOfensiva.js';

/**
 * CLASE DEL MODELO: Equipo
 * Agrupa jugadores, colores institucionales, marcador y estrategia táctica vigente.
 */
export class Equipo {
    constructor(codigo, nombre, colorPrimario, colorSecundario, lado) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.colorPrimario = colorPrimario;
        this.colorSecundario = colorSecundario;
        this.lado = lado; // -1 = izquierda, +1 = derecha
        this.jugadores = [];
        this.goles = 0;
        this.estrategia = new EstrategiaOfensiva();
    }

    agregarJugador(jugador) {
        this.jugadores.push(jugador);
    }

    cambiarEstrategia(nuevaEstrategia) {
        this.estrategia = nuevaEstrategia;
    }

    obtenerJugadorMasCercano(posicion) {
        let mejor = null;
        let minDist = Infinity;
        for (const j of this.jugadores) {
            if (j.posicionCampo === "PORTERO") continue;
            const d = j.posicion.distanciaPlanaA(posicion);
            if (d < minDist) {
                minDist = d;
                mejor = j;
            }
        }
        return mejor;
    }

    reiniciarFormacion() {
        for (const j of this.jugadores) {
            j.reiniciarPosicion();
        }
    }
}
