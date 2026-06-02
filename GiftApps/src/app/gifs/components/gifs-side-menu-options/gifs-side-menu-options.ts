import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive} from "@angular/router";
import { GiftService } from '../../services/gift-service';
interface MenuOption {
  label: string;
  subLabel: string;
  icon: string;
  route: string;
}
@Component({
  selector: 'app-gifs-side-menu-options',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './gifs-side-menu-options.html',
  styleUrl: './gifs-side-menu-options.css',
})
export class GifsSideMenuOptions {
  readonly giftService = inject(GiftService)

 menuOptions: MenuOption[] = [
  {
    label: 'Trending',
    subLabel: 'Gifs Populares',
    icon: 'fa-solid fa-chart-line',
    route: '/dashboard/trending',
  },
  {
    label: 'Buscador',
    subLabel: 'Buscar gifs',
    icon: 'fa-solid fa-magnifying-glass',
    route: '/dashboard/search',
  },
 ];


}
