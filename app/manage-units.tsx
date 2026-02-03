import { useRouter } from 'expo-router';
import { ArrowLeft, Home, Mail, MoreVertical, Search, UserPlus } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { Button, IconButton, Text, TextInput, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

type UnitStatus = 'active' | 'invited' | 'no-owner';

interface Unit {
    id: string;
    number: string;
    ownerName?: string;
    email?: string;
    status: UnitStatus;
    residentCount?: number;
}

export default function ManageUnitsScreen() {
    const theme = useTheme();
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');

    // Mock data
    const units: Unit[] = [
        { id: '1', number: '101', ownerName: 'Juan Pérez', email: 'juan@email.com', status: 'active', residentCount: 4 },
        { id: '2', number: '102', ownerName: 'María González', email: 'maria@email.com', status: 'active', residentCount: 3 },
        { id: '3', number: '103', email: 'invitado@email.com', status: 'invited' },
        { id: '4', number: '104', ownerName: 'Carlos Rodríguez', email: 'carlos@email.com', status: 'active', residentCount: 2 },
        { id: '5', number: '201', status: 'no-owner' },
        { id: '6', number: '202', ownerName: 'Ana Martínez', email: 'ana@email.com', status: 'active', residentCount: 1 },
        { id: '7', number: '203', email: 'pending@email.com', status: 'invited' },
        { id: '8', number: '204', status: 'no-owner' },
    ];

    const stats = {
        total: 12,
        active: 7,
        invitations: 2,
        noOwner: 3,
    };

    return (
        <View className="flex-1 bg-gray-50">
            {/* Teal Header */}
            <View style={{ backgroundColor: theme.colors.primary, paddingBottom: 24 }}>
                <SafeAreaView edges={['top']}>
                    <View className="px-6 pt-4">
                        {/* Back Button */}
                        <Pressable onPress={() => router.back()} className="mb-4">
                            <ArrowLeft size={24} color="white" />
                        </Pressable>

                        {/* Header Content */}
                        <View className="flex-row items-center mb-3">
                            <Home size={28} color="white" />
                            <Text variant="headlineSmall" style={{ color: 'white', fontWeight: 'bold', marginLeft: 12 }}>
                                Administrar Unidades
                            </Text>
                        </View>

                        <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 14, lineHeight: 20 }}>
                            Gestiona las unidades y propietarios
                        </Text>
                    </View>
                </SafeAreaView>
            </View>

            {/* Content */}
            <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 24 }}>
                <View className="px-6 -mt-4">
                    {/* Stats */}
                    <View className="bg-white rounded-2xl p-5 mb-4 flex-row justify-between" style={{ elevation: 2 }}>
                        <View className="items-center flex-1">
                            <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#1F2937' }}>{stats.total}</Text>
                            <Text style={{ fontSize: 12, color: '#6B7280', marginTop: 4 }}>Total</Text>
                        </View>
                        <View className="items-center flex-1">
                            <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#10B981' }}>{stats.active}</Text>
                            <Text style={{ fontSize: 12, color: '#6B7280', marginTop: 4 }}>Activas</Text>
                        </View>
                        <View className="items-center flex-1">
                            <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#3B82F6' }}>{stats.invitations}</Text>
                            <Text style={{ fontSize: 12, color: '#6B7280', marginTop: 4 }}>Invitaciones</Text>
                        </View>
                        <View className="items-center flex-1">
                            <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#6B7280' }}>{stats.noOwner}</Text>
                            <Text style={{ fontSize: 12, color: '#6B7280', marginTop: 4 }}>Sin propietario</Text>
                        </View>
                    </View>

                    {/* Search */}
                    <View className="mb-4">
                        <TextInput
                            placeholder="Buscar unidad..."
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            mode="flat"
                            underlineColor="transparent"
                            activeUnderlineColor="transparent"
                            style={{ backgroundColor: 'white', borderRadius: 12, height: 52 }}
                            theme={{ roundness: 12 }}
                            left={<TextInput.Icon icon={() => <Search size={20} color="#9CA3AF" />} />}
                        />
                    </View>

                    {/* Unit List */}
                    {units.map((unit) => (
                        <UnitCard key={unit.id} unit={unit} theme={theme} />
                    ))}
                </View>
            </ScrollView>
        </View>
    );
}

