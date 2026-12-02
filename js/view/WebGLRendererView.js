import * as THREE from 'three';
import { GameConfigManager } from '../patterns/GameConfigManager.js';

/**
 * CLASE DE LA VISTA (WEBGL): WebGLRendererView
 * Renderiza el estadio 3D, el césped texturizado, los arcos, iluminación, sombras,
 * los 22 jugadores articulados, el árbitro y el balón mediante WebGL (Three.js).
 */
export class WebGLRendererView {
    constructor(contenedorId) {
        this.contenedor = document.getElementById(contenedorId);
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x090d16);
        this.scene.fog = new THREE.FogExp2(0x090d16, 0.0045);

        this.camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 500);
        this.camera.position.set(0, 48, 62);
        this.camera.lookAt(0, 0, 0);

        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.contenedor.appendChild(this.renderer.domElement);

        this.meshesJugadores = new Map();
        this.meshBalon = null;
        this.meshArbitro = null;
        this.aroSeleccion = null;

        this.configurarLuces();
        this.construirEstadio();
        this.construirBalon();

        window.addEventListener('resize', () => this.alRedimensionar());
    }

    configurarLuces() {
        const luzAmbiental = new THREE.AmbientLight(0xffffff, 0.55);
        this.scene.add(luzAmbiental);

        const reflectores = [
            [-55, 45, -40],
            [55, 45, -40],
            [-55, 45, 40],
            [55, 45, 40]
        ];

        reflectores.forEach((pos, idx) => {
            const luz = new THREE.DirectionalLight(0xfffbeb, idx === 0 ? 1.1 : 0.45);
            luz.position.set(pos[0], pos[1], pos[2]);
            if (idx === 0) {
                luz.castShadow = true;
                luz.shadow.mapSize.width = 2048;
                luz.shadow.mapSize.height = 2048;
                luz.shadow.camera.near = 10;
                luz.shadow.camera.far = 160;
                const d = 65;
                luz.shadow.camera.left = -d;
                luz.shadow.camera.right = d;
                luz.shadow.camera.top = d;
                luz.shadow.camera.bottom = -d;
            }
            this.scene.add(luz);
        });
    }

    crearTexturaCesped() {
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');

        // Franjas de césped alternadas
        const numFranjas = 14;
        const anchoFranja = canvas.width / numFranjas;
        for (let i = 0; i < numFranjas; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#15803d' : '#16a34a';
            ctx.fillRect(i * anchoFranja, 0, anchoFranja, canvas.height);
        }

        // Líneas blancas reglamentarias
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.lineWidth = 4;
        const margen = 24;
        ctx.strokeRect(margen, margen, canvas.width - margen * 2, canvas.height - margen * 2);

        // Línea de medio campo y círculo central
        ctx.beginPath();
        ctx.moveTo(canvas.width / 2, margen);
        ctx.lineTo(canvas.width / 2, canvas.height - margen);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(canvas.width / 2, canvas.height / 2, 65, 0, Math.PI * 2);
        ctx.stroke();

        // Áreas grandes
        ctx.strokeRect(margen, canvas.height / 2 - 110, 120, 220);
        ctx.strokeRect(canvas.width - margen - 120, canvas.height / 2 - 110, 120, 220);

        const textura = new THREE.CanvasTexture(canvas);
        textura.anisotropy = 8;
        return textura;
    }

    construirEstadio() {
        const config = GameConfigManager.obtenerInstancia();

        // Césped
        const geoCesped = new THREE.PlaneGeometry(config.largoCancha + 6, config.anchoCancha + 6);
        const matCesped = new THREE.MeshStandardMaterial({
            map: this.crearTexturaCesped(),
            roughness: 0.85
        });
        const cesped = new THREE.Mesh(geoCesped, matCesped);
        cesped.rotation.x = -Math.PI / 2;
        cesped.receiveShadow = true;
        this.scene.add(cesped);

        // Graderías perimetrales
        const matGrada = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9 });
        const gradaNorte = new THREE.Mesh(new THREE.BoxGeometry(125, 14, 16), matGrada);
        gradaNorte.position.set(0, 7, -48);
        this.scene.add(gradaNorte);

        const gradaSur = new THREE.Mesh(new THREE.BoxGeometry(125, 14, 16), matGrada);
        gradaSur.position.set(0, 7, 48);
        this.scene.add(gradaSur);

        // Arcos 3D
        this.crearArco3D(-config.largoCancha / 2, config.anchoArco, config.altoArco);
        this.crearArco3D(config.largoCancha / 2, config.anchoArco, config.altoArco);
    }

    crearArco3D(posX, ancho, alto) {
        const grupoArco = new THREE.Group();
        const matPoste = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.3, roughness: 0.2 });
        const radioPoste = 0.12;

        const posteIzq = new THREE.Mesh(new THREE.CylinderGeometry(radioPoste, radioPoste, alto), matPoste);
        posteIzq.position.set(0, alto / 2, -ancho / 2);

        const posteDer = new THREE.Mesh(new THREE.CylinderGeometry(radioPoste, radioPoste, alto), matPoste);
        posteDer.position.set(0, alto / 2, ancho / 2);

        const travesano = new THREE.Mesh(new THREE.CylinderGeometry(radioPoste, radioPoste, ancho), matPoste);
        travesano.rotation.x = Math.PI / 2;
        travesano.position.set(0, alto, 0);

        // Red translúcida
        const matRed = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, wireframe: true, transparent: true, opacity: 0.35 });
        const cajaRed = new THREE.Mesh(new THREE.BoxGeometry(2.0, alto, ancho), matRed);
        cajaRed.position.set(posX < 0 ? -1.0 : 1.0, alto / 2, 0);

        grupoArco.add(posteIzq, posteDer, travesano, cajaRed);
        grupoArco.position.set(posX, 0, 0);
        this.scene.add(grupoArco);
    }

    construirBalon() {
        const geo = new THREE.SphereGeometry(0.28, 20, 20);
        const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
        this.meshBalon = new THREE.Mesh(geo, mat);
        this.meshBalon.castShadow = true;
        this.scene.add(this.meshBalon);

        // Aro indicador de jugador controlado
        const geoAro = new THREE.RingGeometry(0.7, 0.95, 24);
        const matAro = new THREE.MeshBasicMaterial({ color: 0x22c55e, side: THREE.DoubleSide });
        this.aroSeleccion = new THREE.Mesh(geoAro, matAro);
        this.aroSeleccion.rotation.x = -Math.PI / 2;
        this.aroSeleccion.position.y = 0.05;
        this.scene.add(this.aroSeleccion);
    }

    crearMeshPersona(colorCamiseta, colorPantalon) {
        const grupo = new THREE.Group();

        // Torso
        const torso = new THREE.Mesh(
            new THREE.CylinderGeometry(0.35, 0.32, 0.95, 12),
            new THREE.MeshStandardMaterial({ color: colorCamiseta })
        );
        torso.position.y = 1.15;
        torso.castShadow = true;

        // Pantaloneta
        const shortMesh = new THREE.Mesh(
            new THREE.CylinderGeometry(0.33, 0.34, 0.45, 12),
            new THREE.MeshStandardMaterial({ color: colorPantalon })
        );
        shortMesh.position.y = 0.55;
        shortMesh.castShadow = true;

        // Cabeza
        const cabeza = new THREE.Mesh(
            new THREE.SphereGeometry(0.24, 14, 14),
            new THREE.MeshStandardMaterial({ color: 0xf1c27d })
        );
        cabeza.position.y = 1.85;
        cabeza.castShadow = true;

        grupo.add(torso, shortMesh, cabeza);
        this.scene.add(grupo);
        return grupo;
    }

    inicializarEntidadesPartido(partido) {
        // Limpiar meshes anteriores si existen
        this.meshesJugadores.forEach(mesh => this.scene.remove(mesh));
        this.meshesJugadores.clear();
        if (this.meshArbitro) this.scene.remove(this.meshArbitro);

        const registrarEquipo = (equipo) => {
            for (const j of equipo.jugadores) {
                const colorCamiseta = j.posicionCampo === "PORTERO" ? 0x9333ea : equipo.colorPrimario;
                const mesh = this.crearMeshPersona(colorCamiseta, equipo.colorSecundario);
                this.meshesJugadores.set(j.id, mesh);
            }
        };

        registrarEquipo(partido.equipoLocal);
        registrarEquipo(partido.equipoVisitante);

        // Árbitro de negro
        this.meshArbitro = this.crearMeshPersona(0x111827, 0x111827);
    }

    renderizar(partido) {
        if (!partido) {
            this.renderer.render(this.scene, this.camera);
            return;
        }

        // Sincronizar balón
        this.meshBalon.position.set(partido.balon.posicion.x, partido.balon.posicion.y, partido.balon.posicion.z);
        this.meshBalon.rotation.z -= partido.balon.velocidad.x * 0.05;
        this.meshBalon.rotation.x += partido.balon.velocidad.z * 0.05;

        // Sincronizar jugadores
        const actualizarEquipo = (equipo) => {
            for (const j of equipo.jugadores) {
                const mesh = this.meshesJugadores.get(j.id);
                if (mesh) {
                    mesh.position.set(j.posicion.x, 0, j.posicion.z);
                    mesh.rotation.y = j.rotacionY;
                }
            }
        };
        actualizarEquipo(partido.equipoLocal);
        actualizarEquipo(partido.equipoVisitante);

        // Sincronizar árbitro
        if (this.meshArbitro) {
            this.meshArbitro.position.set(partido.arbitro.posicion.x, 0, partido.arbitro.posicion.z);
            this.meshArbitro.rotation.y = partido.arbitro.rotacionY;
        }

        // Aro de selección sobre jugador activo
        if (partido.jugadorActivo) {
            this.aroSeleccion.position.x = partido.jugadorActivo.posicion.x;
            this.aroSeleccion.position.z = partido.jugadorActivo.posicion.z;
        }

        // Cámara dinámica de transmisión TV que sigue el balón suavemente
        const targetCamX = partido.balon.posicion.x * 0.55;
        const targetCamZ = 56 + partido.balon.posicion.z * 0.35;
        this.camera.position.x += (targetCamX - this.camera.position.x) * 0.06;
        this.camera.position.z += (targetCamZ - this.camera.position.z) * 0.06;
        this.camera.lookAt(partido.balon.posicion.x * 0.65, 0, partido.balon.posicion.z * 0.4);

        this.renderer.render(this.scene, this.camera);
    }

    alRedimensionar() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
}
