import { WebGLRendererView } from './view/WebGLRendererView.js';
import { HUDView } from './view/HUDView.js';
import { GameController } from './controller/GameController.js';

/**
 * PUNTO DE ENTRADA DE LA APLICACIÓN MVC
 * Instancia las capas Vista y Controlador e inicia el motor WebGL.
 */
window.addEventListener('DOMContentLoaded', () => {
    const webGLView = new WebGLRendererView('webgl-container');
    const hudView = new HUDView();
    new GameController(webGLView, hudView);
});
