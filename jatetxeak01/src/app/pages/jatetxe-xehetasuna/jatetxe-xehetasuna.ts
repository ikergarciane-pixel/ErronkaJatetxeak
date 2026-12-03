import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { Jatetxeak } from '../../services/jatetxeak';
import { Jatetxea } from '../../interfaces/jatetxea';

@Component({
  selector: 'app-jatetxe-xehetasuna',
  imports: [],
  templateUrl: './jatetxe-xehetasuna.html',
  styleUrl: './jatetxe-xehetasuna.css'
})
export class JatetxeXehetasuna {

  private route = inject(ActivatedRoute);
  private jatetxeakZerbitzua = inject(Jatetxeak);

  id = this.route.snapshot.paramMap.get('id') ?? '';

  jatetxea = signal<Jatetxea | undefined>(undefined);

  kargatzen = signal(true);
  errorea = signal(false);

  constructor() {
    this.jatetxeakZerbitzua.bat(this.id).subscribe({
      next: (datuak) => {
        this.jatetxea.set(datuak);
        this.kargatzen.set(false);
      },
      error: (errorea) => {
        console.error('Errorea jatetxea kargatzean:', errorea);

        this.errorea.set(true);
        this.kargatzen.set(false);
      }
    });
  }

}