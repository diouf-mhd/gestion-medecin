import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MedecinFormComponent } from './components/medecin-form/medecin-form';
import { MedecinListComponent } from './components/medecin-list/medecin-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, MedecinFormComponent, MedecinListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  showSplash: boolean = true;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    setTimeout(() => {
      this.showSplash = false;
      this.cdr.detectChanges(); 
    }, 3000); 
  }
}