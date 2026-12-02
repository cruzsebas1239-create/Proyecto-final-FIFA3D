import { EventBus } from '../patterns/EventBus.js';

/**
 * CLASE DE LA VISTA: HUDView
 * Gestiona la interfaz de usuario HTML/CSS (marcador, cronómetro, banners de gol y menús).
 */
export class HUDView {
    constructor() {
        this.hud = document.getElementById('hud');
        this.mainMenu = document.getElementById('main-menu');
        this.endMenu = document.getElementById('end-menu');
        this.goalBanner = document.getElementById('goal-banner');

        this.homeName = document.getElementById('hud-home-name');
        this.awayName = document.getElementById('hud-away-name');
        this.homeScore = document.getElementById('hud-home-score');
        this.awayScore = document.getElementById('hud-away-score');
        this.timeDisplay = document.getElementById('hud-time');
        this.halfDisplay = document.getElementById('hud-half');
        this.activePlayerText = document.getElementById('hud-active-player');
        this.tacticText = document.getElementById('hud-tactic');
        this.goalScorerText = document.getElementById('goal-scorer-text');

        this.suscribirEventos();
    }

    suscribirEventos() {
        const bus = EventBus.obtenerInstancia();

        bus.suscribir("GOL_ANOTADO", (datos) => {
            this.homeScore.textContent = datos.marcadorLocal;
            this.awayScore.textContent = datos.marcadorVisitante;
            this.goalScorerText.textContent = `¡Gol de ${datos.anotador} (${datos.equipo.nombre})!`;
            this.goalBanner.classList.remove('hidden');
            setTimeout(() => this.goalBanner.classList.add('hidden'), 2400);
        });

        bus.suscribir("JUGADOR_CAMBIADO", (datos) => {
            this.activePlayerText.textContent = `${datos.jugador.nombre} (${datos.jugador.dorsal})`;
        });

        bus.suscribir("ESTRATEGIA_CAMBIADA", (datos) => {
            this.tacticText.textContent = datos.nombreEstrategia;
        });

        bus.suscribir("PARTIDO_FINALIZADO", (datos) => {
            this.mostrarPantallaFinal(datos.partido);
        });
    }

    mostrarHUD(partido) {
        this.mainMenu.classList.add('hidden');
        this.endMenu.classList.add('hidden');
        this.hud.classList.remove('hidden');

        this.homeName.textContent = partido.equipoLocal.codigo;
        this.awayName.textContent = partido.equipoVisitante.codigo;
        this.homeScore.textContent = "0";
        this.awayScore.textContent = "0";
        this.activePlayerText.textContent = `${partido.jugadorActivo.nombre} (${partido.jugadorActivo.dorsal})`;
        this.tacticText.textContent = partido.equipoLocal.estrategia.nombre;
    }

    actualizarReloj(partido) {
        const mins = Math.floor(partido.tiempoTranscurrido / 60).toString().padStart(2, '0');
        const secs = Math.floor(partido.tiempoTranscurrido % 60).toString().padStart(2, '0');
        this.timeDisplay.textContent = `${mins}:${secs}`;
        this.halfDisplay.textContent = `${partido.periodo}T`;
    }

    mostrarPantallaFinal(partido) {
        this.hud.classList.add('hidden');
        this.endMenu.classList.remove('hidden');

        const local = partido.equipoLocal;
        const vis = partido.equipoVisitante;
        const stats = partido.estadisticas;
        const posLocal = stats.obtenerPorcentajePosesionLocal();

        document.getElementById('final-score-display').textContent = `${local.codigo} ${local.goles} - ${vis.goles} ${vis.codigo}`;
        document.getElementById('match-stats-summary').innerHTML = `
            <strong>Posesión:</strong> ${posLocal}% - ${100 - posLocal}%<br>
            <strong>Tiros al arco:</strong> ${stats.tirosLocal} - ${stats.tirosVisitante}<br>
            <strong>Pases completados:</strong> ${stats.pasesLocal} - ${stats.pasesVisitante}
        `;
    }

    mostrarMenuPrincipal() {
        this.endMenu.classList.add('hidden');
        this.hud.classList.add('hidden');
        this.mainMenu.classList.remove('hidden');
    }
}
