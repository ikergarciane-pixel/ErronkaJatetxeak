import { Component, inject, signal } from '@angular/core';
import { Jatetxeak } from '../../services/jatetxeak';
import { Jatetxea } from '../../interfaces/jatetxea';

@Component({
  selector: 'app-jatetxe-zerrenda',
  imports: [],
  templateUrl: './jatetxe-zerrenda.html',
  styleUrl: './jatetxe-zerrenda.css'
})
export class JatetxeZerrenda {

  private jatetxeakZerbitzua = inject(Jatetxeak);

  jatetxeak = signal<Jatetxea[]>([]);

  constructor() {
    this.jatetxeakZerbitzua.guztiak().subscribe({
      next: (datuak) => {
        this.jatetxeak.set(datuak);

        console.log('Jatetxe kopurua:', datuak.length);
        console.log('Jatetxeen zerrenda:', datuak);
      },
      error: (errorea) => {
        console.error('Errorea jatetxeak kargatzean:', errorea);
      }
    });
  }

}