/**
 * PATRÓN DE DISEÑO: OBSERVER (Bus de Eventos)
 * Permite desacoplar el Modelo de la Vista y los Controladores mediante suscripción a eventos.
 */
export class EventBus {
    static #instancia = null;

    constructor() {
        if (EventBus.#instancia) {
            return EventBus.#instancia;
        }
        this.suscriptores = new Map();
        EventBus.#instancia = this;
    }

    static obtenerInstancia() {
        if (!EventBus.#instancia) {
            EventBus.#instancia = new EventBus();
        }
        return EventBus.#instancia;
    }

    suscribir(evento, callback) {
        if (!this.suscriptores.has(evento)) {
            this.suscriptores.set(evento, []);
        }
        this.suscriptores.get(evento).push(callback);
    }

    publicar(evento, datos = {}) {
        if (this.suscriptores.has(evento)) {
            for (const callback of this.suscriptores.get(evento)) {
                callback(datos);
            }
        }
    }
}
