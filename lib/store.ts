import { create } from 'zustand';
import { Building, Role, User } from '../types';
import { supabase } from './supabase';

interface AuthState {
    user: User | null;
    building: Building | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    hasBuilding: boolean;
    login: (email: string, password: string) => Promise<void>;
    signup: (email: string, password: string, fullName: string, role?: 'admin' | 'resident') => Promise<void>;
    logout: () => Promise<void>;
    createBuilding: (buildingData: Omit<Building, 'id'>) => Promise<void>;
    initialize: () => Promise<void>;

    // New Actions
    fetchAreas: () => Promise<any[]>; // Return type can be stricter
    fetchReservations: () => Promise<any[]>;
    createReservation: (data: { area_id: string; date: string; start_time: string; end_time: string }) => Promise<void>;
    fetchNotices: () => Promise<any[]>;
    createNotice: (data: { title: string; content: string; type: 'info' | 'alert' | 'maintenance' }) => Promise<void>;
    fetchExpenses: () => Promise<any[]>;
    markExpenseAsPaid: (expenseId: string, receiptUrl?: string) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    building: null,
    isAuthenticated: false,
    isLoading: false,
    hasBuilding: false,

    initialize: async () => {
        try {
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.user) {
                // Reuse logic to fetch profile
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', session.user.id)
                    .single();

                if (profile) {
                    let building = null;
                    if (profile.building_id) {
                        const { data: b } = await supabase.from('buildings').select('*').eq('id', profile.building_id).single();
                        building = b;
                    }

                    const userWithComp: User = {
                        ...profile,
                        name: profile.full_name || '', // Map for compatibility
                        role: profile.role as Role
                    };

                    set({
                        user: userWithComp,
                        building,
                        hasBuilding: !!building,
                        isAuthenticated: true
                    });
                }
            }
        } catch (e) {
            console.error('Auth initialization failed', e);
        }
    },

    login: async (email, password) => {
        set({ isLoading: true });
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password
            });

            if (error) throw error;
            if (!data.session?.user) throw new Error('No user session created');

            // Fetch Profile
            const { data: profile, error: profileError } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', data.session.user.id)
                .maybeSingle();

            if (profileError) throw profileError;

            if (!profile) {
                // Fallback or specific error if profile is missing
                console.warn('User authenticated but no profile found in public.profiles');
                throw new Error('Perfil de usuario no encontrado. Contacta al administrador.');
            }

            // Fetch Building if exists
            let building = null;
            if (profile.building_id) {
                const { data: b, error: buildingError } = await supabase
                    .from('buildings')
                    .select('*')
                    .eq('id', profile.building_id)
                    .single();

                if (!buildingError) building = b;
            }

            const userWithComp: User = {
                ...profile,
                name: profile.full_name || '',
                role: profile.role as Role
            };

            set({
                isLoading: false,
                isAuthenticated: true,
                user: userWithComp,
                building,
                hasBuilding: !!building
            });

        } catch (error: any) {
            console.error('Login error:', error);
            set({ isLoading: false });
            throw error;
        }
    },

    createBuilding: async (buildingData) => {
        const { user } = get();
        if (!user) throw new Error('No user authenticated');

        set({ isLoading: true });
        try {
            // Insert building into Supabase
            const { data: building, error: buildingError } = await supabase
                .from('buildings')
                .insert({
                    name: buildingData.name,
                    address: buildingData.address,
                    code: buildingData.code,
                    image_url: buildingData.image_url,
                    admin_id: user.id
                })
                .select()
                .single();

            if (buildingError) throw buildingError;
            if (!building) throw new Error('Building creation failed');

            // Update user profile with building_id
            const { error: profileError } = await supabase
                .from('profiles')
                .update({ building_id: building.id })
                .eq('id', user.id);

            if (profileError) throw profileError;

            // Update local state
            set({
                building: {
                    id: building.id,
                    name: building.name,
                    address: building.address || '',
                    code: building.code,
                    image_url: building.image_url || '',
                    admin_id: building.admin_id
                },
                user: { ...user, building_id: building.id },
                hasBuilding: true,
                isLoading: false
            });
        } catch (error: any) {
            console.error('Create building error:', error);
            set({ isLoading: false });
            throw error;
        }
    },

    signup: async (email, password, fullName, role = 'resident') => {
        set({ isLoading: true });
        try {
            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        full_name: fullName,
                        role: role
                    }
                }
            });

            if (error) throw error;
            if (!data.user) throw new Error('No se pudo crear el usuario');

            // Check if email confirmation is required
            if (data.session) {
                // Auto-login if no email confirmation needed
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', data.user.id)
                    .maybeSingle();

                if (profile) {
                    const userWithComp: User = {
                        ...profile,
                        name: profile.full_name || '',
                        role: profile.role as Role
                    };

                    set({
                        isLoading: false,
                        isAuthenticated: true,
                        user: userWithComp,
                        building: null,
                        hasBuilding: false
                    });
                } else {
                    set({ isLoading: false });
                }
            } else {
                // Email confirmation required
                set({ isLoading: false });
            }
        } catch (error: any) {
            console.error('Signup error:', error);
            set({ isLoading: false });
            throw error;
        }
    },

    logout: async () => {
        await supabase.auth.signOut();
        set({ user: null, building: null, isAuthenticated: false, hasBuilding: false });
    },

    // --- AREAS ---
    fetchAreas: async () => {
        const { building } = get();
        console.log('[Store] Fetching areas for building:', building?.id);
        if (!building) {
            console.log('[Store] No building in state, aborting fetchAreas');
            return [];
        }

        const { data, error } = await supabase
            .from('areas')
            .select('*')
            .eq('building_id', building.id);
        // .eq('status', 'active'); // Temporarily removed for debugging

        if (error) {
            console.error('[Store] Error fetching areas:', error);
            return [];
        }
        console.log('[Store] Areas fetched:', data?.length);
        return data || [];
    },

    // --- RESERVATIONS ---
    fetchReservations: async () => {
        const { building } = get();
        if (!building) return [];

        // Fetch reservations for the building's areas
        const { data, error } = await supabase
            .from('reservations')
            .select(`
                *,
                area:areas(*),
                user:profiles(*)
            `)
            .eq('area.building_id', building.id) // This might require a join filter, but simpler is fetch by areas
            .order('date', { ascending: false });

        // Since nested filtering is tricky, let's filter after feching or assume RLS handles visibility
        // Actually, a better query is to join areas and filter by building_id
        // However, RLS for 'reservations' is likely: "users in the same building can view".

        if (error) {
            console.error('Error fetching reservations:', error);
            return [];
        }

        // Transform user profile to match User type if needed, or leave as is since we just need display info
        return data || [];
    },

    createReservation: async (reservationData) => {
        const { user } = get();
        if (!user) throw new Error('Usuario no autenticado');

        const { data, error } = await supabase
            .from('reservations')
            .insert({
                area_id: reservationData.area_id,
                user_id: user.id,
                date: reservationData.date,
                start_time: reservationData.start_time,
                end_time: reservationData.end_time,
                status: 'pending' // Default
            })
            .select()
            .single();

        if (error) throw error;
    },

    // --- NOTICES ---
    fetchNotices: async () => {
        const { building } = get();
        console.log('[Store] Fetching notices for building:', building?.id);
        if (!building) return [];

        const { data, error } = await supabase
            .from('notices')
            .select('*')
            .eq('building_id', building.id)
            // .eq('is_active', true) // Temporarily removed for debugging
            .order('created_at', { ascending: false });

        if (error) {
            console.error('[Store] Error fetching notices:', error);
            return [];
        }
        console.log('[Store] Notices fetched:', data?.length);
        return data || [];
    },

    createNotice: async (noticeData) => {
        const { building } = get();
        if (!building) throw new Error('No assigned building');

        const { error } = await supabase
            .from('notices')
            .insert({
                building_id: building.id,
                title: noticeData.title,
                content: noticeData.content,
                type: noticeData.type
            });

        if (error) throw error;
    },

    // --- EXPENSES ---
    fetchExpenses: async () => {
        const { user } = get();
        console.log('[Store] Fetching expenses for unit:', user?.unit_id);
        if (!user || (!user.unit_id && !user.unit)) {
            console.log('[Store] No unit_id found for user');
            return [];
        }
        // Note: We need unit connection. Schema uses unit_id in expenses.
        // User profile has unit_id (database ID) and unit (display text).

        // If the user's unit_id is not set in the store properly, we need to ensure it is.
        // Assuming user.unit_id is the UUID from profiles table.

        const unitId = user.unit_id; // assuming unit_id tells us where to look

        if (!unitId) return [];

        const { data, error } = await supabase
            .from('expenses')
            .select('*')
            .eq('unit_id', unitId)
            .order('period', { ascending: false });

        if (error) {
            console.error('[Store] Error fetching expenses:', error);
            return [];
        }
        console.log('[Store] Expenses fetched:', data?.length);
        return data || [];
    },

    markExpenseAsPaid: async (expenseId, receiptUrl) => {
        const { error } = await supabase
            .from('expenses')
            .update({
                status: 'pending', // Usually goes to pending verification, or 'paid' if auto-verified
                receipt_url: receiptUrl,
                paid_at: new Date().toISOString()
            })
            .eq('id', expenseId);

        if (error) throw error;
    }
}));

