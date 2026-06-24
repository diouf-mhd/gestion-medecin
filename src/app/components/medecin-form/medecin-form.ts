import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MedecinService } from '../../services/medecin.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-medecin-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule], 
  templateUrl: './medecin-form.html',
  styleUrl: './medecin-form.css'
})
export class MedecinFormComponent implements OnInit, OnDestroy {
  medecinForm: FormGroup;
  isEditMode: boolean = false;
  private editSub!: Subscription;

  constructor(private fb: FormBuilder, private medecinService: MedecinService) {
    this.medecinForm = this.fb.group({
      matricule: ['', Validators.required],
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      sexe: ['', Validators.required],
      specialite: ['', Validators.required],
      telephone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      anneesExperience: [0, [Validators.required, Validators.min(0)]],
      disponibilite: ['', Validators.required]
    });
  }

  ngOnInit() {
    // CORRECTION : Vérification que 'medecin' existe avant de patcher
    this.editSub = this.medecinService.medecinAEditer.subscribe(medecin => {
      if (medecin) {
        this.isEditMode = true;
        this.medecinForm.patchValue(medecin);
        this.medecinForm.get('matricule')?.disable();
      } else {
        // Optionnel : s'assure que le mode édition est désactivé si la valeur est null
        this.isEditMode = false;
      }
    });
  }

  onSubmit() {
    if (this.medecinForm.valid) {
      const formData = this.medecinForm.getRawValue();

      if (this.isEditMode) {
        this.medecinService.updateMedecin(formData);
        this.isEditMode = false;
        this.medecinForm.get('matricule')?.enable();
      } else {
        this.medecinService.addMedecin(formData);
      }
      
      this.medecinForm.reset({ anneesExperience: 0, sexe: '', disponibilite: '' });
    }
  }

  onCancel() {
    this.isEditMode = false;
    this.medecinForm.reset({ anneesExperience: 0, sexe: '', disponibilite: '' });
    this.medecinForm.get('matricule')?.enable();
  }

  ngOnDestroy() {
    if (this.editSub) {
      this.editSub.unsubscribe();
    }
  }
}