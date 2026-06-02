import { Component, inject, signal } from '@angular/core';
import { GifsList } from '../../components/gifs-list/gifs-list';
import { GiftService } from '../../services/gift-service';
import { GifsListGift } from '../../interfaces/gift';
@Component({
  selector: 'app-search-page',
  imports: [GifsList],
  templateUrl: './search-page.html',
  styleUrl: './search-page.css',
})
export class SearchPage {
 giftService= inject(GiftService);
 gifts= signal<GifsListGift[]>([]);

  onSearch(keySearch: string) {
    console.log('searching...', keySearch)
    this.giftService.searchtGift(keySearch).subscribe(
      (gifts) => {
        this.gifts.set(gifts);
      }
    );
  }
}
