import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Profil } from '../../Components/profil/profil';
import { Friends } from '../../Components/friends/friends';
import { Notifications } from '../../Components/notifications/notifications';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Profil, Friends, Notifications],
  template: `
    <h2>Bienvenue sur Conferencia</h2>
    <p>Découvrez et réservez les prochaines conférences technologiques.</p>
    <a routerLink="/conferences">Voir les conférences →</a>

    <app-profil></app-profil>
    <app-friends></app-friends>
    <app-notifications></app-notifications>
  `,
})
export class Home {}