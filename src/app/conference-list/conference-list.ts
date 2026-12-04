import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Conference } from '../Models/conference';
import { ConferenceDetails } from '../conference-details/conference-details';
import { ConferenceService } from '../services/conference.service';
import { BookingService } from '../services/booking.service';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, UpperCasePipe, DatePipe, NgClass, RouterLink, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);

  searchText = signal('');
  selectedId = signal<number | null>(null);

  filteredConferences = computed(() => {
    const search = this.searchText().trim().toLowerCase();
    return this.conferenceService
      .upcomingConferences()
      .filter((c) => c.title.toLowerCase().includes(search));
  });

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

  clearSelection() {
    this.selectedId.set(null);
  }
}