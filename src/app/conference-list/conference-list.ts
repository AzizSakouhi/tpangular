import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../Models/conference';
import { ConferenceDetails } from '../conference-details/conference-details';
import { ConferenceService } from '../services/conference.service';
import { BookingService } from '../services/booking.service';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, UpperCasePipe, DatePipe, NgClass, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);

  // État d'interface propre à ce composant
  searchText = signal('');
  selectedId = signal<number | null>(null);

  // Données dérivées : se recalculent seulement quand leurs dépendances changent
  filteredConferences = computed(() => {
    const search = this.searchText().trim().toLowerCase();
    return this.conferenceService
      .upcomingConferences()
      .filter((c) => c.title.toLowerCase().includes(search));
  });

  // On relit la conférence dans le service pour toujours afficher ses données à jour
  selectedConference = computed(() => {
    const id = this.selectedId();
    return id === null ? null : (this.conferenceService.getById(id) ?? null);
  });

  remainingPlaces(c: Conference): number {
    return this.conferenceService.remainingPlaces(c);
  }

  isBooked(id: number): boolean {
    return this.bookingService.isBooked(id);
  }

  register(c: Conference) {
    this.bookingService.register(c.id);
  }

  select(c: Conference) {
    this.selectedId.set(c.id);
  }

  // Appelée quand l'enfant émet l'événement (closed)
  clearSelection() {
    this.selectedId.set(null);
  }
}