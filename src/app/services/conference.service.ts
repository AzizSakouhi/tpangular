import { Injectable, computed, signal } from '@angular/core';
import { Conference } from '../Models/conference';

@Injectable({ providedIn: 'root' })
export class ConferenceService {
  // État privé et modifiable uniquement depuis le service
  private readonly _conferences = signal<Conference[]>([
    {
      id: 1,
      title: 'Angular 21 en pratique',
      description: 'Les nouveautés d’Angular 21 et le contrôle de flux natif.',
      date: new Date('2027-01-15'),
      place: 'Tunis',
      maxParticipants: 100,
      nbParticipants: 40,
    },
    {
      id: 2,
      title: 'Architecture micro-frontends',
      description: 'Découper une grande application en modules indépendants.',
      date: new Date('2027-02-10'),
      place: 'Sfax',
      maxParticipants: 50,
      nbParticipants: 45,
    },
    {
      id: 3,
      title: 'DevOps et CI/CD',
      description: 'Automatiser le build et le déploiement.',
      date: new Date('2027-03-05'),
      place: 'Sousse',
      maxParticipants: 30,
      nbParticipants: 30,
    },
    {
      id: 4,
      title: 'Conférence passée (ne doit pas apparaître)',
      description: 'Test du filtre sur les dates.',
      date: new Date('2026-01-10'),
      place: 'Tunis',
      maxParticipants: 80,
      nbParticipants: 20,
    },
  ]);

  // Exposé en lecture seule aux composants
  readonly conferences = this._conferences.asReadonly();

  // Conférences à venir (recalculé automatiquement si la liste change)
  readonly upcomingConferences = computed(() => {
    const today = new Date();
    return this._conferences().filter((c) => c.date >= today);
  });

  getById(id: number): Conference | undefined {
    return this._conferences().find((c) => c.id === id);
  }

  remainingPlaces(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }

  // Mise à jour immutable : un nouvel objet est créé, les signaux détectent le changement
  updateParticipants(id: number, delta: number): void {
    this._conferences.update((list) =>
      list.map((c) => (c.id === id ? { ...c, nbParticipants: c.nbParticipants + delta } : c))
    );
  }
}