====================================================================
PROYECTO: FIFA 3D WEBGL - ARQUITECTURA MVC
====================================================================

Estudiante: Diego Sebastian Cruz Suarez
Curso: Fundamentos de Diseño de Software
Nombre del juego: FIFA 3D WebGL

--------------------------------------------------------------------
PATRONES DE DISEÑO, CLASES ABSTRACTAS E INTERFACES
--------------------------------------------------------------------
1. Patrones de Diseño Empleados:
   - Singleton (GameConfigManager.js): Única instancia global con
     dimensiones reglamentarias del campo y parámetros físicos.
   - Observer (EventBus.js): Bus de eventos para desacoplar cambios
     de estado del Modelo (goles, cambio de jugador, táctica y fin
     de partido) hacia la Vista y el Controlador.
   - Factory Method (EntidadFactory.js): Construcción centralizada de
     equipos con alineación 4-3-3, porteros, árbitro, cancha, arcos
     y estadio.
   - Strategy (EstrategiaIA.js, EstrategiaOfensiva.js,
     EstrategiaDefensiva.js): Cambio dinámico de comportamiento
     táctico de los jugadores durante el partido.
   - State (EstadoPartido.js): Base abstracta para los estados del
     ciclo de vida del partido.

2. Clases Abstractas:
   - EntidadJuego.js: Clase base abstracta para entidades con posición,
     velocidad y rotación en el mundo 3D; exige actualizar(dt).
   - Persona.js: Clase base abstracta para actores humanos en el
     campo (jugadores, porteros y árbitro); define moverHacia().
   - ComponenteEstadio.js: Clase base abstracta para elementos del
     estadio (Cancha, Arco, Estadio); exige obtenerDimensiones().
   - EstrategiaIA.js: Clase base abstracta para estrategias tácticas;
     exige calcularMovimiento().
   - EstadoPartido.js: Clase base abstracta para estados del partido;
     exige actualizar(partido, dt).

3. Interfaces (Contratos / Métodos Requeridos en JavaScript):
   En JavaScript no existe la palabra clave nativa "interface", por lo
   que los contratos de interfaz se modelan mediante métodos
   obligatorios en las clases base abstractas (que lanzan Error si no
   se sobrescriben) y estructuras de métodos esperados:
   - Contrato actualizable (actualizar(dt)): implementado por
     Jugador, Portero, Arbitro, Balon, Partido y subclases de
     EstadoPartido.
   - Contrato de dimensión espacial (obtenerDimensiones()):
     implementado por Cancha, Arco y Estadio.
   - Contrato de estrategia de movimiento (calcularMovimiento(...)):
     implementado por EstrategiaOfensiva y EstrategiaDefensiva.
   - Contrato de bus de eventos (suscribir / publicar): expuesto por
     EventBus.

--------------------------------------------------------------------
CARPETA DE DIAGRAMAS (/diagramas/)
--------------------------------------------------------------------
Contiene los diagramas en formato PlantUML (.puml) y Mermaid (.mmd)
para casos de uso y clases:
- diagramas/diagrama_casos_de_uso.puml
- diagramas/diagrama_casos_de_uso.md
- diagramas/diagrama_clases_mvc.puml
- diagramas/diagrama_clases_mvc.md

--------------------------------------------------------------------
ESPECIFICACIONES GENERALES DEL PROYECTO
--------------------------------------------------------------------
- Paradigma: Programación Orientada a Objetos (POO) en JavaScript
  (módulos nativos ES6 con import/export, una clase por archivo).
- Arquitectura: Modelo - Vista - Controlador (MVC).
- Motor gráfico: WebGL renderizado mediante Three.js (cancha con
  franjas y líneas reglamentarias, arcos 3D con red, graderías,
  iluminación, sombras suaves, balón con rotación y física, 22
  jugadores, porteros y árbitro).
- Interfaz y HUD: Marcador en tiempo real, cronómetro (1T y 2T),
  indicador de jugador activo, táctica vigente, banner de gol y
  estadísticas finales de posesión, tiros y pases.

--------------------------------------------------------------------
ESTRUCTURA DE ARCHIVOS Y CLASES
--------------------------------------------------------------------
1. Capa Modelo (/js/model/) - 14 clases (1 archivo por clase):
   - Vector3D.js
   - EntidadJuego.js (Clase abstracta)
   - Persona.js (Clase abstracta)
   - ComponenteEstadio.js (Clase abstracta)
   - Jugador.js
   - Portero.js
   - Arbitro.js
   - Balon.js
   - Equipo.js
   - Cancha.js
   - Arco.js
   - Estadio.js
   - EstadisticasPartido.js
   - Partido.js

2. Capa Vista (/js/view/) - 2 clases (1 archivo por clase):
   - WebGLRendererView.js (Escena y renderizado 3D con WebGL/Three.js)
   - HUDView.js (Marcador, menús y estadísticas en DOM/CSS)

3. Capa Controlador (/js/controller/) - 5 clases (1 archivo por clase):
   - GameController.js (Bucle principal y coordinación del partido)
   - InputController.js (Entradas de teclado del usuario)
   - IAController.js (Movimiento y decisiones de jugadores IA)
   - FisicaColisionesController.js (Posesión, robos y atajadas)
   - AudioController.js (Efectos de sonido con Web Audio API)

4. Patrones de Diseño (/js/patterns/) - 7 archivos (5 patrones):
   - Singleton: GameConfigManager.js
   - Observer: EventBus.js
   - Factory Method: EntidadFactory.js
   - Strategy: EstrategiaIA.js (clase abstracta), EstrategiaOfensiva.js,
     EstrategiaDefensiva.js
   - State: EstadoPartido.js (clase abstracta)

--------------------------------------------------------------------
INSTRUCCIONES DE EJECUCIÓN LOCAL
--------------------------------------------------------------------
1. Descomprimir el archivo .zip.
2. Abrir la carpeta en un servidor local HTTP (requerido por los
   módulos ES6 y WebGL):
   - Con VS Code: Usar "Live Server" sobre index.html.
   - Con Python: Ejecutar "python -m http.server 8000" dentro de la
     carpeta y abrir http://localhost:8000 en el navegador.

Controles en partido:
- WASD o Flechas: Mover jugador activo
- Espacio: Patear / Tiro al arco
- E: Pase corto
- Q: Cambiar jugador activo
- T: Cambiar táctica (Ofensiva / Defensiva)
