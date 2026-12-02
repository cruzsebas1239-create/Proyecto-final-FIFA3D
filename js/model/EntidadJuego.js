import { Vector3D } from './Vector3D.js';

/**
 * CLASE ABSTRACTA DEL MODELO: EntidadJuego
 * Clase base abstracta para toda entidad dinámica con posición y velocidad en el mundo 3D.
 */
export class EntidadJuego {
    constructor(id, x = 0, y = 0, z = 0) {
        if (new.target === EntidadJuego) {
            throw new TypeError("No se puede instanciar la clase abstracta EntidadJuego.");
        }
        this.id = id;
        this.posicion = new Vector3D(x, y, z);
        this.velocidad = new Vector3D(0, 0, 0);
        this.rotacionY = 0;
    }

    actualizar(dt) {
        throw new Error("El método abstracto actualizar(dt) debe implementarse en la subclase.");
    }
}
