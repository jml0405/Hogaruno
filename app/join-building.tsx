import { useRouter } from 'expo-router';
import { ArrowLeft, Building2, Hash, QrCode } from 'lucide-react-native';
import { useState } from 'react';
import { ScrollView, StatusBar, TouchableOpacity, View } from 'react-native';
import { Button, Text, TextInput, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../lib/store';

export default function JoinBuildingScreen() {
    const router = useRouter();
    const theme = useTheme();
    const [accessCode, setAccessCode] = useState('');
    const [unit, setUnit] = useState('');
    const { login } = useAuthStore(); // Using login to simulate joining for now or just updating state
    const [loading, setLoading] = useState(false);

    const handleJoin = async () => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            // Assuming the store has a way to update the user to have a building
            // For now, we can perhaps use a store method if available or just redirect
            // But the store logic in _layout checks for 'hasBuilding'.
            // We might need a method in store to 'joinBuilding'.
            // For this demo, let's just trigger a re-login/refresh or manually set state if possible
            // Checking store definition...
            useAuthStore.setState(state => ({
                hasBuilding: true,
                building: {
                    id: 'b-new',
                    name: 'Edificio Los Alamos',
                    address: 'Av. Demo 123',
                    code: 'LOS-ALAMOS-2024',
                    image_url: 'https://placeholder.com'
                },
                user: { ...state.user!, building_id: 'b-new', unit: unit || '402' }
            }));
            router.replace('/(tabs)');
        }, 1500);
    };

    return (
        <View className="flex-1 bg-gray-50">
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

            {/* Green Header Background */}
            <View style={{ height: '35%', width: '100%', position: 'absolute', top: 0, backgroundColor: theme.colors.primary }} />

            <SafeAreaView className="flex-1" edges={['top']}>
                {/* Header */}
                <View className="px-6 pt-2 pb-6">
                    <TouchableOpacity onPress={() => router.back()} className="flex-row items-center mb-6">
                        <ArrowLeft size={24} color="white" />
                        <Text style={{ color: 'white', fontSize: 16, marginLeft: 8, fontWeight: '500' }}>Volver</Text>
                    </TouchableOpacity>

                    <View className="flex-row items-center mb-2">
                        <View className="w-10 h-10 bg-white/20 rounded-xl items-center justify-center mr-3">
                            <Building2 size={24} color="white" />
                        </View>
                        <Text variant="headlineMedium" style={{ color: 'white', fontWeight: 'bold' }}>
                            Unirse a un Edificio
                        </Text>
                    </View>
                    <Text style={{ color: 'white', opacity: 0.9, fontSize: 14, marginLeft: 4 }}>
                        Ingresa el código de acceso para solicitar unirte a tu edificio
                    </Text>
                </View>

                {/* Floating Card */}
                <ScrollView className="flex-1" contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
                    <View className="bg-white rounded-[24px] p-6 shadow-sm elevation-4 mb-6">

                        {/* Icon Header in Card */}
                        <View className="items-center mb-6">
                            <View className="w-16 h-16 bg-[#ECFDF5] rounded-2xl items-center justify-center mb-4">
                                <Hash size={32} color={theme.colors.primary} />
                            </View>
                            <Text style={{ textAlign: 'center', color: '#6B7280', fontSize: 14, lineHeight: 20 }}>
                                Este código te lo proporciona tu administrador. Tu solicitud deberá ser aprobada antes de ingresar.
                            </Text>
                        </View>

                        {/* Form Fields */}
                        <View className="gap-y-5">
                            <View>
                                <Text variant="labelMedium" style={{ marginBottom: 6, fontWeight: '700', color: '#374151' }}>
                                    Código de Acceso
                                </Text>
                                <TextInput
                                    placeholder="LOS-ALAMOS-2024"
                                    value={accessCode}
                                    onChangeText={setAccessCode}
                                    mode="outlined"
                                    outlineColor="#E5E7EB"
                                    activeOutlineColor={theme.colors.primary}
                                    style={{ backgroundColor: '#F9FAFB', height: 50 }}
                                    theme={{ roundness: 12 }}
                                    autoCapitalize="characters"
                                />
                            </View>

                            {/* Divider OR */}
                            <View className="flex-row items-center justify-center my-2">
                                <View style={{ height: 1, backgroundColor: '#E5E7EB', flex: 1 }} />
                                <Text style={{ marginHorizontal: 12, color: '#9CA3AF', fontSize: 12, fontWeight: '600' }}>
                                    O ESCANEA UN CÓDIGO QR
                                </Text>
                                <View style={{ height: 1, backgroundColor: '#E5E7EB', flex: 1 }} />
                            </View>

                            {/* QR Button */}
                            <TouchableOpacity
                                style={{
                                    borderWidth: 1.5,
                                    borderColor: theme.colors.primary + '80',
                                    borderStyle: 'dashed',
                                    borderRadius: 16,
                                    padding: 16,
                                    backgroundColor: '#F0FDF4',
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                <QrCode size={20} color={theme.colors.primary} style={{ marginRight: 8 }} />
                                <Text style={{ color: theme.colors.primary, fontWeight: '600', fontSize: 15 }}>
                                    Escanear Código QR
                                </Text>
                            </TouchableOpacity>

                            <View>
                                <Text variant="labelMedium" style={{ marginBottom: 6, fontWeight: '700', color: '#374151' }}>
                                    Unidad / Apartamento
                                </Text>
                                <TextInput
                                    placeholder="Ej: 402, A-101, Torre B - 3"
                                    value={unit}
                                    onChangeText={setUnit}
                                    mode="outlined"
                                    outlineColor="#E5E7EB"
                                    activeOutlineColor={theme.colors.primary}
                                    style={{ backgroundColor: '#F9FAFB', height: 50 }}
                                    theme={{ roundness: 12 }}
                                />
                                <Text style={{ fontSize: 12, color: '#9CA3AF', marginTop: 4, textAlign: 'center' }}>
                                    Indica la unidad donde resides
                                </Text>
                            </View>

                            <Button
                                mode="contained"
                                onPress={handleJoin}
                                loading={loading}
                                disabled={loading}
                                style={{ borderRadius: 12, marginTop: 12, backgroundColor: theme.colors.primary, paddingVertical: 4 }}
                                labelStyle={{ fontSize: 16, fontWeight: 'bold' }}
                            >
                                Solicitar Acceso
                            </Button>
                        </View>
                    </View>

                    {/* Demo Codes Footer */}
                    <View className="bg-blue-50/80 rounded-2xl p-4 border border-blue-100">
                        <View className="flex-row items-center mb-2">
                            <View style={{ width: 3, height: 16, backgroundColor: '#3B82F6', marginRight: 8, borderRadius: 2 }} />
                            <Text style={{ color: '#2563EB', fontWeight: '600' }}>Códigos de demostración:</Text>
                        </View>
                        <View className="gap-y-2 ml-3">
                            <TouchableOpacity onPress={() => setAccessCode('LOS-ALAMOS-2024')}>
                                <Text style={{ color: '#3B82F6', fontWeight: '500' }}>LOS-ALAMOS-2024</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => setAccessCode('VISTA-HERMOSA-2024')}>
                                <Text style={{ color: '#3B82F6', fontWeight: '500' }}>VISTA-HERMOSA-2024</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => setAccessCode('PARQUE-CENTRAL-2024')}>
                                <Text style={{ color: '#3B82F6', fontWeight: '500' }}>PARQUE-CENTRAL-2024</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}
