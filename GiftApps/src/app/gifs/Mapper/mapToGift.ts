import { GifsListGift } from '../interfaces/gift';
import { Datum } from '../interfaces/interface-gift';

export class GifMapper {
  static mapToGift(giftItem: Datum): GifsListGift {
    return {
      id: giftItem.id,
      title: giftItem.title,
      url: giftItem.images.original.url,
    };
  }

  static mapToGiftList(giftItems: Datum[]): GifsListGift[] {
    return giftItems.map((item) => this.mapToGift(item));
  }
}
