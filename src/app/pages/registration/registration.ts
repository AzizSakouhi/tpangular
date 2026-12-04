import { Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ConferenceService } from '../../services/conference.service';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-registration',
  imports: [RouterLink],
  template: `
    @if (conference(); as c) {
      <h2>Inscription : {{ c.title }}</h2>
      <p>Places restantes : {{ c.maxParticipants - c.nbParticipants }}</p>

      <button type="button" (click)="confirm()">Confirmer mon inscription</button>
      @if (error()) {
        <p class="error">{{ error() }}</p>
      }
    } @else {
      <p>Conférence introuvable.</p>
    }

    <p><a [routerLink]="['/conferences', id()]">← Retour au détail</a></p>
  `,
  styles: `
    .error {
      color: #b91c1c;
    }
  `,
})
export class Registration {
  private readonly router = inject(Router);
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);

  id = input.required<string>();
  error = signal('');

  conference = computed(() => this.conferenceService.getById(Number(this.id())));

  confirm() {
    const c = this.conference();
    if (!c) return;

    if (this.bookingService.register(c.id)) {
      this.router.navigate(['/conferences']);
    } else {
      this.error.set('Inscription impossible : déjà inscrit ou conférence complète.');
    }
  }
}