import type { Booking } from '@/types/booking';

export type BookingActionId = 'confirm' | 'complete' | 'cancel' | 'dispute';
export type BookingRole = 'tenant' | 'host';

export interface BookingActionContext {
  role: BookingRole;
  status: string;
  escrowStatus?: string;
}

export interface UnavailableBookingAction {
  action: BookingActionId;
  reason: string;
}

export interface BookingActionPolicyResult {
  allowed: BookingActionId[];
  unavailable: UnavailableBookingAction[];
}

function evaluatePolicy(ctx: BookingActionContext): BookingActionPolicyResult {
  const status = ctx.status.toLowerCase();
  const escrow = ctx.escrowStatus?.toLowerCase();
  const allowed: BookingActionId[] = [];
  const unavailable: UnavailableBookingAction[] = [];

  if (escrow === 'manual_review' || status === 'escrow_reconcile_failed') {
    unavailable.push({
      action: 'complete',
      reason: 'Escrow reconciliation is under manual review.',
    });
    return { allowed, unavailable };
  }

  if (status === 'pending') {
    if (ctx.role === 'host') allowed.push('confirm');
    allowed.push('cancel');
  } else if (status === 'confirmed') {
    allowed.push('complete', 'dispute');
    if (ctx.role === 'tenant') allowed.push('cancel');
  }

  return { allowed, unavailable };
}

export function getBookingActions(context: BookingActionContext): BookingActionId[];
export function getBookingActions(booking: Booking, role: BookingRole): BookingActionPolicyResult;
export function getBookingActions(
  arg1: BookingActionContext | Booking,
  arg2?: BookingRole,
): BookingActionId[] | BookingActionPolicyResult {
  if (arg2 !== undefined) {
    const booking = arg1 as Booking;
    const result = evaluatePolicy({
      role: arg2,
      status: booking.status,
      escrowStatus: booking.escrow_status,
    });
    return result;
  }
  return evaluatePolicy(arg1 as BookingActionContext).allowed;
}

export function getUnavailableActions(
  booking: Booking,
  role: BookingRole,
): UnavailableBookingAction[] {
  return evaluatePolicy({
    role,
    status: booking.status,
    escrowStatus: booking.escrow_status,
  }).unavailable;
}
