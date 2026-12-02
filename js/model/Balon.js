import { EntidadJuego } from './EntidadJuego.js';
import { GameConfigManager } from '../patterns/GameConfigManager.js';

/**
 * CLASE DEL MODELO: Balon
 * Modela la física del esférico (velocidad, gravedad, rebote y fricción sobre el césped).
 */
export class Balon extends EntidadJuego {
    constructor() {
        super("balon_oficial", 0, 0.22, 0);
        this.radio = 0.22;
        this.ultimoToque = null;
        this.poseedor = null;
    }

    reiniciarCentro() {
        this.posicion.establecer(0, this.radio, 0);
        this.velocidad.establecer(0, 0, 0);
        this.poseedor = null;
    }

    impulsar(vx, vy, vz, jugador) {
        this.poseedor = null;
        this.ultimoToque = jugador;
        this.velocidad.establecer(vx, vy, vz);
    }

    actualizar(dt) {
        const config = GameConfigManager.obtenerInstancia();

        if (this.poseedor) {
            const adelanteX = Math.sin(this.poseedor.rotacionY) * 0.75;
            const adelanteZ = Math.cos(this.poseedor.rotacionY) * 0.75;
            this.posicion.x = this.poseedor.posicion.x + adelanteX;
            this.posicion.z = this.poseedor.posicion.z + adelanteZ;
            this.posicion.y = this.radio;
            this.velocidad.establecer(this.poseedor.velocidad.x, 0, this.poseedor.velocidad.z);
            return;
        }

        // Integración de movimiento
        this.posicion.x += this.velocidad.x * dt;
        this.posicion.y += this.velocidad.y * dt;
        this.posicion.z += this.velocidad.z * dt;

        // Gravedad y rebote en el suelo
        if (this.posicion.y > this.radio) {
            this.velocidad.y -= config.gravedad * dt;
        } else {
            this.posicion.y = this.radio;
            if (Math.abs(this.velocidad.y) > 1.2) {
                this.velocidad.y = -this.velocidad.y * 0.55;
            } else {
                this.velocidad.y = 0;
            }
            // Fricción del césped
            this.velocidad.x *= config.friccionCesped;
            this.velocidad.z *= config.friccionCesped;
        }

        // Rebote en bandas laterales (Z)
        const limiteZ = config.anchoCancha / 2;
        if (Math.abs(this.posicion.z) > limiteZ) {
            this.posicion.z = Math.sign(this.posicion.z) * limiteZ;
            this.velocidad.z *= -0.7;
        }

        // Rebote en líneas de fondo (X) fuera del arco
        const limiteX = config.largoCancha / 2;
        if (Math.abs(this.posicion.x) > limiteX && Math.abs(this.posicion.z) > config.anchoArco / 2) {
            this.posicion.x = Math.sign(this.posicion.x) * limiteX;
            this.velocidad.x *= -0.7;
        }
    }
}
