'use client';

import { useCallback } from 'react';
import {
  getBookingActions,
  getUnavailableActions,
  type BookingActionId,
  type BookingRole,
} from '@/lib/bookingActionMatrix';
import type { Booking } from '@/types/booking';

export function useBookingActionPolicy(role: BookingRole) {
  const getActionsForBooking = useCallback(
    (booking: Booking): BookingActionId[] =>
      getBookingActions(booking, role).allowed,
    [role],
  );

  const getUnavailableReason = useCallback(
    (booking: Booking, action: BookingActionId): string | undefined =>
      getUnavailableActions(booking, role).find((item) => item.action === action)?.reason,
    [role],
  );

  return {
    getActionsForBooking,
    getUnavailableReason,
  };
}