function UnitCard({ unit, theme }: { unit: Unit; theme: any }) {
    const getStatusBadge = () => {
        switch (unit.status) {
            case 'active':
                return (
                    <View className="bg-green-100 rounded-full px-3 py-1">
                        <Text style={{ color: '#059669', fontSize: 11, fontWeight: '600' }}>Activa</Text>
                    </View>
                );
            case 'invited':
                return (
                    <View className="bg-blue-100 rounded-full px-3 py-1">
                        <Text style={{ color: '#2563EB', fontSize: 11, fontWeight: '600' }}>Invitación enviada</Text>
                    </View>
                );
            case 'no-owner':
                return (
                    <View className="bg-gray-100 rounded-full px-3 py-1">
                        <Text style={{ color: '#6B7280', fontSize: 11, fontWeight: '600' }}>Sin propietario</Text>
                    </View>
                );
        }
    };

    return (
        <View className="bg-white rounded-2xl p-5 mb-3" style={{ elevation: 1 }}>
            <View className="flex-row">
                {/* Icon */}
                <View
                    className="w-14 h-14 rounded-2xl items-center justify-center mr-4"
                    style={{ backgroundColor: '#D1FAE5' }}
                >
                    <Home size={28} color="#10B981" />
                </View>

                {/* Content */}
                <View className="flex-1">
                    <View className="flex-row items-center justify-between mb-2">
                        <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#1F2937' }}>
                            Unidad {unit.number}
                        </Text>
                        <IconButton
                            icon={() => <MoreVertical size={20} color="#6B7280" />}
                            size={20}
                            onPress={() => { }}
                        />
                    </View>

                    {unit.ownerName && (
                        <Text style={{ fontSize: 14, color: '#1F2937', marginBottom: 4 }}>
                            {unit.ownerName}
                        </Text>
                    )}

                    {unit.email && (
                        <View className="flex-row items-center mb-3">
                            <Mail size={14} color="#9CA3AF" />
                            <Text style={{ fontSize: 13, color: '#6B7280', marginLeft: 6 }}>
                                {unit.email}
                            </Text>
                        </View>
                    )}

                    <View className="flex-row items-center justify-between">
                        <View className="flex-row items-center gap-x-2">
                            {getStatusBadge()}
                            {unit.residentCount && (
                                <Text style={{ fontSize: 13, color: '#6B7280' }}>
                                    {unit.residentCount} {unit.residentCount === 1 ? 'residente' : 'residentes'}
                                </Text>
                            )}
                        </View>
                    </View>

                    {/* Action Buttons */}
                    {unit.status === 'no-owner' && (
                        <Button
                            mode="contained"
                            icon={() => <UserPlus size={16} color="white" />}
                            onPress={() => { }}
                            contentStyle={{ height: 40 }}
                            style={{ borderRadius: 10, backgroundColor: theme.colors.primary, marginTop: 12 }}
                            labelStyle={{ fontSize: 14, fontWeight: '600' }}
                        >
                            Invitar propietario
                        </Button>
                    )}

                    {unit.status === 'invited' && (
                        <Button
                            mode="outlined"
                            icon={() => <Mail size={16} color={theme.colors.primary} />}
                            onPress={() => { }}
                            contentStyle={{ height: 40 }}
                            style={{ borderRadius: 10, borderColor: theme.colors.primary, marginTop: 12 }}
                            labelStyle={{ fontSize: 14, fontWeight: '600', color: theme.colors.primary }}
                        >
                            Reenviar invitación
                        </Button>
                    )}
                </View>
            </View>
        </View>
    );
}
