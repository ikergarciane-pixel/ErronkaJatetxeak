import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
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
  private router = inject(Router);

  // Jatetxe guztiak
  jatetxeak = signal<Jatetxea[]>([]);

  // Iragazkiak
  bilaketa = signal('');
  lurraldeHautatua = signal('');
  herriHautatua = signal('');

  // Uneko orria
  unekoOrria = signal(1);

  // Ausazko jatetxerik aukeratu ezin denean erakusteko mezua
  ausazkoMezua = signal('');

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

  // Lurraldearen izen desberdinak izen bakarrera egokitu
  normalizatuLurraldea(lurraldea: string): string {
    const testua = lurraldea.toLowerCase().trim();

    if (testua.includes('bizkaia')) {
      return 'Bizkaia';
    }

    if (testua.includes('gipuzkoa')) {
      return 'Gipuzkoa';
    }

    if (testua.includes('araba') || testua.includes('álava')) {
      return 'Araba/Álava';
    }

    return '';
  }

  // Lurraldeak: errepikapenik gabe eta ordenatuta
  lurraldeak = computed(() => {
    const lurraldeZerrenda = this.jatetxeak()
      .map(jatetxea =>
        this.normalizatuLurraldea(jatetxea.territory ?? '')
      )
      .filter(lurraldea => lurraldea !== '');

    return [...new Set(lurraldeZerrenda)]
      .sort((a, b) => a.localeCompare(b, 'eu'));
  });

  // Aukeratutako lurraldeko herriak
  herriak = computed(() => {
    const herriMap = new Map<string, string>();
    const lurraldea = this.lurraldeHautatua();

    for (const jatetxea of this.jatetxeak()) {
      const jatetxearenLurraldea = this.normalizatuLurraldea(
        jatetxea.territory ?? ''
      );

      const lurraldeaBetetzenDu =
        lurraldea === '' || jatetxearenLurraldea === lurraldea;

      if (lurraldeaBetetzenDu) {
        const herria = (jatetxea.municipality ?? '').trim();

        if (herria !== '') {
          const gakoa = herria.toLocaleLowerCase('eu');

          if (!herriMap.has(gakoa)) {
            herriMap.set(gakoa, herria);
          }
        }
      }
    }

    return Array.from(herriMap.values())
      .sort((a, b) => a.localeCompare(b, 'eu'));
  });

  // Taulako hiru iragazkiak aplikatu
  jatetxeFiltratuak = computed(() => {
    const testua = this.bilaketa().toLowerCase().trim();
    const lurraldea = this.lurraldeHautatua();
    const herria = this.herriHautatua().toLocaleLowerCase('eu');

    return this.jatetxeak().filter(jatetxea => {
      const jatetxearenHerria = (jatetxea.municipality ?? '').trim();

      const jatetxearenLurraldea = this.normalizatuLurraldea(
        jatetxea.territory ?? ''
      );

      const testuaBetetzenDu = jatetxearenHerria
        .toLowerCase()
        .includes(testua);

      const lurraldeaBetetzenDu =
        lurraldea === '' || jatetxearenLurraldea === lurraldea;

      const herriaBetetzenDu =
        herria === '' ||
        jatetxearenHerria.toLocaleLowerCase('eu') === herria;

      return testuaBetetzenDu &&
        lurraldeaBetetzenDu &&
        herriaBetetzenDu;
    });
  });

  bilatu(testua: string): void {
    this.bilaketa.set(testua);
    this.unekoOrria.set(1);
  }

  lurraldeaAukeratu(lurraldea: string): void {
    this.lurraldeHautatua.set(lurraldea);

    // Lurraldea aldatzean aurreko herria hustu
    this.herriHautatua.set('');

    // Mezu zaharra kendu
    this.ausazkoMezua.set('');

    // Lehen orrira itzuli
    this.unekoOrria.set(1);
  }

  herriaAukeratu(herria: string): void {
    this.herriHautatua.set(herria);
    this.unekoOrria.set(1);
  }

  ausazkoJatetxea(): void {
    const lurraldea = this.lurraldeHautatua();

    // Lurraldea aukeratuta badago, bertako jatetxeak bakarrik.
    // Bestela, jatetxe guztiak.
    const aukerak = this.jatetxeak().filter(jatetxea => {
      const jatetxearenLurraldea = this.normalizatuLurraldea(
        jatetxea.territory ?? ''
      );

      return lurraldea === '' || jatetxearenLurraldea === lurraldea;
    });

    // Ezin da ausazko elementurik aukeratu zerrenda hutsik badago.
    if (aukerak.length === 0) {
      this.ausazkoMezua.set('Ez dago jatetxerik aukeratzeko.');
      return;
    }

    this.ausazkoMezua.set('');

    const ausazkoIndizea = Math.floor(
      Math.random() * aukerak.length
    );

    const aukeratutakoJatetxea = aukerak[ausazkoIndizea];

    this.router.navigate([
      '/xehetasuna',
      aukeratutakoJatetxea.id
    ]);
  }

}