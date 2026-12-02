import { Vector3D } from './Vector3D.js';

/**
 * CLASE ABSTRACTA DEL MODELO: ComponenteEstadio
 * Representa elementos estructurales estáticos del escenario deportivo.
 */
export class ComponenteEstadio {
    constructor(nombre, x, y, z) {
        if (new.target === ComponenteEstadio) {
            throw new TypeError("No se puede instanciar la clase abstracta ComponenteEstadio.");
        }
        this.nombre = nombre;
        this.posicion = new Vector3D(x, y, z);
    }

    obtenerDimensiones() {
        throw new Error("Debe implementar obtenerDimensiones().");
    }
}
