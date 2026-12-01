import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonTitle,
  IonToolbar,
  IonIcon,
  IonFooter,
  IonButtons,
  IonButton,
  IonMenuButton,
  IonFabButton,
  IonFab,
  IonContent,
  IonCardContent,
  IonCard,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { mapOutline, gridOutline, add, bodyOutline, carOutline, pencil, pin, timeOutline } from 'ionicons/icons';

@Component({
  selector: 'app-timetable',
  templateUrl: './timetable.page.html',
  styleUrls: ['./timetable.page.scss'],
  imports: [
    IonCard,
    IonCardContent,
    IonContent,
    IonFab,
    IonFabButton,
    IonButton,
    IonButtons,
    IonFooter,
    IonIcon,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonMenuButton,
  ],
})
export class TimetablePage {
  constructor() {
    addIcons({ mapOutline, gridOutline, timeOutline, bodyOutline, pin, carOutline, pencil, add });
  }
}
