/**
 * CLASE ABSTRACTA + PATRÓN STATE
 * Modela los distintos estados del ciclo de vida de un partido (Menú, Jugando, CelebraciónGol, Finalizado).
 */
export class EstadoPartido {
    constructor(nombreEstado) {
        if (new.target === EstadoPartido) {
            throw new TypeError("No se puede instanciar la clase abstracta EstadoPartido.");
        }
        this.nombreEstado = nombreEstado;
    }

    actualizar(partido, dt) {
        throw new Error("Debe implementar actualizar(partido, dt)");
    }
}
