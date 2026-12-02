import { ComponenteEstadio } from './ComponenteEstadio.js';

/**
 * CLASE DEL MODELO: Estadio
 * Contenedor estructural que agrupa la cancha y ambos arcos.
 */
export class Estadio extends ComponenteEstadio {
    constructor(nombre, cancha, arcoLocal, arcoVisitante) {
        super(nombre, 0, 0, 0);
        this.cancha = cancha;
        this.arcoLocal = arcoLocal;
        this.arcoVisitante = arcoVisitante;
        this.capacidadEspectadores = 45000;
    }

    obtenerDimensiones() {
        return this.cancha.obtenerDimensiones();
    }
}
