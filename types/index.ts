export type Role = 'admin' | 'owner' | 'resident';

export interface User {
    id: string;
    email: string;
    name: string; // Used in components
    full_name?: string; // Kept for backward compatibility
    avatar_url?: string;
    role: Role;
    building_id: string | null;
    unit?: string; // Used in components (e.g. "402")
    unit_id?: string; // Database ID
}

export type SubscriptionPlan = 'base' | 'pro';

export interface Building {
    id: string;
    name: string;
    address: string;
    code: string;
    image_url?: string;
    admin_id?: string;
    country?: string;
    currency?: string;
    subscription_plan?: SubscriptionPlan;
}

export interface PaymentInfo {
    card_number: string;
    expiry: string;
    cvc: string;
    cardholder_name: string;
}

export interface Area {
    id: string;
    building_id: string;
    name: string;
    description?: string;
    capacity?: number;
    image_url?: string;
    requires_approval: boolean;
    status: 'active' | 'maintenance' | 'closed';
    open_time?: string;
    close_time?: string;
}

export interface Reservation {
    id: string;
    area_id: string;
    user_id: string;
    date: string; // ISO date YYYY-MM-DD
    start_time: string; // HH:mm:ss
    end_time: string; // HH:mm:ss
    status: 'pending' | 'approved' | 'rejected' | 'cancelled';
    created_at?: string;
    area?: Area; // Joined data
    user?: User; // Joined data
}

export interface Notice {
    id: string;
    building_id: string;
    title: string;
    content: string;
    type: 'info' | 'alert' | 'maintenance';
    is_active: boolean;
    created_at: string;
}

export interface Expense {
    id: string;
    unit_id: string;
    period: string; // YYYY-MM-DD
    amount: number;
    due_date: string;
    status: 'pending' | 'paid' | 'overdue';
    receipt_url?: string;
    paid_at?: string;
    created_at: string;
}

export interface AppState {
    hasCompletedOnboarding: boolean;
}
