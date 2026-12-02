/**
 * CLASE ABSTRACTA + PATRÓN STRATEGY
 * Define la interfaz común para los algoritmos de comportamiento táctico de los jugadores controlados por IA.
 */
export class EstrategiaIA {
    constructor(nombre) {
        if (new.target === EstrategiaIA) {
            throw new TypeError("No se puede instanciar la clase abstracta EstrategiaIA directamente.");
        }
        this.nombre = nombre;
    }

    calcularMovimiento(jugador, balon, equipoPropio, equipoRival, config) {
        throw new Error("El método abstracto calcularMovimiento() debe ser implementado.");
    }
}
