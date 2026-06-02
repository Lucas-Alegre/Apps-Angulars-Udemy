import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, tap } from 'rxjs';
import { GifsListFift } from '../interfaces/interface-gift';
import { environment } from '../../../environments/environment';
import { GifMapper } from '../Mapper/mapToGift';
import { GifsListGift } from '../interfaces/gift';


const loadFormLocalStorage = () => {
  const stored = localStorage.getItem('searchGift')?? '{}';
  const gift = JSON.parse(stored);
  return gift ? JSON.parse(stored) : {};
};

@Injectable({
  providedIn: 'root',
})
export class GiftService {
  readonly http = inject(HttpClient);
  Gift = signal<GifsListGift[]>([]);
  GiftToLoad = signal<boolean>(true);

  searchGift = signal<Record<string, GifsListGift[]>>(loadFormLocalStorage());
  readonly searchGitKLey = computed(() => Object.keys(this.searchGift()));

  constructor() {
    this.getGift();
  }

  saveGiftToLocalStorage= effect(()=>{
    const convertString = JSON.stringify(this.searchGift());
    localStorage.setItem('searchGift', convertString);
  });

  getGift() {
    return this.http
      .get<GifsListFift>(`${environment.ApiUrl}/gifs/trending`, {
        params: {
          api_key: environment.Api_key,
          limit: 25,
        },
      })
      .subscribe((res) => {
        const gifts = GifMapper.mapToGiftList(res.data);
        this.Gift.set(gifts);
        this.GiftToLoad.set(false);
        console.log('RESPUESTA de la signal que consume servicio :', this.Gift());
      });
  }
  searchtGift(query: string) {
    return this.http
      .get<GifsListFift>(`${environment.ApiUrl}/gifs/search`, {
        params: {
          api_key: environment.Api_key,
          limit: 25,
          q: query,
        },
      })
      .pipe(map(({ data }) => data))
      .pipe(
        map((items) => GifMapper.mapToGiftList(items)),
        tap((items) => {
          console.log('RESPUESTA del servicio que buscar gift :', items);
          this.searchGift.update((current) => ({ ...current, [query]: items }));
        }),
      );

    /*.subscribe(
        (res) => {
          const gifts = GifMapper.mapToGiftList(res.data);
          console.log('RESPUESTA : servicio que buscar gift :', gifts);
        }
      );*/
  }

  getHiatoryGift(query: string) {
    return this.searchGift()[query] ?? [];
  }
}
