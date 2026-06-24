import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MedecinService {
  private medecins: any[] = [];

  constructor() {
    // Charge les données au démarrage
    const saved = localStorage.getItem('medecins');
    this.medecins = saved ? JSON.parse(saved) : [];
  }

  getMedecins() {
    return this.medecins;
  }

  addMedecin(medecin: any) {
    this.medecins.push(medecin);
    this.save();
  }

  deleteMedecin(index: number) {
    this.medecins.splice(index, 1);
    this.save();
  }

  private save() {
    localStorage.setItem('medecins', JSON.stringify(this.medecins));
  }
}