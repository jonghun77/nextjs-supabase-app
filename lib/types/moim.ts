export type ParticipantStatus = "pending" | "approved" | "rejected";
export type EventStatus = "upcoming" | "ongoing" | "completed";
export type CarpoolRequestStatus = "pending" | "confirmed" | "rejected";

export interface Event {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly description: string | null;
  readonly location: string;
  readonly starts_at: string;
  readonly capacity: number;
  readonly invite_code: string;
  readonly host_id: string;
  readonly created_at: string;
  readonly status: EventStatus;
}

export interface EventParticipant {
  readonly id: string;
  readonly event_id: string;
  readonly user_id: string;
  readonly status: ParticipantStatus;
  readonly joined_at: string;
}

export interface Announcement {
  readonly id: string;
  readonly event_id: string;
  readonly content: string;
  readonly is_pinned: boolean;
  readonly created_at: string;
  readonly author_id: string;
}

export interface Expense {
  readonly id: string;
  readonly event_id: string;
  readonly title: string;
  readonly amount: number;
  readonly paid_by: string;
  readonly date: string;
  readonly created_at: string;
}

export interface ExpenseSplit {
  readonly id: string;
  readonly expense_id: string;
  readonly user_id: string;
  readonly amount: number;
  readonly is_settled: boolean;
}

export interface CarpoolDriver {
  readonly id: string;
  readonly event_id: string;
  readonly user_id: string;
  readonly departure: string;
  readonly departs_at: string;
  readonly seats: number;
  readonly memo: string | null;
}

export interface CarpoolRequest {
  readonly id: string;
  readonly driver_id: string;
  readonly user_id: string;
  readonly status: CarpoolRequestStatus;
}
