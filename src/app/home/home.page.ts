import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSearchbar,
  IonList,
  IonItem,
  IonLabel,
  IonBadge,
  IonFab,
  IonFabButton,
  IonIcon,
  NavController,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { add } from 'ionicons/icons';
import { Tarea, TareasService } from '../servicios/tareas.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonSearchbar,
    IonList,
    IonItem,
    IonLabel,
    IonBadge,
    IonFab,
    IonFabButton,
    IonIcon,
  ],
})
export class HomePage {
  private tareasService = inject(TareasService);
  private navCtrl = inject(NavController);

  tareas: Tarea[] = [];
  tareasFiltradas: Tarea[] = [];
  textoBusqueda = '';

  constructor() {
    addIcons({ add });
  }

  // Se ejecuta cada vez que entramos o regresamos a la pantalla de inicio
  async ionViewWillEnter() {
    await this.cargarTareas();
  }

  async cargarTareas() {
    this.tareas = await this.tareasService.obtenerTareas();
    this.filtrarTareas();
  }

  filtrarTareas() {
    const filtro = this.textoBusqueda.trim().toLowerCase();
    if (!filtro) {
      this.tareasFiltradas = [...this.tareas];
      return;
    }

    this.tareasFiltradas = this.tareas.filter(
      (t) =>
        t.titulo.toLowerCase().includes(filtro) ||
        t.descripcion.toLowerCase().includes(filtro)
    );
  }

  // Navegación con NavController hacia la página de creación
  irANuevaTarea() {
    this.navCtrl.navigateForward('/formulario');
  }

  // Navegación con NavController hacia los detalles de la tarea
  verDetalle(id: string) {
    this.navCtrl.navigateForward(`/detalle/${id}`);
  }
}
