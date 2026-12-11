import { Injectable, inject } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { LoadingController, ToastController } from '@ionic/angular';

export interface Tarea {
  id: string;
  titulo: string;
  descripcion: string;
  estado: 'pendiente' | 'completada';
}

@Injectable({
  providedIn: 'root',
})
export class TareasService {
  private loadingCtrl = inject(LoadingController);
  private toastCtrl = inject(ToastController);
  private claveStorage = 'lista_tareas';

  // Muestra un ion-toast de éxito o error
  async mostrarMensaje(texto: string, color: 'success' | 'danger' | 'warning' = 'success') {
    const toast = await this.toastCtrl.create({
      message: texto,
      duration: 2000,
      position: 'bottom',
      color: color,
    });
    await toast.present();
  }

  // Muestra un ion-loading mientras se realiza una operación en Preferences
  private async crearCargando(mensaje: string) {
    const loading = await this.loadingCtrl.create({
      message: mensaje,
    });
    await loading.present();
    return loading;
  }

  // Pequeña pausa para que el indicador de carga sea apreciable
  private esperar(ms = 250) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  // LEER todas las tareas
  async obtenerTareas(): Promise<Tarea[]> {
    const loading = await this.crearCargando('Cargando tareas...');
    try {
      await this.esperar();
      const { value } = await Preferences.get({ key: this.claveStorage });
      return value ? (JSON.parse(value) as Tarea[]) : [];
    } catch {
      await this.mostrarMensaje('Error al cargar las tareas', 'danger');
      return [];
    } finally {
      await loading.dismiss();
    }
  }

  // LEER una tarea por su ID
  async obtenerTareaPorId(id: string): Promise<Tarea | null> {
    const tareas = await this.obtenerTareas();
    const encontrada = tareas.find((t) => t.id === id);
    return encontrada ?? null;
  }

  // CREAR una nueva tarea
  async agregarTarea(
    titulo: string,
    descripcion: string,
    estado: 'pendiente' | 'completada'
  ): Promise<boolean> {
    const loading = await this.crearCargando('Guardando tarea...');
    try {
      await this.esperar();
      const { value } = await Preferences.get({ key: this.claveStorage });
      const tareas: Tarea[] = value ? JSON.parse(value) : [];

      const nuevaTarea: Tarea = {
        id: Date.now().toString(),
        titulo: titulo.trim(),
        descripcion: descripcion.trim(),
        estado: estado,
      };

      tareas.push(nuevaTarea);
      await Preferences.set({
        key: this.claveStorage,
        value: JSON.stringify(tareas),
      });

      await loading.dismiss();
      await this.mostrarMensaje('Tarea creada con éxito', 'success');
      return true;
    } catch {
      await loading.dismiss();
      await this.mostrarMensaje('Error al guardar la tarea', 'danger');
      return false;
    }
  }

  // ACTUALIZAR una tarea existente
  async actualizarTarea(tareaActualizada: Tarea): Promise<boolean> {
    const loading = await this.crearCargando('Actualizando tarea...');
    try {
      await this.esperar();
      const { value } = await Preferences.get({ key: this.claveStorage });
      const tareas: Tarea[] = value ? JSON.parse(value) : [];

      const indice = tareas.findIndex((t) => t.id === tareaActualizada.id);
      if (indice === -1) {
        await loading.dismiss();
        await this.mostrarMensaje('No se encontró la tarea', 'danger');
        return false;
      }

      tareas[indice] = {
        ...tareaActualizada,
        titulo: tareaActualizada.titulo.trim(),
        descripcion: tareaActualizada.descripcion.trim(),
      };

      await Preferences.set({
        key: this.claveStorage,
        value: JSON.stringify(tareas),
      });

      await loading.dismiss();
      await this.mostrarMensaje('Tarea actualizada con éxito', 'success');
      return true;
    } catch {
      await loading.dismiss();
      await this.mostrarMensaje('Error al actualizar la tarea', 'danger');
      return false;
    }
  }

  // ELIMINAR una tarea por su ID
  async eliminarTarea(id: string): Promise<boolean> {
    const loading = await this.crearCargando('Eliminando tarea...');
    try {
      await this.esperar();
      const { value } = await Preferences.get({ key: this.claveStorage });
      const tareas: Tarea[] = value ? JSON.parse(value) : [];

      const nuevasTareas = tareas.filter((t) => t.id !== id);
      await Preferences.set({
        key: this.claveStorage,
        value: JSON.stringify(nuevasTareas),
      });

      await loading.dismiss();
      await this.mostrarMensaje('Tarea eliminada correctamente', 'success');
      return true;
    } catch {
      await loading.dismiss();
      await this.mostrarMensaje('Error al eliminar la tarea', 'danger');
      return false;
    }
  }
}
