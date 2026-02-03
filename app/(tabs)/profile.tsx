import { useRouter } from 'expo-router';
import { Bell, Building2, Calendar, ChevronRight, CreditCard, Globe, Home, Info, LogOut, User } from 'lucide-react-native';
import { ScrollView, View } from 'react-native';
import { Button, Card, List, Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from '../../hooks/useTranslation';
import { useAuthStore } from '../../lib/store';

export default function ProfileScreen() {
    const theme = useTheme();
    const { user, signOut } = useAuthStore();
    const router = useRouter();
    const { t, locale, setLocale } = useTranslation();

    const handleLogout = () => {
        signOut();
        router.replace('/(auth)/login');
    };

    const toggleLanguage = () => {
        const newLang = locale === 'es' ? 'en' : 'es';
        setLocale(newLang);
    };

    return (
        <View className="flex-1 bg-gray-50">
            <View style={{ backgroundColor: theme.colors.primary, paddingBottom: 24 }}>
                <SafeAreaView edges={['top']}>
                    <View className="px-6 pt-4 pb-2">
                        <Text variant="headlineMedium" style={{ fontWeight: 'bold', color: 'white', marginBottom: 4 }}>
                            {t('nav.profile')}
                        </Text>
                        {/* Show role badge if admin */}
                        {user?.role === 'admin' && (
                            <View className="flex-row items-center">
                                <Building2 size={16} color="white" />
                                <Text style={{ color: 'white', marginLeft: 6 }}>
                                    {t('profile.adminOf')} {user.building_id ? 'Edificio...' : 'edificio'}
                                </Text>
                            </View>
                        )}
                    </View>
                </SafeAreaView>
            </View>

            <ScrollView className="flex-1" contentContainerStyle={{ padding: 24 }}>

                {/* User Card */}
                <Card style={{ backgroundColor: 'white', borderRadius: 20, marginBottom: 24, padding: 0 }}>
                    <Card.Content className="flex-row items-center p-4">
                        <View style={{ width: 64, height: 64, borderRadius: 12, backgroundColor: '#E0F2FE', alignItems: 'center', justifyContent: 'center', marginRight: 16 }}>
                            <User size={32} color={theme.colors.primary} />
                        </View>
                        <View>
                            <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>{user?.name || 'María González'}</Text>
                            <Text style={{ color: '#6B7280' }}>{user?.email || 'maria.gonzalez@email.com'}</Text>
                            <Text style={{ color: '#6B7280' }}>+56 9 1234 5678</Text>
                        </View>
                    </Card.Content>
                </Card>

                {/* --- SECCIÓN ADMIN --- */}
                {user?.role === 'admin' && (
                    <>
                        <Text variant="titleMedium" style={{ color: '#6B7280', marginBottom: 12 }}>
                            {t('profile.adminTools')}
                        </Text>
                        <Card style={{ backgroundColor: 'white', borderRadius: 16, marginBottom: 24 }}>
                            <Card.Content style={{ padding: 0 }}>
                                <List.Item
                                    title={t('profile.manageUnits')}
                                    left={() => <View style={{ marginLeft: 16, width: 40, height: 40, borderRadius: 20, backgroundColor: '#F3E8FF', alignItems: 'center', justifyContent: 'center' }}><Home size={20} color="#9333EA" /></View>}
                                    right={() => <View className="justify-center mr-4"><ChevronRight size={20} color="#9CA3AF" /></View>}
                                    onPress={() => router.push('/manage-units')}
                                />
                                <List.Item
                                    title={t('profile.manageAreas')}
                                    left={() => <View style={{ marginLeft: 16, width: 40, height: 40, borderRadius: 20, backgroundColor: '#ECFDF5', alignItems: 'center', justifyContent: 'center' }}><Calendar size={20} color="#10B981" /></View>}
                                    right={() => <View className="justify-center mr-4"><ChevronRight size={20} color="#9CA3AF" /></View>}
                                    onPress={() => router.push('/manage-areas')}
                                    style={{ borderTopWidth: 1, borderTopColor: '#F3F4F6' }}
                                />
                                <List.Item
                                    title={t('profile.createNotice')}
                                    left={() => <View style={{ marginLeft: 16, width: 40, height: 40, borderRadius: 20, backgroundColor: '#EFF6FF', alignItems: 'center', justifyContent: 'center' }}><Bell size={20} color="#3B82F6" /></View>}
                                    right={() => <View className="justify-center mr-4"><ChevronRight size={20} color="#9CA3AF" /></View>}
                                    onPress={() => router.push('/create-notice')}
                                    style={{ borderTopWidth: 1, borderTopColor: '#F3F4F6' }}
                                />
                                <List.Item
                                    title={t('profile.maintenanceFees')}
                                    left={() => <View style={{ marginLeft: 16, width: 40, height: 40, borderRadius: 20, backgroundColor: '#ECFDF5', alignItems: 'center', justifyContent: 'center' }}><CreditCard size={20} color="#10B981" /></View>}
                                    right={() => <View className="justify-center mr-4"><ChevronRight size={20} color="#9CA3AF" /></View>}
                                    onPress={() => router.push('/create-fee')}
                                    style={{ borderTopWidth: 1, borderTopColor: '#F3F4F6' }}
                                />
                            </Card.Content>
                        </Card>
                    </>
                )}

                {/* Sections Title: Unidad */}
                <Text variant="titleMedium" style={{ color: '#6B7280', marginBottom: 12 }}>
                    {t('profile.unit')}
                </Text>

                <Card style={{ backgroundColor: 'white', borderRadius: 16, marginBottom: 24 }}>
                    {/* Building Row */}
                    <View className="flex-row items-center p-4 border-b border-gray-100">
                        <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#E0F2FE', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                            <Building2 size={20} color={theme.colors.primary} />
                        </View>
                        <View className="flex-1">
                            <Text variant="titleSmall" style={{ fontWeight: 'bold' }}>Edificio Los Alamos</Text>
                            <Text variant="bodySmall" style={{ color: '#6B7280' }}>Depto. 402</Text>
                        </View>
                        <View className="bg-green-100 px-3 py-1 rounded-full">
                            <Text style={{ color: '#166534', fontSize: 11, fontWeight: 'bold' }}>{t('role.owner')}</Text>
                        </View>
                    </View>
                </Card>

                {/* Sections Title: Familia */}
                <Text variant="titleMedium" style={{ color: '#6B7280', marginBottom: 12 }}>
                    {t('profile.family')}
                </Text>

                <Card style={{ backgroundColor: 'white', borderRadius: 16, marginBottom: 24 }}>
                    {/* Family Member 1 */}
                    <View className="flex-row items-center p-4 border-b border-gray-100">
                        <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                            <User size={20} color="#4B5563" />
                        </View>
                        <View className="flex-1">
                            <Text variant="titleSmall" style={{ fontWeight: 'bold' }}>Juan González</Text>
                        </View>
                        <View className="bg-gray-100 px-3 py-1 rounded-full">
                            <Text style={{ color: '#4B5563', fontSize: 11, fontWeight: 'bold' }}>{t('role.resident')}</Text>
                        </View>
                    </View>

                    {/* Family Member 2 */}
                    <View className="flex-row items-center p-4">
                        <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                            <User size={20} color="#4B5563" />
                        </View>
                        <View className="flex-1">
                            <Text variant="titleSmall" style={{ fontWeight: 'bold' }}>Ana González</Text>
                        </View>
                        <View className="bg-gray-100 px-3 py-1 rounded-full">
                            <Text style={{ color: '#4B5563', fontSize: 11, fontWeight: 'bold' }}>{t('role.resident')}</Text>
                        </View>
                    </View>
                </Card>

                {/* Sections Title: Configuración */}
                <Text variant="titleMedium" style={{ color: '#6B7280', marginBottom: 12 }}>
                    {t('profile.settings')}
                </Text>

                <Card style={{ backgroundColor: 'white', borderRadius: 16, marginBottom: 32 }}>
                    {/* Language */}
                    <Card.Content style={{ padding: 0 }}>
                        <List.Item
                            title={t('profile.language')}
                            left={() => <View style={{ marginLeft: 16, width: 40, height: 40, borderRadius: 20, backgroundColor: '#E0F2FE', alignItems: 'center', justifyContent: 'center' }}><Globe size={20} color={theme.colors.primary} /></View>}
                            right={() => <View className="flex-row items-center mr-4"><Text style={{ marginRight: 8, color: '#6B7280' }}>{locale === 'es' ? 'Español' : 'English'}</Text><ChevronRight size={20} color="#9CA3AF" /></View>}
                            onPress={toggleLanguage}
                            style={{ paddingVertical: 8 }}
                        />
                        <List.Item
                            title={t('profile.about')}
                            left={() => <View style={{ marginLeft: 16, width: 40, height: 40, borderRadius: 20, backgroundColor: '#E0F2FE', alignItems: 'center', justifyContent: 'center' }}><Info size={20} color={theme.colors.primary} /></View>}
                            right={() => <View className="flex-row items-center mr-4"><Text style={{ marginRight: 8, color: '#6B7280' }}>Versión 1.0.0</Text><ChevronRight size={20} color="#9CA3AF" /></View>}
                            onPress={() => { }}
                            style={{ paddingVertical: 8, borderTopWidth: 1, borderTopColor: '#F3F4F6' }}
                        />
                    </Card.Content>
                </Card>

                {/* Logout */}
                <Button
                    mode="contained"
                    onPress={handleLogout}
                    icon={() => <LogOut size={18} color="#991B1B" />}
                    style={{ backgroundColor: '#FEF2F2', borderRadius: 12, marginBottom: 32 }}
                    labelStyle={{ color: '#991B1B', fontWeight: 'bold' }}
                    contentStyle={{ height: 48 }}
                >
                    {t('profile.logout')}
                </Button>
            </ScrollView>
        </View>
    );
}
