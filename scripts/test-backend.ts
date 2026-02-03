const { createClient } = require('@supabase/supabase-js');
const { Headers } = require('node-fetch');
require('dotenv').config();

// Polyfill
global.Headers = Headers;

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
    console.error('Missing env vars. Please run this script where .env is accessible.');
    process.exit(1);
}

console.log('Testing connection to:', SUPABASE_URL);

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: {
        persistSession: false, // Node environment
    },
});

async function runTest() {
    console.log('1. Creating test user...');
    const email = `juan.test.${Date.now()}@gmail.com`;
    const password = 'TestPassword123!';

    const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                full_name: 'Test User'
            }
        }
    });

    if (authError) {
        console.error('Error creating user:', authError.message);
        return;
    }

    const userId = authData.user?.id;
    console.log('User created:', userId);

    if (!userId) return;

    console.log('2. Creating test building...');
    const { data: buildingData, error: buildingError } = await supabase
        .from('buildings')
        .insert({
            name: 'Test Building',
            code: `TEST-${Date.now()}`,
            admin_id: userId
        })
        .select()
        .single();

    if (buildingError) {
        console.error('Error creating building:', buildingError.message);
        // If RLS blocks this, we know RLS for insert is the issue
        return;
    }

    const buildingId = buildingData.id;
    console.log('Building created:', buildingId);

    // Link user to building
    console.log('3. Updating profile with building_id...');
    const { error: profileError } = await supabase
        .from('profiles')
        .update({ building_id: buildingId, role: 'admin' })
        .eq('id', userId);

    if (profileError) {
        console.error('Error updating profile:', profileError.message);
        return;
    }

    console.log('4. Creating test area...');
    const { data: areaData, error: areaError } = await supabase
        .from('areas')
        .insert({
            building_id: buildingId,
            name: 'Test Area',
            status: 'active'
        })
        .select()
        .single();

    if (areaError) {
        console.error('Error creating area:', areaError.message);
        return;
    }
    console.log('Area created:', areaData.id);

    console.log('5. Fetching areas (Testing RLS)...');
    const { data: fetchedAreas, error: fetchError } = await supabase
        .from('areas')
        .select('*')
        .eq('building_id', buildingId);

    if (fetchError) {
        console.error('Error fetching areas:', fetchError.message);
        return;
    }

    console.log('Areas fetched:', fetchedAreas);

    if (fetchedAreas && fetchedAreas.length > 0) {
        console.log('SUCCESS: Backend is working and RLS allows reading areas.');
    } else {
        console.log('FAILURE: RLS might be blocking read access.');
    }
}

runTest();
