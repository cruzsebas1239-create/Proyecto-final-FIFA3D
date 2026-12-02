/**
 * PATRÓN DE DISEÑO: SINGLETON
 * Garantiza una única instancia global de configuración del juego y dimensiones del campo.
 */
export class GameConfigManager {
    static #instancia = null;

    constructor() {
        if (GameConfigManager.#instancia) {
            return GameConfigManager.#instancia;
        }
        this.anchoCancha = 68;
        this.largoCancha = 105;
        this.anchoArco = 7.32;
        this.altoArco = 2.44;
        this.duracionTiempoSegundos = 60; // 1 minuto por tiempo para demostración ágil
        this.gravedad = 9.81;
        this.friccionCesped = 0.985;
        GameConfigManager.#instancia = this;
    }

    static obtenerInstancia() {
        if (!GameConfigManager.#instancia) {
            GameConfigManager.#instancia = new GameConfigManager();
        }
        return GameConfigManager.#instancia;
    }
}
