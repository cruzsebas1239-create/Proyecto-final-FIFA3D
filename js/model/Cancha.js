import { ComponenteEstadio } from './ComponenteEstadio.js';

/**
 * CLASE DEL MODELO: Cancha
 * Define las dimensiones reglamentarias del terreno de juego.
 */
export class Cancha extends ComponenteEstadio {
    constructor(largo, ancho) {
        super("Terreno de Juego FIFA", 0, 0, 0);
        this.largo = largo;
        this.ancho = ancho;
    }

    obtenerDimensiones() {
        return { largo: this.largo, ancho: this.ancho };
    }
}
