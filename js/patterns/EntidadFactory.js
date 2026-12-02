import { Equipo } from '../model/Equipo.js';
import { Jugador } from '../model/Jugador.js';
import { Portero } from '../model/Portero.js';
import { Arbitro } from '../model/Arbitro.js';
import { Estadio } from '../model/Estadio.js';
import { Arco } from '../model/Arco.js';
import { Cancha } from '../model/Cancha.js';
import { GameConfigManager } from './GameConfigManager.js';

/**
 * PATRÓN DE DISEÑO: FACTORY METHOD
 * Centraliza la creación compleja de equipos, alineaciones, árbitros e infraestructura del estadio.
 */
export class EntidadFactory {
    static crearEquipo(codigo, lado) {
        const catalogo = {
            COL: { nombre: "Colombia", primario: 0xfacc15, secundario: 0x1d4ed8, jugadores: ["C. Vargas", "D. Muñoz", "D. Sánchez", "J. Lucumí", "J. Mojica", "J. Lerma", "R. Ríos", "J. Arias", "James R.", "L. Díaz", "J. Córdoba"] },
            ARG: { nombre: "Argentina", primario: 0x38bdf8, secundario: 0xffffff, jugadores: ["E. Martínez", "N. Molina", "C. Romero", "L. Martínez", "N. Tagliafico", "R. De Paul", "E. Fernández", "A. Mac Allister", "L. Messi", "Á. Di María", "J. Álvarez"] },
            BRA: { nombre: "Brasil", primario: 0xfde047, secundario: 0x16a34a, jugadores: ["Alisson", "Danilo", "Marquinhos", "Gabriel", "Wendell", "B. Guimarães", "L. Paquetá", "Rodrygo", "Raphinha", "Vinícius Jr", "Endrick"] },
            ESP: { nombre: "España", primario: 0xdc2626, secundario: 0xfacc15, jugadores: ["U. Simón", "D. Carvajal", "R. Le Normand", "A. Laporte", "M. Cucurella", "Rodri", "F. Ruiz", "Pedri", "L. Yamal", "N. Williams", "Á. Morata"] },
            FRA: { nombre: "Francia", primario: 0x1e3a8a, secundario: 0xffffff, jugadores: ["M. Maignan", "J. Koundé", "W. Saliba", "D. Upamecano", "T. Hernández", "A. Tchouaméni", "N. Kanté", "A. Griezmann", "O. Dembélé", "M. Thuram", "K. Mbappé"] },
            GER: { nombre: "Alemania", primario: 0xffffff, secundario: 0x0f172a, jugadores: ["M. Neuer", "J. Kimmich", "A. Rüdiger", "J. Tah", "M. Mittelstädt", "R. Andrich", "T. Kroos", "J. Musiala", "I. Gündoğan", "F. Wirtz", "K. Havertz"] }
        };

        const data = catalogo[codigo] || catalogo.COL;
        const equipo = new Equipo(codigo, data.nombre, data.primario, data.secundario, lado);

        // Formación 4-3-3
        const formacion = [
            { pos: "PORTERO", x: 48, z: 0, dorsal: 1 },
            { pos: "DEFENSA", x: 35, z: -20, dorsal: 2 },
            { pos: "DEFENSA", x: 37, z: -7, dorsal: 4 },
            { pos: "DEFENSA", x: 37, z: 7, dorsal: 3 },
            { pos: "DEFENSA", x: 35, z: 20, dorsal: 6 },
            { pos: "MEDIO", x: 20, z: -14, dorsal: 5 },
            { pos: "MEDIO", x: 18, z: 0, dorsal: 8 },
            { pos: "MEDIO", x: 20, z: 14, dorsal: 10 },
            { pos: "DELANTERO", x: 6, z: -18, dorsal: 11 },
            { pos: "DELANTERO", x: 4, z: 0, dorsal: 9 },
            { pos: "DELANTERO", x: 6, z: 18, dorsal: 7 }
        ];

        formacion.forEach((f, idx) => {
            const posX = f.x * lado;
            const posZ = f.z;
            if (f.pos === "PORTERO") {
                const portero = new Portero(data.jugadores[idx], f.dorsal, posX, posZ, equipo);
                equipo.agregarJugador(portero);
            } else {
                const jugador = new Jugador(data.jugadores[idx], f.dorsal, f.pos, posX, posZ, equipo);
                equipo.agregarJugador(jugador);
            }
        });

        return equipo;
    }

    static crearEstadio() {
        const config = GameConfigManager.obtenerInstancia();
        const cancha = new Cancha(config.largoCancha, config.anchoCancha);
        const arcoLocal = new Arco("Arco Local", -config.largoCancha / 2, 0, config.anchoArco, config.altoArco);
        const arcoVisitante = new Arco("Arco Visitante", config.largoCancha / 2, 0, config.anchoArco, config.altoArco);
        return new Estadio("Estadio El Campín 3D", cancha, arcoLocal, arcoVisitante);
    }

    static crearArbitro() {
        return new Arbitro("W. Roldán", 0, 15);
    }
}
