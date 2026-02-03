// ... imports
import { AlertTriangle, Bell, Info, Wrench } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';
import { Card, Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from '../../hooks/useTranslation';
import { useAuthStore } from '../../lib/store';

export default function NoticesScreen() {
    const theme = useTheme();
    const { t } = useTranslation();
    const { fetchNotices } = useAuthStore();
    const [notices, setNotices] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const loadData = async () => {
        setLoading(true);
        try {
            const data = await fetchNotices();
            setNotices(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const getIcon = (type: string) => {
        switch (type) {
            case 'maintenance': return <Wrench size={24} color="#F97316" />;
            case 'payment': return <AlertTriangle size={24} color="#EF4444" />;
            case 'info': return <Info size={24} color="#3B82F6" />;
            case 'alert': return <AlertTriangle size={24} color="#EF4444" />;
            default: return <Bell size={24} color={theme.colors.primary} />;
        }
    };

    const getBgColor = (type: string) => {
        switch (type) {
            case 'maintenance': return '#FFEDD5'; // orange-100
            case 'payment': return '#FEE2E2'; // red-100
            case 'info': return '#DBEAFE'; // blue-100
            case 'alert': return '#FEE2E2'; // red-100
            default: return '#E0E7FF'; // indigo-100
        }
    };

    // Helper to format date
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString() + ' • ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <View className="flex-1 bg-gray-50">
            <View style={{ backgroundColor: theme.colors.primary, paddingBottom: 24 }}>
                <SafeAreaView edges={['top']}>
                    <View className="px-6 pt-4 pb-2">
                        <Text variant="headlineMedium" style={{ color: 'white', fontWeight: 'bold' }}>
                            {t('nav.notices') as string}
                        </Text>
                        <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14, marginTop: 4 }}>
                            {t('notices.markAllRead') as string}
                        </Text>
                    </View>
                </SafeAreaView>
            </View>

            <ScrollView
                className="flex-1"
                contentContainerStyle={{ padding: 24 }}
                refreshControl={<RefreshControl refreshing={loading} onRefresh={loadData} colors={[theme.colors.primary]} />}
            >

                {notices.length === 0 ? (
                    <View className="items-center py-8">
                        <Text style={{ color: '#9CA3AF' }}>No hay avisos recientes.</Text>
                    </View>
                ) : (
                    notices.map((notice) => (
                        <Card key={notice.id} style={{ backgroundColor: 'white', borderRadius: 16, marginBottom: 16 }}>
                            <Card.Content className="flex-row items-start pt-4 pb-4">
                                <View style={{
                                    width: 48, height: 48, borderRadius: 24,
                                    backgroundColor: getBgColor(notice.type),
                                    alignItems: 'center', justifyContent: 'center', marginRight: 16
                                }}>
                                    {getIcon(notice.type)}
                                </View>
                                <View className="flex-1">
                                    <View className="flex-row justify-between items-start">
                                        <Text variant="titleSmall" style={{ fontWeight: 'bold', marginBottom: 4, flex: 1 }}>
                                            {notice.title}
                                        </Text>
                                        {/* New indicator dot logic could be added here */}
                                        <View className="w-2 h-2 rounded-full bg-green-500 mt-2" />
                                    </View>
                                    <Text variant="bodySmall" style={{ color: '#4B5563', marginBottom: 6 }}>
                                        {notice.content}
                                    </Text>
                                    <Text variant="labelSmall" style={{ color: '#6B7280' }}>
                                        {formatDate(notice.created_at)}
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
