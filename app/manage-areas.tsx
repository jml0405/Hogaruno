import { useRouter } from 'expo-router';
import { ChevronRight, MapPin, MoreVertical, Plus, Users } from 'lucide-react-native';
import { useState } from 'react';
import { ScrollView, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import { Button, Card, Searchbar, Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ManageAreasScreen() {
    const theme = useTheme();
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');
    const { width } = useWindowDimensions();

    const areas = [
        { id: 1, name: 'Área Social', status: 'Activa', hours: '08:00 - 22:00', nextReservation: 'Unidad 402', count: 3, requiresApproval: false },
        { id: 2, name: 'Gazebo', status: 'Activa', hours: '09:00 - 21:00', nextReservation: 'Unidad 101 • Dom 9 Mar • 12:00 - 15:00', count: 1, requiresApproval: true },
        { id: 3, name: 'BBQ', status: 'Mantenimiento', hours: '10:00 - 23:00', nextReservation: null, count: 0, requiresApproval: false },
    ];

    return (
        <View className="flex-1 bg-gray-50">
            {/* Header */}
            <View style={{ backgroundColor: theme.colors.primary, paddingBottom: 24 }}>
                <SafeAreaView edges={['top']}>
                    <View className="px-6 pt-4 flex-row items-center justify-between">
                        <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
                            <ChevronRight size={28} color="white" style={{ transform: [{ rotate: '180deg' }] }} />
                        </TouchableOpacity>
                        <View className="flex-1">
                            <Text variant="headlineSmall" style={{ color: 'white', fontWeight: 'bold' }}>
                                Gestionar Áreas
                            </Text>
                            <Text style={{ color: 'white', opacity: 0.9 }}>
                                Administra las áreas reservables
                            </Text>
                        </View>
                        <Button
                            mode="contained"
                            onPress={() => router.push('/add-reservable-area')}
                            style={{ backgroundColor: 'white', borderRadius: 20 }}
                            labelStyle={{ color: theme.colors.primary, fontWeight: 'bold' }}
                            icon={() => <Plus size={18} color={theme.colors.primary} />}
                        >
                            Agregar Área
                        </Button>
                    </View>
                </SafeAreaView>
            </View>

            <ScrollView className="flex-1" contentContainerStyle={{ padding: 24 }}>

                {/* Dashboard Stats */}
                <Card style={{ backgroundColor: 'white', borderRadius: 20, marginBottom: 24, padding: 8 }}>
                    <View className="flex-row justify-between p-4">
                        <View className="items-center flex-1">
                            <Text variant="headlineMedium" style={{ fontWeight: 'bold' }}>5</Text>
                            <Text style={{ color: '#6B7280', fontSize: 12 }}>Total Áreas</Text>
                        </View>
                        <View className="items-center flex-1">
                            <Text variant="headlineMedium" style={{ fontWeight: 'bold', color: '#10B981' }}>4</Text>
                            <Text style={{ color: '#6B7280', fontSize: 12 }}>Activas</Text>
                        </View>
                        <View className="items-center flex-1">
                            <Text variant="headlineMedium" style={{ fontWeight: 'bold' }}>1</Text>
                            <Text style={{ color: '#6B7280', fontSize: 12 }}>Inactivas</Text>
                        </View>
                        <View className="items-center flex-1">
                            <Text variant="headlineMedium" style={{ fontWeight: 'bold', color: theme.colors.primary }}>6</Text>
                            <Text style={{ color: '#6B7280', fontSize: 12 }}>Reservas</Text>
                        </View>
                    </View>
                </Card>

                {/* Search */}
                <Searchbar
                    placeholder="Buscar área..."
                    onChangeText={setSearchQuery}
                    value={searchQuery}
                    style={{ backgroundColor: 'white', borderRadius: 12, marginBottom: 24, elevation: 0 }}
                    inputStyle={{ fontSize: 14 }}
                />

                {/* Areas List */}
                {areas.map((area) => (
                    <Card key={area.id} style={{ backgroundColor: 'white', borderRadius: 16, marginBottom: 16 }}>
                        <Card.Content>
                            <View className="flex-row justify-between items-start mb-2">
                                <View className="flex-row items-center">
                                    <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#E0F2FE', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                                        <MapPin size={20} color={theme.colors.primary} />
                                    </View>
                                    <View>
                                        <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>{area.name}</Text>

                                        <View className="flex-row mt-1 flex-wrap gap-2">
                                            <View className={`px-2 py-0.5 rounded-full ${area.status === 'Activa' ? 'bg-green-100' : 'bg-gray-200'}`}>
                                                <Text style={{ color: area.status === 'Activa' ? '#10B981' : '#6B7280', fontSize: 10, fontWeight: 'bold' }}>{area.status}</Text>
                                            </View>

                                            {area.requiresApproval && (
                                                <View className="px-2 py-0.5 rounded-full bg-blue-50">
                                                    <Text style={{ color: '#3B82F6', fontSize: 10, fontWeight: 'bold' }}>Requiere aprobación</Text>
                                                </View>
                                            )}
                                        </View>
                                    </View>
                                </View>
                                <TouchableOpacity>
                                    <MoreVertical size={20} color="#9CA3AF" />
                                </TouchableOpacity>
                            </View>

                            <View className="mt-2 ml-12">
                                <View className="flex-row items-center mb-1">
                                    <Text style={{ color: '#6B7280', fontSize: 13 }}>Horario: </Text>
                                    <Text style={{ color: '#1F2937', fontWeight: '500', fontSize: 13 }}>{area.hours}</Text>
                                </View>

                                {area.nextReservation && (
                                    <View className="mt-3 bg-gray-50 p-3 rounded-xl">
                                        <View className="flex-row items-center mb-1">
                                            <Users size={14} color="#6B7280" />
                                            <Text style={{ color: '#1F2937', fontSize: 13, fontWeight: '500', marginLeft: 6 }}>{area.count} {area.count === 1 ? 'reserva próxima' : 'reservas próximas'}</Text>
                                        </View>
                                        <Text style={{ color: '#6B7280', fontSize: 12, marginLeft: 20 }}>
                                            Próxima reserva: {area.nextReservation}
                                        </Text>
                                    </View>
                                )}
                            </View>
                        </Card.Content>
                    </Card>
                ))}

            </ScrollView>
        </View>
    );
}
