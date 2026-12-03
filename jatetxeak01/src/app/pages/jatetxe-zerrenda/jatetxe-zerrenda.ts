import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';

import { Jatetxeak } from '../../services/jatetxeak';
import { Jatetxea } from '../../interfaces/jatetxea';

@Component({
  selector: 'app-jatetxe-zerrenda',
  imports: [RouterLink, NgxPaginationModule],
  templateUrl: './jatetxe-zerrenda.html',
  styleUrl: './jatetxe-zerrenda.css'
})
export class JatetxeZerrenda {

  private jatetxeakZerbitzua = inject(Jatetxeak);

  // Jatetxe guztiak
  jatetxeak = signal<Jatetxea[]>([]);

  // Bilaketa-testua
  bilaketa = signal('');

  // Uneko orria
  unekoOrria = signal(1);

  // Jatetxe iragaziak
  jatetxeFiltratuak = computed(() => {
    const testua = this.bilaketa().toLowerCase().trim();

    return this.jatetxeak().filter(jatetxea =>
      (jatetxea.municipality ?? '').toLowerCase().includes(testua)
    );
  });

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

  bilatu(testua: string): void {
    this.bilaketa.set(testua);

    // Bilaketa berri batean lehen orrira itzuli
    this.unekoOrria.set(1);
  }

}