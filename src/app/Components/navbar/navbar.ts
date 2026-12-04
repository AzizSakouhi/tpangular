import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private readonly bookingService = inject(BookingService);
  bookedCount = this.bookingService.bookedCount;

  Links = [
    { name: 'Accueil', link: '/' },
    { name: 'Conférences', link: '/conferences' },
    { name: 'Contact', link: '/contact' },
  ];
}