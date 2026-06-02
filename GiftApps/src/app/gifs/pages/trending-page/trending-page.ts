import { Component, inject, OnInit } from '@angular/core';
import { GifsList } from '../../components/gifs-list/gifs-list';
import { GiftService } from '../../services/gift-service';


@Component({
  selector: 'app-trending-page',
  imports: [GifsList],
  templateUrl: './trending-page.html',
  styleUrl: './trending-page.css',
})
export class TrendingPage {
  readonly giftService = inject(GiftService);

}
