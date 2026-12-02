/**
 * CLASE DEL MODELO: Vector3D
 * Representa coordenadas y magnitudes físicas en el espacio tridimensional.
 */
export class Vector3D {
    constructor(x = 0, y = 0, z = 0) {
        this.x = x;
        this.y = y;
        this.z = z;
    }

    establecer(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
    }

    distanciaA(otro) {
        const dx = this.x - otro.x;
        const dy = this.y - otro.y;
        const dz = this.z - otro.z;
        return Math.sqrt(dx * dx + dy * dy + dz * dz);
    }

    distanciaPlanaA(otro) {
        const dx = this.x - otro.x;
        const dz = this.z - otro.z;
        return Math.sqrt(dx * dx + dz * dz);
    }

    clonar() {
        return new Vector3D(this.x, this.y, this.z);
    }
}
