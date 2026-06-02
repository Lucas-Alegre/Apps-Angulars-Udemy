import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { GiftService } from '../../services/gift-service';
import { GifsList } from "../../components/gifs-list/gifs-list";

@Component({
  selector: 'app-gif-history',
  imports: [GifsList],
  templateUrl: './gif-history.html',
  styleUrl: './gif-history.css',
})
export class GifHistory {
  GiftService = inject(GiftService);
  //Convertir un observavle en signal
  query = toSignal(inject(ActivatedRoute).params.pipe(map((params) => params['query'])));

  giftByKey= computed(()=>{
    return this.GiftService.getHiatoryGift(this.query());
  });
}
