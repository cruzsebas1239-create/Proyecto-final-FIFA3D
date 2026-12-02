import { GameConfigManager } from '../patterns/GameConfigManager.js';

/**
 * CLASE DEL CONTROLADOR: IAController
 * Ejecuta la lógica de inteligencia artificial delegando el posicionamiento al patrón Strategy.
 */
export class IAController {
    constructor() {
        this.cooldownTiroIA = 0;
    }

    actualizar(partido, dt) {
        if (this.cooldownTiroIA > 0) this.cooldownTiroIA -= dt;
        const config = GameConfigManager.obtenerInstancia();

        this.actualizarEquipoIA(partido, partido.equipoLocal, partido.equipoVisitante, dt, config, true);
        this.actualizarEquipoIA(partido, partido.equipoVisitante, partido.equipoLocal, dt, config, false);
    }

    actualizarEquipoIA(partido, equipo, rival, dt, config, esEquipoUsuario) {
        const perseguidor = equipo.obtenerJugadorMasCercano(partido.balon.posicion);

        for (const jugador of equipo.jugadores) {
            if (esEquipoUsuario && jugador.esControladoPorUsuario) continue;

            // Si este jugador de la IA tiene el balón
            if (partido.balon.poseedor === jugador) {
                const arcoObjetivoX = equipo.lado * -config.largoCancha / 2;
                const distArco = Math.abs(arcoObjetivoX - jugador.posicion.x);

                if (distArco < 26 && this.cooldownTiroIA <= 0) {
                    // Patear al arco rival
                    const dirX = Math.sign(arcoObjetivoX - jugador.posicion.x);
                    const dirZ = ((Math.random() - 0.5) * 6 - jugador.posicion.z) / distArco;
                    partido.balon.impulsar(dirX * 30, 3.5, dirZ * 25, jugador);
                    partido.estadisticas.registrarTiro(equipo === partido.equipoLocal);
                    this.cooldownTiroIA = 1.5;
                } else {
                    jugador.moverHacia(arcoObjetivoX, (Math.random() - 0.5) * 10, dt, 0.92);
                }
                continue;
            }

            // Si es el jugador más cercano al balón, presionar
            if (jugador === perseguidor && jugador.posicionCampo !== "PORTERO") {
                jugador.moverHacia(partido.balon.posicion.x, partido.balon.posicion.z, dt, 0.95);
            } else {
                // Posicionamiento táctico usando Patrón Strategy
                const destino = equipo.estrategia.calcularMovimiento(jugador, partido.balon, equipo, rival, config);
                jugador.moverHacia(destino.x, destino.z, dt, 0.78);
            }
            jugador.actualizar(dt);
        }
    }
}
