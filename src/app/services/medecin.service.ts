import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs'; // 1. Utiliser BehaviorSubject
import { Medecin } from '../models/medecin';

@Injectable({ providedIn: 'root' })
export class MedecinService {
  private storageKey = 'db_medecins';
  private medecins: Medecin[] = [];

  // 2. Initialiser avec 'null' pour indiquer qu'aucun médecin n'est sélectionné au départ
  medecinAEditer = new BehaviorSubject<Medecin | null>(null);

  constructor() {
    // Charge les données du navigateur si elles existent
    const dataSaved = localStorage.getItem(this.storageKey);
    if (dataSaved) {
      this.medecins = JSON.parse(dataSaved);
    }
  }

  // Sauvegarde l'état actuel
  private saveToStorage() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.medecins));
  }

  getMedecins(): Medecin[] {
    return this.medecins;
  }

  addMedecin(medecin: Medecin) {
    this.medecins.push(medecin);
    this.saveToStorage();
  }

  deleteMedecin(matricule: string) {
    this.medecins = this.medecins.filter(m => m.matricule !== matricule);
    this.saveToStorage();
  }

  updateMedecin(medecinModifie: Medecin) {
    const index = this.medecins.findIndex(m => m.matricule === medecinModifie.matricule);
    if (index !== -1) {
      this.medecins[index] = medecinModifie;
      this.saveToStorage();
    }
  }
}