# Diagrama de Casos de Uso - FIFA 3D WebGL

```mermaid
flowchart LR
    Usuario([Jugador / Usuario])
    IA([Sistema / IA])

    subgraph FIFA_3D_WebGL["FIFA 3D WebGL (Arquitectura MVC)"]
        UC1([Seleccionar equipos y configurar partido])
        UC2([Iniciar partido - 1T / 2T])
        UC3([Mover jugador activo])
        UC4([Realizar pase corto])
        UC5([Patear / Tirar al arco])
        UC6([Cambiar jugador activo])
        UC7([Cambiar estrategia táctica])
        UC8([Controlar movimiento y tiros de IA])
        UC9([Resolver colisiones, posesión y atajadas])
        UC10([Detectar gol y actualizar marcador])
        UC11([Consultar estadísticas finales])
    end

    Usuario --> UC1
    Usuario --> UC2
    Usuario --> UC3
    Usuario --> UC4
    Usuario --> UC5
    Usuario --> UC6
    Usuario --> UC7
    Usuario --> UC11

    IA --> UC8
    IA --> UC9
    IA --> UC10
```
