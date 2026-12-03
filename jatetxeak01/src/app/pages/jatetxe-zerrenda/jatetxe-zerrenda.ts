import { Component, computed, inject, signal } from '@angular/core';
import { Jatetxeak } from '../../services/jatetxeak';
import { Jatetxea } from '../../interfaces/jatetxea';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-jatetxe-zerrenda',
  imports: [RouterLink],
  templateUrl: './jatetxe-zerrenda.html',
  styleUrl: './jatetxe-zerrenda.css'
})
export class JatetxeZerrenda {

  private jatetxeakZerbitzua = inject(Jatetxeak);

  // JSON Server-etik jasotako jatetxe guztiak
  jatetxeak = signal<Jatetxea[]>([]);

  // Erabiltzaileak bilatutako testua
  bilaketa = signal('');

  // Bilaketa aplikatu ondoren erakutsiko diren jatetxeak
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
  }

}