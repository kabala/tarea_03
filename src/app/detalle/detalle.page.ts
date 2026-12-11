import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonBadge,
  IonButton,
  NavController,
} from '@ionic/angular';
import { Tarea, TareasService } from '../servicios/tareas.service';

@Component({
  selector: 'app-detalle',
  templateUrl: './detalle.page.html',
  styleUrls: ['./detalle.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonBadge,
    IonButton,
  ],
})
export class DetallePage {
  private route = inject(ActivatedRoute);
  private tareasService = inject(TareasService);
  private navCtrl = inject(NavController);

  tarea: Tarea | null = null;

  async ionViewWillEnter() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.volverALista();
      return;
    }

    this.tarea = await this.tareasService.obtenerTareaPorId(id);
    if (!this.tarea) {
      await this.tareasService.mostrarMensaje('No se encontró la tarea', 'danger');
      this.volverALista();
    }
  }

  async cambiarEstado() {
    if (!this.tarea) return;

    const nuevoEstado: 'pendiente' | 'completada' =
      this.tarea.estado === 'pendiente' ? 'completada' : 'pendiente';

    const actualizada: Tarea = {
      ...this.tarea,
      estado: nuevoEstado,
    };

    const ok = await this.tareasService.actualizarTarea(actualizada);
    if (ok) {
      this.tarea = actualizada;
    }
  }

  editarTarea() {
    if (!this.tarea) return;
    this.navCtrl.navigateForward(`/formulario/${this.tarea.id}`);
  }

  async eliminarTarea() {
    if (!this.tarea) return;

    const ok = await this.tareasService.eliminarTarea(this.tarea.id);
    if (ok) {
      this.volverALista();
    }
  }

  // Regresar a la lista de tareas usando NavController
  volverALista() {
    this.navCtrl.navigateBack('/home');
  }
}
