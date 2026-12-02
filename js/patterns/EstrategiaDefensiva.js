import { EstrategiaIA } from './EstrategiaIA.js';

/**
 * PATRÓN STRATEGY: Implementación concreta de táctica defensiva.
 */
export class EstrategiaDefensiva extends EstrategiaIA {
    constructor() {
        super("Defensiva");
    }

    calcularMovimiento(jugador, balon, equipoPropio, equipoRival, config) {
        if (jugador.posicionCampo === "PORTERO") {
            const metaX = equipoPropio.lado === -1 ? -config.largoCancha / 2 + 1.5 : config.largoCancha / 2 - 1.5;
            const targetZ = Math.max(-3.2, Math.min(3.2, balon.posicion.z));
            return { x: metaX, z: targetZ };
        }

        // Replegarse hacia su propio campo
        const direccionDefensa = equipoPropio.lado;
        const baseX = jugador.posicionInicial.x + direccionDefensa * 14;
        const targetX = Math.max(-config.largoCancha / 2 + 4, Math.min(config.largoCancha / 2 - 4, baseX + (balon.posicion.x * 0.25)));
        const targetZ = jugador.posicionInicial.z * 0.85 + (balon.posicion.z * 0.2);
        return { x: targetX, z: targetZ };
    }
}
