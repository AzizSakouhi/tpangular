import { Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConferenceService } from '../../services/conference.service';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-conference-page',
  imports: [DatePipe, RouterLink],
  template: `
    @if (conference(); as c) {
      <h2>{{ c.title }}</h2>
      <p>{{ c.description }}</p>
      <p>📅 {{ c.date | date: 'dd MMMM yyyy' }}</p>
      <p>📍 {{ c.place }}</p>
      <p>👥 {{ c.nbParticipants }} / {{ c.maxParticipants }}</p>

      @if (isBooked()) {
        <p><strong>Vous êtes déjà inscrit ✓</strong></p>
      } @else {
        <a [routerLink]="['/conferences', c.id, 'inscription']">S'inscrire</a>
      }
    } @else {
      <p>Conférence introuvable.</p>
    }

    <p><a routerLink="/conferences">← Retour à la liste</a></p>
  `,
})
export class ConferencePage {
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);

  // Reçoit le paramètre :id de l'URL grâce à withComponentInputBinding()
  id = input.required<string>();

  conference = computed(() => this.conferenceService.getById(Number(this.id())));
  isBooked = computed(() => this.bookingService.isBooked(Number(this.id())));
}