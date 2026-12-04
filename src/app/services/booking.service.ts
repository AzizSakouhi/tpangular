import { Injectable, computed, inject, signal } from '@angular/core';
import { ConferenceService } from './conference.service';

@Injectable({ providedIn: 'root' })
export class BookingService {
  // Injection moderne avec inject() à la place du constructeur
  private readonly conferenceService = inject(ConferenceService);

  private readonly bookedIds = signal<number[]>([]);

  readonly bookedCount = computed(() => this.bookedIds().length);

  readonly bookedConferences = computed(() =>
    this.conferenceService.conferences().filter((c) => this.bookedIds().includes(c.id))
  );

  isBooked(id: number): boolean {
    return this.bookedIds().includes(id);
  }

  // Retourne true si la réservation a réussi
  register(id: number): boolean {
    const conference = this.conferenceService.getById(id);
    if (!conference || this.isBooked(id) || this.conferenceService.remainingPlaces(conference) <= 0) {
      return false;
    }
    this.bookedIds.update((ids) => [...ids, id]);
    this.conferenceService.updateParticipants(id, 1);
    return true;
  }

  cancel(id: number): void {
    if (!this.isBooked(id)) return;
    this.bookedIds.update((ids) => ids.filter((x) => x !== id));
    this.conferenceService.updateParticipants(id, -1);
  }
}