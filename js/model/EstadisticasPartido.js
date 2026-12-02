/**
 * CLASE DEL MODELO: EstadisticasPartido
 * Registra métricas acumuladas durante el encuentro (tiros, pases, posesión).
 */
export class EstadisticasPartido {
    constructor() {
        this.tirosLocal = 0;
        this.tirosVisitante = 0;
        this.pasesLocal = 0;
        this.pasesVisitante = 0;
        this.tiempoPosesionLocal = 0;
        this.tiempoPosesionVisitante = 0;
    }

    registrarTiro(esLocal) {
        if (esLocal) this.tirosLocal++;
        else this.tirosVisitante++;
    }

    registrarPase(esLocal) {
        if (esLocal) this.pasesLocal++;
        else this.pasesVisitante++;
    }

    registrarPosesion(esLocal, dt) {
        if (esLocal) this.tiempoPosesionLocal += dt;
        else this.tiempoPosesionVisitante += dt;
    }

    obtenerPorcentajePosesionLocal() {
        const total = this.tiempoPosesionLocal + this.tiempoPosesionVisitante;
        if (total === 0) return 50;
        return Math.round((this.tiempoPosesionLocal / total) * 100);
    }
}
