import { useRouter } from 'expo-router';
import { Building2, Lock, Mail } from 'lucide-react-native';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, StatusBar, TouchableOpacity, View } from 'react-native';
import { Button, Text, TextInput, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../../lib/store';

export default function LoginScreen() {
    const { t } = useTranslation();
    const router = useRouter();
    const login = useAuthStore((state) => state.login);


    const isLoading = useAuthStore((state) => state.isLoading);
    const theme = useTheme();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [secureTextEntry, setSecureTextEntry] = useState(true);


    return (
        <View className="flex-1 bg-gray-50">
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

            {/* Green Header Background - Absolute for full screen effect */}
            <View
                style={{
                    backgroundColor: theme.colors.primary,
                    height: '45%',
                    width: '100%',
                    position: 'absolute',
                    top: 0,
                }}
            />

            <SafeAreaView className="flex-1">
                {/* Header Content */}
                <View className="px-6 pt-2 pb-6 flex-row justify-between items-start">
                    <View>
                        <View className="flex-row items-center gap-3 mb-1">
                            <View className="w-10 h-10 bg-white/20 rounded-xl items-center justify-center">
                                <Building2 size={20} color="white" />
                            </View>
                            <Text variant="headlineSmall" style={{ color: 'white', fontWeight: 'bold' }}>
                                {t('app_name')}
                            </Text>
                        </View>
                        <Text variant="bodyLarge" style={{ color: 'white/90', marginLeft: 4 }}>
                            Ingresa a tu comunidad
                        </Text>
                    </View>

                    <TouchableOpacity>
                        <Text style={{ color: 'white/90', fontWeight: '500', marginTop: 10 }}>English</Text>
                    </TouchableOpacity>
                </View>

                {/* Main Content Card - Flexible Spacer then Card */}
                <View className="flex-1 px-4 justify-center -mt-8">
                    <View className="bg-white rounded-[24px] p-6 shadow-sm shadow-black/10 elevation-5">



                        {/* Role Toggle */}


                        <View className="gap-y-4">
                            <View>
                                <Text variant="labelMedium" style={{ marginBottom: 6, fontWeight: '600', color: '#4A5568' }}>{t('auth.email', 'Correo electrónico')}</Text>
                                <TextInput
                                    placeholder="tu@email.com"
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
                                <Text variant="labelMedium" style={{ marginBottom: 6, fontWeight: '600', color: '#4A5568' }}>{t('auth.password', 'Contraseña')}</Text>
                                <TextInput
                                    placeholder="••••••••"
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry={secureTextEntry}
                                    mode="flat"
                                    underlineColor="transparent"
                                    activeUnderlineColor="transparent"
                                    style={{ backgroundColor: '#F3F4F6', borderRadius: 12, height: 48, fontSize: 14 }}
                                    theme={{ roundness: 12 }}
                                    left={<TextInput.Icon icon={() => <Lock size={18} color="#9CA3AF" />} />}
                                />
                            </View>

                            <TouchableOpacity>
                                <Text style={{ color: theme.colors.primary, fontSize: 13, fontWeight: '600' }}>
                                    ¿Olvidaste tu contraseña?
                                </Text>
                            </TouchableOpacity>

                            <Button
                                mode="contained"
                                onPress={async () => {
                                    if (!email || !password) {
                                        Alert.alert('Error', 'Por favor ingresa correo y contraseña');
                                        return;
                                    }
                                    try {
                                        await login(email, password);
                                    } catch (e: any) {
                                        Alert.alert('Login Fallido', e.message || 'Error desconocido');
                                    }
                                }}
                                loading={isLoading}
                                disabled={isLoading}
                                contentStyle={{ height: 50 }}
                                style={{ borderRadius: 12, marginTop: 8, backgroundColor: theme.colors.primary, elevation: 2 }}
                                labelStyle={{ fontSize: 16, fontWeight: 'bold' }}
                            >
                                {t('auth.login_button', 'Ingresar')}
                            </Button>

                            <View className="flex-row justify-center mt-4 mb-2">
                                <Text variant="bodySmall" style={{ color: theme.colors.outline }}>¿No tienes cuenta? </Text>
                                <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
                                    <Text variant="bodySmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>Registrarse</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </View>
            </SafeAreaView>
        </View>
    );
}
