import { Component, inject } from '@angular/core';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  // Même instance que celle utilisée par ConferenceList (singleton root)
  private readonly bookingService = inject(BookingService);
  bookedCount = this.bookingService.bookedCount;

  Links = [
    { name: 'Accueil ', link: '/' },
    { name: 'Profile', link: '/about' },
    { name: 'Conferences', link: '/contact' },
  ];
}