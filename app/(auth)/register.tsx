import { Link, useRouter } from 'expo-router';
import { ArrowLeft, Building2, Lock, Mail, User } from 'lucide-react-native';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Pressable, TouchableOpacity, View } from 'react-native';
import { Button, Text, TextInput, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../../lib/store';
import { supabase } from '../../lib/supabase';

export default function RegisterScreen() {
    const { t } = useTranslation();
    const router = useRouter();
    const theme = useTheme();
    const signup = useAuthStore((state) => state.signup);
    const isLoading = useAuthStore((state) => state.isLoading);

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [secureTextEntry, setSecureTextEntry] = useState(true);
    const [role, setRole] = useState<'admin' | 'resident'>('resident');

    return (
        <SafeAreaView className="flex-1 bg-white px-6">
            <TouchableOpacity
                onPress={() => router.back()}
                className="mt-4 mb-6 w-10 h-10 items-center justify-center rounded-full bg-gray-50 border border-gray-100"
            >
                <ArrowLeft size={24} color={theme.colors.onSurface} />
            </TouchableOpacity>

            <View className="mb-8">
                <Text variant="headlineLarge" style={{ fontWeight: '800', color: theme.colors.primary }}>
                    Hogaruno
                </Text>
                <Text variant="headlineMedium" style={{ fontWeight: 'bold', marginTop: 12, color: '#1A202C' }}>
                    {t('auth.register_title', 'Crear Cuenta')}
                </Text>
                <Text variant="bodyLarge" style={{ color: theme.colors.outline, marginTop: 8 }}>
                    Unete a tu comunidad y simplifica tu vida.
                </Text>
            </View>

            <View className="gap-y-5">
                {/* Role Selector */}
                <View>
                    <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#4A5568' }}>¿Cómo te registras?</Text>
                    <View style={{ backgroundColor: '#F3F4F6', padding: 4, borderRadius: 12, flexDirection: 'row' }}>
                        <Pressable
                            onPress={() => setRole('resident')}
                            style={{
                                flex: 1,
                                paddingVertical: 10,
                                borderRadius: 10,
                                alignItems: 'center',
                                flexDirection: 'row',
                                justifyContent: 'center',
                                gap: 8,
                                backgroundColor: role === 'resident' ? theme.colors.primary : 'transparent',
                            }}
                        >
                            <Text style={{ color: role === 'resident' ? 'white' : '#718096', fontWeight: '600', fontSize: 14 }}>
                                Residente
                            </Text>
                        </Pressable>
                        <Pressable
                            onPress={() => setRole('admin')}
                            style={{
                                flex: 1,
                                paddingVertical: 10,
                                borderRadius: 10,
                                alignItems: 'center',
                                flexDirection: 'row',
                                justifyContent: 'center',
                                gap: 8,
                                backgroundColor: role === 'admin' ? theme.colors.primary : 'transparent',
                            }}
                        >
                            <Building2 size={16} color={role === 'admin' ? 'white' : '#718096'} />
                            <Text style={{ color: role === 'admin' ? 'white' : '#718096', fontWeight: '600', fontSize: 14 }}>
                                Administrador
                            </Text>
                        </Pressable>
                    </View>
                </View>

                <View>
                    <Text variant="labelMedium" style={{ marginBottom: 6, fontWeight: '600', color: '#4A5568' }}>Nombre Completo</Text>
                    <TextInput
                        placeholder="John Doe"
                        value={fullName}
                        onChangeText={setFullName}
                        mode="flat"
                        underlineColor="transparent"
                        activeUnderlineColor="transparent"
                        style={{ backgroundColor: '#F3F4F6', borderRadius: 12, height: 48, fontSize: 14 }}
                        theme={{ roundness: 12 }}
                        left={<TextInput.Icon icon={() => <User size={18} color="#9CA3AF" />} />}
                    />
                </View>

                <View>
                    <Text variant="labelMedium" style={{ marginBottom: 6, fontWeight: '600', color: '#4A5568' }}>{t('auth.email')}</Text>
                    <TextInput
                        placeholder={t('auth.email_placeholder')}
                        value={email}
                        onChangeText={setEmail}
                        autoCapitalize="none"
                        mode="flat"
                        underlineColor="transparent"
                        activeUnderlineColor="transparent"
                        style={{ backgroundColor: '#F3F4F6', borderRadius: 12, height: 48, fontSize: 14 }}
                        theme={{ roundness: 12 }}
                        left={<TextInput.Icon icon={() => <Mail size={18} color="#9CA3AF" />} />}
                    />
                </View>

                <View>
                    <Text variant="labelMedium" style={{ marginBottom: 6, fontWeight: '600', color: '#4A5568' }}>{t('auth.password')}</Text>
                    <TextInput
                        placeholder={t('auth.password_placeholder')}
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={secureTextEntry}
                        mode="flat"
                        underlineColor="transparent"
                        activeUnderlineColor="transparent"
                        style={{ backgroundColor: '#F3F4F6', borderRadius: 12, height: 48, fontSize: 14 }}
                        theme={{ roundness: 12 }}
                        right={<TextInput.Icon icon={secureTextEntry ? "eye" : "eye-off"} onPress={() => setSecureTextEntry(!secureTextEntry)} />}
                        left={<TextInput.Icon icon={() => <Lock size={18} color="#9CA3AF" />} />}
                    />
                </View>

                <Button
                    mode="contained"
                    onPress={async () => {
                        if (!fullName || !email || !password) {
                            Alert.alert('Error', 'Por favor completa todos los campos');
                            return;
                        }
                        try {
                            await signup(email, password, fullName, role);
                            // Check if confirmation email was sent
                            const { data } = await supabase.auth.getSession();
                            if (data.session) {
                                // Auto-logged in (no email confirmation required)
                                Alert.alert('Éxito', 'Cuenta creada exitosamente', [
                                    {
                                        text: 'OK',
                                        onPress: () => router.replace('/(tabs)')
                                    }
                                ]);
                            } else {
                                // Email confirmation required
                                router.replace('/verify-email');
                            }
                        } catch (e: any) {
                            Alert.alert('Error de Registro', e.message || 'Error desconocido');
                        }
                    }}
                    loading={isLoading}
                    disabled={isLoading}
                    contentStyle={{ height: 54 }}
                    style={{ borderRadius: 14, marginTop: 16, backgroundColor: theme.colors.primary, shadowColor: theme.colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, elevation: 4 }}
                    labelStyle={{ fontSize: 16, fontWeight: 'bold', letterSpacing: 0.5 }}
                >
                    {t('auth.register_button', 'Registrarse')}
                </Button>

                <View className="flex-row justify-center mt-6">
                    <Text variant="bodyMedium" style={{ color: theme.colors.outline }}>{t('auth.has_account', '¿Ya tienes cuenta?')} </Text>
                    <Link href="/(auth)/login" asChild>
                        <TouchableOpacity>
                            <Text variant="bodyMedium" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>{t('auth.login_title', 'Ingresar')}</Text>
                        </TouchableOpacity>
                    </Link>
                </View>
            </View>
        </SafeAreaView>
    );
}
