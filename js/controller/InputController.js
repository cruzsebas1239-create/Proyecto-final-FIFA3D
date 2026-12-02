/**
 * CLASE DEL CONTROLADOR: InputController
 * Captura las entradas de teclado del usuario para mover jugadores, patear, pasar y cambiar táctica.
 */
export class InputController {
    constructor() {
        this.teclas = {};
        this.accionesPendientes = {
            patear: false,
            pasar: false,
            cambiarJugador: false,
            cambiarTactica: false
        };

        window.addEventListener('keydown', (e) => {
            const code = e.code;
            if (!this.teclas[code]) {
                if (code === 'Space') this.accionesPendientes.patear = true;
                if (code === 'KeyE') this.accionesPendientes.pasar = true;
                if (code === 'KeyQ') this.accionesPendientes.cambiarJugador = true;
                if (code === 'KeyT') this.accionesPendientes.cambiarTactica = true;
            }
            this.teclas[code] = true;
        });

        window.addEventListener('keyup', (e) => {
            this.teclas[e.code] = false;
        });
    }

    obtenerVectorDireccion() {
        let dx = 0;
        let dz = 0;
        if (this.teclas['KeyW'] || this.teclas['ArrowUp']) dz -= 1;
        if (this.teclas['KeyS'] || this.teclas['ArrowDown']) dz += 1;
        if (this.teclas['KeyA'] || this.teclas['ArrowLeft']) dx -= 1;
        if (this.teclas['KeyD'] || this.teclas['ArrowRight']) dx += 1;

        const mag = Math.sqrt(dx * dx + dz * dz);
        if (mag > 0) {
            return { x: dx / mag, z: dz / mag };
        }
        return { x: 0, z: 0 };
    }

    consumirAccion(nombreAccion) {
        if (this.accionesPendientes[nombreAccion]) {
            this.accionesPendientes[nombreAccion] = false;
            return true;
        }
        return false;
    }
}
