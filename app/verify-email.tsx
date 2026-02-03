import { useRouter } from 'expo-router';
import { CheckCircle2, Mail } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, StatusBar, View } from 'react-native';
import { Button, Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function VerifyEmailScreen() {
    const router = useRouter();
    const theme = useTheme();
    const [loading, setLoading] = useState(false);

    const handleResend = async () => {
        setLoading(true);
        try {
            // Note: Supabase doesn't have a direct "resend" API
            // User would need to register again or we'd need their email
            Alert.alert('Información', 'Si no recibiste el correo, verifica tu carpeta de spam o intenta registrarte nuevamente.');
        } catch (e: any) {
            Alert.alert('Error', e.message || 'Error al reenviar');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View className="flex-1 bg-gray-50">
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

            {/* Green Header Background */}
            <View style={{ height: '40%', width: '100%', position: 'absolute', top: 0, backgroundColor: theme.colors.primary }} />

            <SafeAreaView className="flex-1 px-6" edges={['top']}>
                {/* Header */}
                <View className="pt-8 pb-12">
                    <Text variant="headlineMedium" style={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }}>
                        Hogaruno
                    </Text>
                </View>

                {/* Card */}
                <View className="bg-white rounded-[24px] p-8 shadow-lg elevation-6 items-center">
                    {/* Icon */}
                    <View
                        style={{
                            width: 80,
                            height: 80,
                            borderRadius: 40,
                            backgroundColor: theme.colors.primary + '15',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: 24
                        }}
                    >
                        <Mail size={40} color={theme.colors.primary} />
                    </View>

                    {/* Title */}
                    <Text variant="headlineSmall" style={{ fontWeight: 'bold', color: '#1A202C', marginBottom: 12, textAlign: 'center' }}>
                        Confirma tu correo
                    </Text>

                    {/* Description */}
                    <Text
                        variant="bodyLarge"
                        style={{
                            color: '#6B7280',
                            textAlign: 'center',
                            lineHeight: 24,
                            marginBottom: 32
                        }}
                    >
                        Hemos enviado un correo de verificación a tu email. Por favor, haz clic en el enlace para activar tu cuenta.
                    </Text>

                    {/* Steps */}
                    <View className="w-full mb-8 gap-y-3">
                        <View className="flex-row items-start">
                            <CheckCircle2 size={20} color={theme.colors.primary} style={{ marginRight: 12, marginTop: 2 }} />
                            <Text style={{ color: '#4B5563', flex: 1, fontSize: 14 }}>
                                Revisa tu bandeja de entrada
                            </Text>
                        </View>
                        <View className="flex-row items-start">
                            <CheckCircle2 size={20} color={theme.colors.primary} style={{ marginRight: 12, marginTop: 2 }} />
                            <Text style={{ color: '#4B5563', flex: 1, fontSize: 14 }}>
                                Si no lo ves, verifica la carpeta de spam
                            </Text>
                        </View>
                        <View className="flex-row items-start">
                            <CheckCircle2 size={20} color={theme.colors.primary} style={{ marginRight: 12, marginTop: 2 }} />
                            <Text style={{ color: '#4B5563', flex: 1, fontSize: 14 }}>
                                Haz clic en el enlace de confirmación
                            </Text>
                        </View>
                    </View>

                    {/* Buttons */}
                    <View className="w-full gap-y-3">
                        <Button
                            mode="contained"
                            onPress={() => router.replace('/(auth)/login')}
                            style={{ borderRadius: 12, backgroundColor: theme.colors.primary }}
                            labelStyle={{ fontSize: 15, fontWeight: 'bold', paddingVertical: 4 }}
                        >
                            Ir al Login
                        </Button>

                        <Button
                            mode="outlined"
                            onPress={handleResend}
                            loading={loading}
                            disabled={loading}
                            style={{ borderRadius: 12, borderColor: theme.colors.primary }}
                            labelStyle={{ fontSize: 14, fontWeight: '600', color: theme.colors.primary }}
                        >
                            ¿No recibiste el correo?
                        </Button>
                    </View>
                </View>

                {/* Footer Hint */}
                <View className="mt-8 px-4">
                    <Text style={{ textAlign: 'center', color: '#9CA3AF', fontSize: 13, lineHeight: 18 }}>
                        El enlace de verificación puede tardar unos minutos en llegar
                    </Text>
                </View>
            </SafeAreaView>
        </View>
    );
}
