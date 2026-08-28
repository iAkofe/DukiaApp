import { ListingType } from '../types';

/** Format a Naira amount, e.g. 2500000 -> "₦2,500,000". */
export function formatNaira(amount: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Full price label for a listing.
 * Rentals in Nigeria are typically quoted per year, so rent shows "/year".
 * Sales show a one-time price.
 */
export function formatPrice(amount: number, listingType: ListingType): string {
  const base = formatNaira(amount);
  return listingType === 'rent' ? `${base}/year` : base;
}

/** Just the period suffix for a listing type, e.g. "/year" for rent, "" for sale. */
export function priceSuffix(listingType: ListingType): string {
  return listingType === 'rent' ? '/year' : '';
}

/** Compact price for tight spaces, e.g. 2500000 -> "₦2.5M", 850000 -> "₦850K". */
export function formatNairaCompact(amount: number): string {
  if (amount >= 1_000_000) {
    const millions = amount / 1_000_000;
    return `₦${millions % 1 === 0 ? millions : millions.toFixed(1)}M`;
  }
  if (amount >= 1_000) {
    const thousands = amount / 1_000;
    return `₦${thousands % 1 === 0 ? thousands : thousands.toFixed(0)}K`;
  }
  return `₦${amount}`;
}
