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

  // Testu bidezko bilaketa
  bilaketa = signal('');

  // Select-ean aukeratutako herria
  herriHautatua = signal('');

  // Uneko orria
  unekoOrria = signal(1);

  // Herrien zerrenda: errepikapenik gabe eta ordenatuta
  herriak = computed(() => {
    const herriMap = new Map<string, string>();

    for (const jatetxea of this.jatetxeak()) {
      const herria = (jatetxea.municipality ?? '').trim();

      if (herria !== '') {
        const gakoa = herria.toLocaleLowerCase('eu');

        if (!herriMap.has(gakoa)) {
          herriMap.set(gakoa, herria);
        }
      }
    }

    return Array.from(herriMap.values())
      .sort((a, b) => a.localeCompare(b, 'eu'));
  });

  // Iragazkiak aplikatu ondoren erakutsiko diren jatetxeak
  jatetxeFiltratuak = computed(() => {
    const testua = this.bilaketa().toLowerCase().trim();
    const herriHautatua = this.herriHautatua().toLocaleLowerCase('eu');

    return this.jatetxeak().filter(jatetxea => {
      const herria = (jatetxea.municipality ?? '').trim();

      const testuaBetetzenDu = herria.toLowerCase().includes(testua);

      const herriaBetetzenDu =
        herriHautatua === '' ||
        herria.toLocaleLowerCase('eu') === herriHautatua;

      return testuaBetetzenDu && herriaBetetzenDu;
    });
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

    // Iragazkia aldatzean, lehen orrira itzuli
    this.unekoOrria.set(1);
  }

  herriaAukeratu(herria: string): void {
    this.herriHautatua.set(herria);

    // Herria aldatzean, lehen orrira itzuli
    this.unekoOrria.set(1);
  }

}