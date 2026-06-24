import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { MedecinService } from '../../services/medecin.service';
import { Medecin } from '../../models/medecin';

@Component({
  selector: 'app-medecin-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './medecin-list.html'
})
export class MedecinListComponent {
  searchText: string = ''; 

  // Injection du service via le constructeur
  constructor(private medecinService: MedecinService) {}

  // Getter qui retourne la liste filtrée
  get medecinsFiltres(): Medecin[] {
    const liste = this.medecinService.getMedecins();
    
    if (!this.searchText.trim()) {
      return liste;
    }
    
    const recherche = this.searchText.toLowerCase().trim();
    return liste.filter(m => 
      m.nom.toLowerCase().includes(recherche) ||
      m.prenom.toLowerCase().includes(recherche) ||
      m.specialite.toLowerCase().includes(recherche) ||
      m.matricule.toLowerCase().includes(recherche)
    );
  }

  // Notifie le service qu'un médecin doit être édité
  onEdit(medecin: Medecin): void {
    this.medecinService.medecinAEditer.next(medecin);
  }

  // Suppression via le service
  onDelete(matricule: string): void {
    if (confirm('Voulez-vous vraiment supprimer ce médecin ?')) {
      this.medecinService.deleteMedecin(matricule);
    }
  }
}