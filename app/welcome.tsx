import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Building2 } from 'lucide-react-native';
import { useState } from 'react';
import { Dimensions, TouchableOpacity, View } from 'react-native';
import { Button, Text, useTheme } from 'react-native-paper';
import Animated, { FadeInDown, FadeInUp, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import i18n from '../lib/i18n';

const { width } = Dimensions.get('window');

export default function WelcomeScreen() {
    const router = useRouter();
    const theme = useTheme();
    const [currentLang, setCurrentLang] = useState(i18n.language || 'es');

    // Animation values
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: scale.value }],
        };
    });

    const handlePressIn = () => {
        scale.value = withSpring(0.95);
    };

    const handlePressOut = () => {
        scale.value = withSpring(1);
    };

    // Change language and update state
    const switchLanguage = (lang: string) => {
        i18n.changeLanguage(lang);
        setCurrentLang(lang);
    };

    return (
        <View className="flex-1">
            {/* Background Gradient - subtle top fade */}
            <LinearGradient
                colors={[theme.colors.primary + '10', '#FFFFFF', '#FFFFFF']}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 0.8 }}
                style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}
            />

            <SafeAreaView className="flex-1 justify-center px-6">

                <Animated.View entering={FadeInDown.delay(100).springify()} className="w-full items-center gap-y-8">

                    {/* Language Selector - Floating & Modern */}
                    <View className="flex-row gap-2 bg-white/80 p-1 rounded-full shadow-sm border border-gray-100 mb-4">
                        <TouchableOpacity
                            onPress={() => switchLanguage('es')}
                            className="px-5 py-2 rounded-full"
                            style={{
                                backgroundColor: currentLang === 'es' ? theme.colors.primary : 'transparent'
                            }}
                        >
                            <Text style={{
                                color: currentLang === 'es' ? theme.colors.onPrimary : theme.colors.text,
                                fontWeight: '600',
                                fontSize: 13
                            }}>
                                Español
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => switchLanguage('en')}
                            className="px-5 py-2 rounded-full"
                            style={{
                                backgroundColor: currentLang === 'en' ? theme.colors.primary : 'transparent'
                            }}
                        >
                            <Text style={{
                                color: currentLang === 'en' ? theme.colors.onPrimary : theme.colors.text,
                                fontWeight: '600',
                                fontSize: 13
                            }}>
                                English
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Logo and Branding with Staggered Animation */}
                    <View className="items-center w-full gap-y-6">
                        <Animated.View
                            entering={FadeInDown.delay(200).springify().damping(12)}
                            className="items-center justify-center w-28 h-28 rounded-[32px] shadow-xl shadow-teal-500/20"
                            style={{ backgroundColor: theme.colors.primary }}
                        >
                            <Building2 size={52} color="white" />
                        </Animated.View>

                        <View className="items-center">
                            <Animated.Text
                                entering={FadeInUp.delay(300).springify()}
                                style={{ color: theme.colors.outline, marginBottom: 8, fontSize: 16, letterSpacing: 0.5, fontWeight: '500' }}
                            >
                                {currentLang === 'es' ? 'Bienvenido a' : 'Welcome to'}
                            </Animated.Text>

                            <Animated.Text
                                entering={FadeInUp.delay(400).springify()}
                                style={{
                                    fontSize: 42,
                                    lineHeight: 48,
                                    color: theme.colors.primary,
                                    fontWeight: '800',
                                    marginBottom: 12,
                                    letterSpacing: -1.5
                                }}
                            >
                                Hogaruno
                            </Animated.Text>

                            <Animated.Text
                                entering={FadeInUp.delay(500).springify()}
                                variant="titleMedium"
                                style={{ color: '#2D3748', textAlign: 'center', fontSize: 18, fontWeight: '600', maxWidth: '80%' }}
                            >
                                {currentLang === 'es' ? 'Todo tu edificio, en un solo lugar' : 'Your entire building, in one place'}
                            </Animated.Text>
                        </View>
                    </View>

                    {/* Description */}
                    <Animated.Text
                        entering={FadeInUp.delay(600).springify()}
                        variant="bodyMedium"
                        style={{ textAlign: 'center', color: '#718096', paddingHorizontal: 24, lineHeight: 24, fontSize: 15 }}
                    >
                        {currentLang === 'es'
                            ? 'Gestiona reservas, pagos y comunicación con tu comunidad de forma simple y eficiente.'
                            : 'Manage reservations, payments and communication with your community simply and efficiently.'}
                    </Animated.Text>

                    {/* CTA Button with Press Animation */}
                    <Animated.View
                        entering={FadeInUp.delay(700).springify()}
                        style={[animatedStyle, { width: '100%', paddingTop: 20 }]}
                    >
                        <Button
                            mode="contained"
                            onPress={() => router.push('/(auth)/login')}
                            onPressIn={handlePressIn}
                            onPressOut={handlePressOut}
                            contentStyle={{ height: 60 }}
                            style={{
                                width: '100%',
                                borderRadius: 20,
                                backgroundColor: theme.colors.primary,
                                elevation: 8,
                                shadowColor: theme.colors.primary,
                                shadowOpacity: 0.3,
                                shadowRadius: 10,
                                shadowOffset: { width: 0, height: 4 }
                            }}
                            labelStyle={{ fontSize: 18, fontWeight: 'bold', letterSpacing: 0.5 }}
                        >
                            {currentLang === 'es' ? 'Comenzar' : 'Get Started'}
                        </Button>
                    </Animated.View>
                </Animated.View>

            </SafeAreaView>
        </View>
    );
}
