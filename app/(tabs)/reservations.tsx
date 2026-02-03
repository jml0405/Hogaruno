// ... imports

import { Calendar, MapPin } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';
import { Button, Card, SegmentedButtons, Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from '../../hooks/useTranslation';
import { useAuthStore } from '../../lib/store';

export default function ReservationsScreen() {
    const theme = useTheme();
    const { t } = useTranslation();
    const [filter, setFilter] = useState('upcoming'); // all, upcoming, past
    const { fetchAreas, fetchReservations, user } = useAuthStore();
    const [areas, setAreas] = useState<any[]>([]);
    const [reservations, setReservations] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const loadData = async () => {
        setLoading(true);
        try {
            const [a, r] = await Promise.all([fetchAreas(), fetchReservations()]);
            setAreas(a);
            setReservations(r);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const filteredReservations = reservations.filter(r => {
        if (!r.date) return false;
        const resDate = new Date(r.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (filter === 'upcoming') return resDate >= today;
        if (filter === 'past') return resDate < today;
        return true;
    });

    return (
        <View className="flex-1 bg-gray-50">
            {/* Header */}
            <View style={{ backgroundColor: theme.colors.primary, paddingBottom: 24 }}>
                <SafeAreaView edges={['top']}>
                    <View className="px-6 pt-4 pb-2">
                        <Text variant="headlineMedium" style={{ color: 'white', fontWeight: 'bold' }}>
                            {t('nav.reservations') as string}
                        </Text>
                    </View>
                </SafeAreaView>
            </View>

            <ScrollView
                className="flex-1"
                contentContainerStyle={{ padding: 24 }}
                refreshControl={<RefreshControl refreshing={loading} onRefresh={loadData} colors={[theme.colors.primary]} />}
            >

                {/* Nueva Reserva Button */}
                <Button
                    mode="contained"
                    onPress={() => { }}
                    icon="plus"
                    style={{ backgroundColor: 'white', borderRadius: 12, marginBottom: 24 }}
                    contentStyle={{ height: 48 }}
                    labelStyle={{ color: theme.colors.primary, fontSize: 16, fontWeight: '600' }}
                >
                    {t('reservations.new') as string}
                </Button>

                {/* Áreas Disponibles */}
                <Text variant="titleMedium" style={{ fontWeight: 'bold', marginBottom: 12, color: '#1F2937' }}>
                    {t('reservations.availableAreas') as string}
                </Text>

                {areas.length === 0 ? (
                    <Text style={{ color: '#6B7280', marginBottom: 24 }}>No hay áreas comunes registradas.</Text>
                ) : (
                    <View className="flex-row flex-wrap justify-between mb-6">
                        {areas.map((area) => (
                            <Card key={area.id} style={{ width: '48%', marginBottom: 16, backgroundColor: 'white', borderRadius: 16 }}>
                                <Card.Content style={{ padding: 16, alignItems: 'center' }}>
                                    <View className="w-12 h-12 rounded-full bg-green-50 items-center justify-center mb-3">
                                        <MapPin size={24} color={theme.colors.primary} />
                                    </View>
                                    <Text variant="titleSmall" style={{ fontWeight: '600', marginBottom: 4, textAlign: 'center' }} numberOfLines={1}>
                                        {area.name}
                                    </Text>
                                    <Text variant="bodySmall" style={{ color: '#6B7280' }}>Disponible</Text>
                                </Card.Content>
                            </Card>
                        ))}
                    </View>
                )}

                {/* Mis Reservas */}
                <Text variant="titleMedium" style={{ fontWeight: 'bold', marginBottom: 12, color: '#1F2937' }}>
                    {t('reservations.myReservations') as string}
                </Text>

                <SegmentedButtons
                    value={filter}
                    onValueChange={setFilter}
                    buttons={[
                        { value: 'all', label: t('common.all') as string },
                        { value: 'upcoming', label: t('common.upcoming') as string },
                        { value: 'past', label: t('common.past') as string },
                    ]}
                    style={{ marginBottom: 16 }}
                    theme={{
                        colors: {
                            secondaryContainer: theme.colors.primary,
                            onSecondaryContainer: 'white',
                        }
                    }}
                />

                {filteredReservations.length === 0 ? (
                    <View className="items-center py-8">
                        <Text style={{ color: '#9CA3AF' }}>No tienes reservas {filter === 'upcoming' ? 'próximas' : ''}.</Text>
                    </View>
                ) : (
                    filteredReservations.map((res) => (
                        <Card key={res.id} style={{ backgroundColor: 'white', borderRadius: 16, marginBottom: 16 }}>
                            <Card.Content className="flex-row items-center p-4">
                                <View className="w-12 h-12 rounded-xl bg-green-50 items-center justify-center mr-4">
                                    <Calendar size={24} color={theme.colors.primary} />
                                </View>
                                <View className="flex-1">
                                    <Text variant="titleMedium" style={{ fontWeight: 'bold', marginBottom: 4 }}>
                                        {res.area?.name || 'Reserva'}
                                    </Text>
                                    <Text style={{ color: '#6B7280', marginBottom: 4 }}>
                                        {res.date}
                                    </Text>
                                    <Text style={{ color: '#6B7280', fontSize: 13 }}>
                                        {res.start_time?.slice(0, 5)} - {res.end_time?.slice(0, 5)}
                                    </Text>
                                </View>
                                <View className={`px-3 py-1 rounded-full ${res.status === 'approved' ? 'bg-green-100' : 'bg-yellow-100'}`}>
                                    <Text style={{
                                        color: res.status === 'approved' ? '#166534' : '#CA8A04',
                                        fontSize: 12,
                                        fontWeight: 'bold'
                                    }}>
                                        {res.status === 'approved' ? 'Aprobada' : 'Pendiente'}
                                    </Text>
                                </View>
                            </Card.Content>
                        </Card>
                    ))
                )}

            </ScrollView>
        </View>
    );
}
