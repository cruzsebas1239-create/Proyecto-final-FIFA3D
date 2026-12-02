import { EstrategiaIA } from './EstrategiaIA.js';

/**
 * PATRÓN STRATEGY: Implementación concreta de táctica ofensiva.
 */
export class EstrategiaOfensiva extends EstrategiaIA {
    constructor() {
        super("Ofensiva");
    }

    calcularMovimiento(jugador, balon, equipoPropio, equipoRival, config) {
        if (jugador.posicionCampo === "PORTERO") {
            const metaX = equipoPropio.lado === -1 ? -config.largoCancha / 2 + 2 : config.largoCancha / 2 - 2;
            const targetZ = Math.max(-3.5, Math.min(3.5, balon.posicion.z));
            return { x: metaX, z: targetZ };
        }

        // Si el equipo tiene el balón, adelantar líneas hacia el arco rival
        const direccionAtaque = equipoPropio.lado * -1; // Si lado es -1 (izquierda), ataca hacia +1 (derecha)
        const baseX = jugador.posicionInicial.x + direccionAtaque * 18;
        const targetX = Math.max(-config.largoCancha / 2 + 5, Math.min(config.largoCancha / 2 - 5, baseX + (balon.posicion.x * 0.35)));
        const targetZ = jugador.posicionInicial.z + (balon.posicion.z * 0.3);
        return { x: targetX, z: targetZ };
    }
}
