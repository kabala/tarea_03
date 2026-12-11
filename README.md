# Tarea 03 - Gestión de Tareas (Ionic + Angular + Preferences)

Aplicación sencilla de gestión de tareas desarrollada con **Ionic Angular Standalone** y **`@capacitor/preferences`**.

## Funcionalidades
- **Rutas y navegación**: Lista de tareas (`/home`), creación/edición (`/formulario`, `/formulario/:id`) y detalle (`/detalle/:id`) usando Angular Router y `NavController`.
- **CRUD completo**: Crear, leer, actualizar y eliminar tareas (`titulo`, `descripcion`, `estado`: pendiente o completada).
- **Almacenamiento local**: Servicio `TareasService` con `@capacitor/preferences`.
- **Interfaz Ionic**: `ion-list`, `ion-item`, `ion-button`, `ion-fab`, `ion-searchbar`, `ion-toast` y `ion-loading`.

## Ejecución
```bash
npm install
npm start
```
