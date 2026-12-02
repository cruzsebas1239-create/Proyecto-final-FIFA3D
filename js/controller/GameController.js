import { EntidadFactory } from '../patterns/EntidadFactory.js';
import { Partido } from '../model/Partido.js';
import { EstrategiaOfensiva } from '../patterns/EstrategiaOfensiva.js';
import { EstrategiaDefensiva } from '../patterns/EstrategiaDefensiva.js';
import { EventBus } from '../patterns/EventBus.js';
import { InputController } from './InputController.js';
import { IAController } from './IAController.js';
import { FisicaColisionesController } from './FisicaColisionesController.js';
import { AudioController } from './AudioController.js';

/**
 * CLASE PRINCIPAL DEL CONTROLADOR: GameController
 * Coordina el bucle principal (Game Loop), conecta Modelo con Vista y delega subcontroladores.
 */
export class GameController {
    constructor(webGLView, hudView) {
        this.webGLView = webGLView;
        this.hudView = hudView;
        this.inputController = new InputController();
        this.iaController = new IAController();
        this.fisicaController = new FisicaColisionesController();
        this.audioController = new AudioController();

        this.partido = null;
        this.ultimoTiempo = performance.now();

        this.configurarEventosUI();
        this.buclePrincipal = this.buclePrincipal.bind(this);
        requestAnimationFrame(this.buclePrincipal);
    }

    configurarEventosUI() {
        document.getElementById('btn-start-match').addEventListener('click', () => {
            const codLocal = document.getElementById('select-home').value;
            const codVisitante = document.getElementById('select-away').value;
            this.iniciarNuevoPartido(codLocal, codVisitante);
        });

        document.getElementById('btn-restart-match').addEventListener('click', () => {
            this.hudView.mostrarMenuPrincipal();
        });
    }

    iniciarNuevoPartido(codLocal, codVisitante) {
        const equipoLocal = EntidadFactory.crearEquipo(codLocal, -1);
        const equipoVisitante = EntidadFactory.crearEquipo(codVisitante, 1);
        const estadio = EntidadFactory.crearEstadio();
        const arbitro = EntidadFactory.crearArbitro();

        this.partido = new Partido(equipoLocal, equipoVisitante, estadio, arbitro);
        this.partido.iniciar();

        this.webGLView.inicializarEntidadesPartido(this.partido);
        this.hudView.mostrarHUD(this.partido);
        this.audioController.reproducirPitazo();
    }

    procesarEntradaUsuario(dt) {
        if (!this.partido || !this.partido.enCurso || this.partido.pausadoPorGol) return;

        const jugador = this.partido.jugadorActivo;
        const dir = this.inputController.obtenerVectorDireccion();

        if (dir.x !== 0 || dir.z !== 0) {
            jugador.velocidad.x = dir.x * jugador.velocidadMaxima;
            jugador.velocidad.z = dir.z * jugador.velocidadMaxima;
            jugador.posicion.x += jugador.velocidad.x * dt;
            jugador.posicion.z += jugador.velocidad.z * dt;
            jugador.rotacionY = Math.atan2(dir.x, dir.z);
        } else {
            jugador.velocidad.establecer(0, 0, 0);
        }
        jugador.actualizar(dt);

        // Cambiar jugador activo (Tecla Q)
        if (this.inputController.consumirAccion('cambiarJugador')) {
            const cercano = this.partido.equipoLocal.obtenerJugadorMasCercano(this.partido.balon.posicion);
            if (cercano) this.partido.seleccionarJugadorActivo(cercano);
        }

        // Cambiar estrategia táctica (Tecla T -> Patrón Strategy)
        if (this.inputController.consumirAccion('cambiarTactica')) {
            const actual = this.partido.equipoLocal.estrategia;
            const nueva = actual instanceof EstrategiaOfensiva ? new EstrategiaDefensiva() : new EstrategiaOfensiva();
            this.partido.equipoLocal.cambiarEstrategia(nueva);
            EventBus.obtenerInstancia().publicar("ESTRATEGIA_CAMBIADA", { nombreEstrategia: nueva.nombre });
        }

        // Patear / Tiro al arco (Espacio)
        if (this.inputController.consumirAccion('patear')) {
            if (this.partido.balon.poseedor === jugador || jugador.posicion.distanciaPlanaA(this.partido.balon.posicion) < 1.6) {
                const vx = Math.sin(jugador.rotacionY) * jugador.potenciaTiro;
                const vz = Math.cos(jugador.rotacionY) * jugador.potenciaTiro;
                this.partido.balon.impulsar(vx, 4.8, vz, jugador);
                this.partido.estadisticas.registrarTiro(true);
                this.audioController.reproducirPatada();
            }
        }

        // Pase corto al compañero más cercano en dirección de mirada (Tecla E)
        if (this.inputController.consumirAccion('pasar')) {
            if (this.partido.balon.poseedor === jugador || jugador.posicion.distanciaPlanaA(this.partido.balon.posicion) < 1.6) {
                const companero = this.buscarCompaneroParaPase(jugador);
                if (companero) {
                    const dx = companero.posicion.x - jugador.posicion.x;
                    const dz = companero.posicion.z - jugador.posicion.z;
                    const dist = Math.max(1, Math.sqrt(dx * dx + dz * dz));
                    this.partido.balon.impulsar((dx / dist) * jugador.precisionPase, 1.2, (dz / dist) * jugador.precisionPase, jugador);
                    this.partido.estadisticas.registrarPase(true);
                    this.audioController.reproducirPatada();
                    this.partido.seleccionarJugadorActivo(companero);
                }
            }
        }
    }

    buscarCompaneroParaPase(pasador) {
        let mejor = null;
        let mejorDist = Infinity;
        for (const c of this.partido.equipoLocal.jugadores) {
            if (c === pasador || c.posicionCampo === "PORTERO") continue;
            const d = pasador.posicion.distanciaPlanaA(c.posicion);
            if (d < mejorDist && d > 3) {
                mejorDist = d;
                mejor = c;
            }
        }
        return mejor;
    }

    buclePrincipal(ahora) {
        const dt = Math.min(0.05, (ahora - this.ultimoTiempo) / 1000);
        this.ultimoTiempo = ahora;

        if (this.partido && this.partido.enCurso) {
            this.procesarEntradaUsuario(dt);
            this.iaController.actualizar(this.partido, dt);
            this.fisicaController.actualizar(this.partido);
            this.partido.actualizar(dt);
            this.hudView.actualizarReloj(this.partido);
        }

        this.webGLView.renderizar(this.partido);
        requestAnimationFrame(this.buclePrincipal);
    }
}
