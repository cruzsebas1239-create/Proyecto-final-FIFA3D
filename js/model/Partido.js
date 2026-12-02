import { Balon } from './Balon.js';
import { EstadisticasPartido } from './EstadisticasPartido.js';
import { GameConfigManager } from '../patterns/GameConfigManager.js';
import { EventBus } from '../patterns/EventBus.js';

/**
 * CLASE PRINCIPAL DEL MODELO: Partido
 * Orquesta el estado de la simulación, el reloj, los equipos, el balón y las reglas de gol.
 */
export class Partido {
    constructor(equipoLocal, equipoVisitante, estadio, arbitro) {
        this.equipoLocal = equipoLocal;
        this.equipoVisitante = equipoVisitante;
        this.estadio = estadio;
        this.arbitro = arbitro;
        this.balon = new Balon();
        this.estadisticas = new EstadisticasPartido();
        this.tiempoTranscurrido = 0;
        this.periodo = 1;
        this.enCurso = false;
        this.pausadoPorGol = false;
        this.jugadorActivo = equipoLocal.jugadores[7]; // Mediocampista creativo (10)
        this.jugadorActivo.esControladoPorUsuario = true;
    }

    iniciar() {
        this.enCurso = true;
        this.pausadoPorGol = false;
        this.balon.reiniciarCentro();
        this.equipoLocal.reiniciarFormacion();
        this.equipoVisitante.reiniciarFormacion();
    }

    seleccionarJugadorActivo(nuevoJugador) {
        if (this.jugadorActivo) {
            this.jugadorActivo.esControladoPorUsuario = false;
        }
        this.jugadorActivo = nuevoJugador;
        this.jugadorActivo.esControladoPorUsuario = true;
        EventBus.obtenerInstancia().publicar("JUGADOR_CAMBIADO", { jugador: nuevoJugador });
    }

    actualizar(dt) {
        if (!this.enCurso || this.pausadoPorGol) return;

        const config = GameConfigManager.obtenerInstancia();
        this.tiempoTranscurrido += dt;

        // Control de tiempos (1T y 2T)
        if (this.tiempoTranscurrido >= config.duracionTiempoSegundos && this.periodo === 1) {
            this.periodo = 2;
            this.tiempoTranscurrido = 0;
            this.balon.reiniciarCentro();
            this.equipoLocal.reiniciarFormacion();
            this.equipoVisitante.reiniciarFormacion();
        } else if (this.tiempoTranscurrido >= config.duracionTiempoSegundos && this.periodo === 2) {
            this.enCurso = false;
            EventBus.obtenerInstancia().publicar("PARTIDO_FINALIZADO", { partido: this });
            return;
        }

        // Actualizar balón y árbitro
        this.balon.actualizar(dt);
        this.arbitro.actualizar(dt, this.balon);

        // Actualizar estadísticas de posesión
        if (this.balon.poseedor) {
            const esLocal = this.balon.poseedor.equipo === this.equipoLocal;
            this.estadisticas.registrarPosesion(esLocal, dt);
        }

        // Verificar goles
        if (this.estadio.arcoVisitante.verificarGol(this.balon)) {
            this.procesarGol(this.equipoLocal);
        } else if (this.estadio.arcoLocal.verificarGol(this.balon)) {
            this.procesarGol(this.equipoVisitante);
        }
    }

    procesarGol(equipoAnotador) {
        equipoAnotador.goles++;
        this.pausadoPorGol = true;
        const anotador = this.balon.ultimoToque ? this.balon.ultimoToque.nombre : equipoAnotador.nombre;

        EventBus.obtenerInstancia().publicar("GOL_ANOTADO", {
            equipo: equipoAnotador,
            anotador: anotador,
            marcadorLocal: this.equipoLocal.goles,
            marcadorVisitante: this.equipoVisitante.goles
        });

        setTimeout(() => {
            if (!this.enCurso) return;
            this.pausadoPorGol = false;
            this.balon.reiniciarCentro();
            this.equipoLocal.reiniciarFormacion();
            this.equipoVisitante.reiniciarFormacion();
        }, 2500);
    }
}
