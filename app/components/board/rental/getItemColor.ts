import type { RentedItem } from '~/model/Rental';

export default function getItemColor(item: RentedItem): string {
  switch (item.getStatus()) {
    case 'fullyReturned':
      return 'bg-green-100';
    case 'partiallyReturned':
      return 'bg-yellow-100';
    case 'notReturned':
      return 'bg-red-100';
    case 'invalid':
      return '';
  }
}
