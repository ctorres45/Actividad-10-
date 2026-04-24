# API REST RPG - Gestión de Personajes y Batallas

Descripción
Este proyecto consiste en el desarrollo de una API REST utilizando (Node.js) y (Express.js), la cual permite administrar personajes de un juego de rol (RPG) y simular batallas entre ellos según sus estadísticas.

Autor
Carlos Torres

Tecnologías utilizadas
- Node.js
- Express.js
- JavaScript
- Thunder Client
- GitHub

Funcionalidades
Gestión de personajes
- Crear personaje
- Listar personajes
- Buscar personaje por ID
- Actualizar personaje
- Eliminar personaje

Sistema de batalla
Permite enfrentar dos personajes utilizando sus estadísticas:
- Fuerza
- Agilidad
- Magia
- Conocimiento
El sistema calcula un puntaje total y determina el ganador.

Endpoints disponibles
| Método | Ruta            | Descripción             |
|--------|-----------------|-------------------------|
| GET    | /personajes     | Listar personajes       |
| GET    | /personajes/:id | Buscar personaje por ID |
| POST   | /personajes     | Crear personaje         |
| PUT    | /personajes/:id | Actualizar personaje    |
| DELETE | /personajes/:id | Eliminar personaje      |
| POST   | /batalla        | Simular batalla         |

Ejemplo crear personaje
```json
{
  "nombre": "Goku",
  "colorPiel": "Moreno",
  "raza": "Saiyajin",
  "fuerza": 15,
  "agilidad": 20,
  "magia": 10,
  "conocimiento": 12
}
