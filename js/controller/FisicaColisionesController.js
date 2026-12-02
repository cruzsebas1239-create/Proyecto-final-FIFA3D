/**
 * CLASE DEL CONTROLADOR: FisicaColisionesController
 * Gestiona la posesión del balón, robos entre jugadores y atajadas de los porteros.
 */
export class FisicaColisionesController {
    actualizar(partido) {
        const balon = partido.balon;
        const todosJugadores = [
            ...partido.equipoLocal.jugadores,
            ...partido.equipoVisitante.jugadores
        ];

        for (const jugador of todosJugadores) {
            if (jugador.posicionCampo === "PORTERO") {
                jugador.intentarAtajar(balon);
                continue;
            }

            const dist = jugador.posicion.distanciaPlanaA(balon.posicion);
            if (dist < 1.05 && balon.posicion.y < 1.2) {
                // Si el balón está libre o lo tiene un rival, capturar posesión
                if (!balon.poseedor || (balon.poseedor.equipo !== jugador.equipo && Math.random() < 0.08)) {
                    balon.poseedor = jugador;
                    balon.ultimoToque = jugador;
                    if (jugador.equipo === partido.equipoLocal && !jugador.esControladoPorUsuario) {
                        partido.seleccionarJugadorActivo(jugador);
                    }
                }
            }
        }
    }
}
