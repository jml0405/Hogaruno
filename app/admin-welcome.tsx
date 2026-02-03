import { useRouter } from 'expo-router';
import { Building2 } from 'lucide-react-native';
import { View } from 'react-native';
import { Button, Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AdminWelcomeScreen() {
    const theme = useTheme();
    const router = useRouter();

    const features = [
        'Gestiona reservas de áreas comunes',
        'Comunica avisos a residentes',
        'Administra pagos y gastos comunes',
        'Organiza tu comunidad'
    ];

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="flex-1 px-6 py-8">
                {/* Icon */}
                <View className="items-center mt-8 mb-6">
                    <View
                        className="w-24 h-24 rounded-3xl items-center justify-center"
                        style={{ backgroundColor: theme.colors.primary + '20' }}
                    >
                        <Building2 size={48} color={theme.colors.primary} />
                    </View>
                </View>

                {/* Welcome Title */}
                <Text
                    variant="headlineLarge"
                    className="text-center mb-8"
                    style={{ fontWeight: 'bold', color: '#1F2937' }}
                >
                    Bienvenido
                </Text>

                {/* No Building Card */}
                <View className="bg-white rounded-3xl p-6 mb-6 shadow-sm shadow-black/5 elevation-2">
                    <View className="items-center mb-4">
                        <View
                            className="w-16 h-16 rounded-2xl items-center justify-center mb-3"
                            style={{ backgroundColor: '#F3F4F6' }}
                        >
                            <Building2 size={32} color="#9CA3AF" />
                        </View>
                        <Text
                            variant="titleMedium"
                            className="text-center mb-2"
                            style={{ fontWeight: '600', color: '#1F2937' }}
                        >
                            Aún no tienes un edificio configurado
                        </Text>
                        <Text
                            variant="bodyMedium"
                            className="text-center"
                            style={{ color: '#6B7280', lineHeight: 22 }}
                        >
                            Crea tu edificio para comenzar a gestionar tu comunidad de forma simple y eficiente.
                        </Text>
                    </View>
                </View>

                {/* Features List */}
                <View className="bg-white rounded-3xl p-6 mb-8 shadow-sm shadow-black/5 elevation-2">
                    {features.map((feature, index) => (
                        <View
                            key={index}
                            className="flex-row items-center mb-4"
                            style={index === features.length - 1 ? { marginBottom: 0 } : {}}
                        >
                            <View
                                className="w-2 h-2 rounded-full mr-3"
                                style={{ backgroundColor: theme.colors.primary }}
                            />
                            <Text
                                variant="bodyMedium"
                                style={{ color: '#4B5563', flex: 1 }}
                            >
                                {feature}
                            </Text>
                        </View>
                    ))}
                </View>

                {/* Spacer */}
                <View className="flex-1" />

                {/* Create Button */}
                <Button
                    mode="contained"
                    onPress={() => router.push('/create-building')}
                    contentStyle={{ height: 56 }}
                    style={{
                        borderRadius: 16,
                        backgroundColor: theme.colors.primary,
                        elevation: 2
                    }}
                    labelStyle={{ fontSize: 16, fontWeight: 'bold' }}
                    icon={() => <Building2 size={20} color="white" />}
                >
                    Crear mi edificio
                </Button>
            </View>
        </SafeAreaView>
    );
}
