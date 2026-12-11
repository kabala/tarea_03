import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonInput,
  IonTextarea,
  IonSelect,
  IonSelectOption,
  IonButton,
  NavController,
} from '@ionic/angular';
import { TareasService } from '../servicios/tareas.service';

@Component({
  selector: 'app-formulario',
  templateUrl: './formulario.page.html',
  imports: [
    FormsModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonInput,
    IonTextarea,
    IonSelect,
    IonSelectOption,
    IonButton,
  ],
})
export class FormularioPage implements OnInit {
  private route = inject(ActivatedRoute);
  private tareasService = inject(TareasService);
  private navCtrl = inject(NavController);

  idTarea: string | null = null;
  esEdicion = false;

  titulo = '';
  descripcion = '';
  estado: 'pendiente' | 'completada' = 'pendiente';

  async ngOnInit() {
    this.idTarea = this.route.snapshot.paramMap.get('id');

    if (this.idTarea) {
      this.esEdicion = true;
      const tarea = await this.tareasService.obtenerTareaPorId(this.idTarea);
      if (tarea) {
        this.titulo = tarea.titulo;
        this.descripcion = tarea.descripcion;
        this.estado = tarea.estado;
      } else {
        await this.tareasService.mostrarMensaje('La tarea no existe', 'danger');
        this.navCtrl.navigateBack('/home');
      }
    }
  }

  async guardar() {
    if (!this.titulo.trim()) {
      await this.tareasService.mostrarMensaje('El título es obligatorio', 'warning');
      return;
    }

    if (this.esEdicion && this.idTarea) {
      const ok = await this.tareasService.actualizarTarea({
        id: this.idTarea,
        titulo: this.titulo,
        descripcion: this.descripcion,
        estado: this.estado,
      });

      if (ok) {
        this.navCtrl.back();
      }
    } else {
      const ok = await this.tareasService.agregarTarea(
        this.titulo,
        this.descripcion,
        this.estado
      );

      if (ok) {
        this.navCtrl.navigateBack('/home');
      }
    }
  }
}
