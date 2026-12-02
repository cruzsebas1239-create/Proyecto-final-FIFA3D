# Diagrama de Clases - FIFA 3D WebGL (MVC)

```mermaid
classDiagram
    class EntidadJuego {
        <<abstract>>
        +id
        +posicion: Vector3D
        +velocidad: Vector3D
        +rotacionY
        +actualizar(dt)*
    }
    class Persona {
        <<abstract>>
        +nombre
        +velocidadMaxima
        +resistencia
        +moverHacia(x, z, dt, factor)
    }
    class ComponenteEstadio {
        <<abstract>>
        +nombre
        +posicion: Vector3D
        +obtenerDimensiones()*
    }
    class Jugador {
        +dorsal
        +posicionCampo
        +equipo
        +potenciaTiro
        +precisionPase
    }
    class Portero {
        +reflejos
        +intentarAtajar(balon)
    }
    class Arbitro {
        +tarjetasAmarillas
        +tarjetasRojas
    }
    class Balon {
        +radio
        +poseedor
        +impulsar(vx, vy, vz, jugador)
    }
    class Equipo {
        +codigo
        +nombre
        +jugadores
        +goles
        +estrategia: EstrategiaIA
    }
    class Partido {
        +equipoLocal
        +equipoVisitante
        +estadio
        +arbitro
        +balon
        +estadisticas
        +actualizar(dt)
    }
    class EstrategiaIA {
        <<abstract>>
        +nombre
        +calcularMovimiento()*
    }
    class EstrategiaOfensiva
    class EstrategiaDefensiva
    class GameController
    class WebGLRendererView
    class HUDView

    EntidadJuego <|-- Persona
    Persona <|-- Jugador
    Jugador <|-- Portero
    Persona <|-- Arbitro
    EntidadJuego <|-- Balon
    ComponenteEstadio <|-- Cancha
    ComponenteEstadio <|-- Arco
    ComponenteEstadio <|-- Estadio
    EstrategiaIA <|-- EstrategiaOfensiva
    EstrategiaIA <|-- EstrategiaDefensiva
    Partido --> Equipo
    Partido --> Balon
    Equipo --> EstrategiaIA
    GameController --> Partido
    GameController --> WebGLRendererView
    GameController --> HUDView
```
