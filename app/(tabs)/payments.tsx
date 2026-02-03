// ... imports
import { CreditCard, Download, Upload } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';
import { Button, Card, Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from '../../hooks/useTranslation';
import { useAuthStore } from '../../lib/store';

export default function PaymentsScreen() {
    const theme = useTheme();
    const { t } = useTranslation();
    const { fetchExpenses, user } = useAuthStore();
    const [expenses, setExpenses] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const loadData = async () => {
        setLoading(true);
        try {
            const data = await fetchExpenses();
            setExpenses(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, [user?.unit_id]); // Re-fetch if unit changes

    const pendingExpenses = expenses.filter(e => e.status === 'pending');
    const historyExpenses = expenses.filter(e => e.status !== 'pending');

    // Helper to format currency
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('es-DO', { style: 'currency', currency: 'DOP' }).format(amount);
    };

    // Helper to format date
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString();
    };


    return (
        <View className="flex-1 bg-gray-50">
            <View style={{ backgroundColor: theme.colors.primary, paddingBottom: 24 }}>
                <SafeAreaView edges={['top']}>
                    <View className="px-6 pt-4 pb-2">
                        <Text variant="headlineMedium" style={{ color: 'white', fontWeight: 'bold' }}>
                            {t('nav.payments') as string}
                        </Text>
                    </View>
                </SafeAreaView>
            </View>

            <ScrollView
                className="flex-1"
                contentContainerStyle={{ padding: 24 }}
                refreshControl={<RefreshControl refreshing={loading} onRefresh={loadData} colors={[theme.colors.primary]} />}
            >

                {/* Pendientes */}
                <Text variant="titleMedium" style={{ fontWeight: 'bold', marginBottom: 12, color: '#1F2937' }}>
                    {t('payments.pending') as string}
                </Text>

                {pendingExpenses.length === 0 ? (
                    <Card style={{ backgroundColor: 'white', borderRadius: 24, marginBottom: 32 }}>
                        <Card.Content style={{ padding: 24, alignItems: 'center' }}>
                            <View className="w-12 h-12 rounded-full bg-green-50 items-center justify-center mb-4">
                                <CreditCard size={24} color="#10B981" />
                            </View>
                            <Text style={{ color: '#6B7280' }}>Al día! No tienes pagos pendientes.</Text>
                        </Card.Content>
                    </Card>
                ) : (
                    pendingExpenses.map((expense) => (
                        <Card key={expense.id} style={{ backgroundColor: 'white', borderRadius: 24, marginBottom: 32 }}>
                            <Card.Content style={{ padding: 24 }}>
                                <View className="flex-row items-center mb-4">
                                    <View className="w-12 h-12 rounded-full bg-orange-100 items-center justify-center mr-4">
                                        <CreditCard size={24} color="#EA580C" />
                                    </View>
                                    <View className="flex-1">
                                        <View className="flex-row justify-between items-center">
                                            <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>
                                                {/* Could format period better */}
                                                Gastos Comunes {formatDate(expense.period)}
                                            </Text>
                                            <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#10B981' }}>
                                                {formatCurrency(expense.amount)}
                                            </Text>
                                        </View>
                                        <Text style={{ color: '#6B7280', fontSize: 13 }}>
                                            {t('payments.due') as string} {formatDate(expense.due_date)}
                                        </Text>
                                    </View>
                                </View>

                                <View className="flex-row self-start mb-6">
                                    <View className="bg-orange-100 px-3 py-1 rounded-full">
                                        <Text style={{ color: '#EA580C', fontSize: 12, fontWeight: 'bold' }}>{t('payments.statusPending') as string}</Text>
                                    </View>
                                </View>

                                <Button
                                    mode="outlined"
                                    onPress={() => { /* Implement payment flow or details */ }}
                                    icon={() => <Upload size={18} color={theme.colors.primary} />}
                                    style={{ borderColor: theme.colors.primary, borderRadius: 12 }}
                                    labelStyle={{ color: theme.colors.primary }}
                                >
                                    {t('payments.uploadReceipt') as string}
                                </Button>
                            </Card.Content>
                        </Card>
                    ))
                )}

                {/* Historial */}
                <Text variant="titleMedium" style={{ fontWeight: 'bold', marginBottom: 12, color: '#1F2937' }}>
                    {t('payments.history') as string}
                </Text>

                {historyExpenses.length === 0 ? (
                    <Text style={{ color: '#9CA3AF' }}>No hay historial de pagos.</Text>
                ) : (
                    historyExpenses.map((expense) => (
                        <Card key={expense.id} style={{ backgroundColor: 'white', borderRadius: 16, marginBottom: 12 }}>
                            <Card.Content className="flex-row items-center p-4">
                                <View className="w-10 h-10 rounded-full bg-green-100 items-center justify-center mr-3">
                                    <CreditCard size={20} color="#10B981" />
                                </View>
                                <View className="flex-1">
                                    <View className="flex-row justify-between">
                                        <Text variant="titleSmall" style={{ fontWeight: 'bold' }}>
                                            Gastos {formatDate(expense.period)}
                                        </Text>
                                        <Text variant="titleSmall" style={{ fontWeight: 'bold' }}>
                                            {formatCurrency(expense.amount)}
                                        </Text>
                                    </View>
                                    <Text style={{ color: '#6B7280', fontSize: 12, marginBottom: 4 }}>
                                        {t('payments.paid') as string} {expense.paid_at ? formatDate(expense.paid_at) : '-'}
                                    </Text>
                                    <View className="flex-row justify-between items-center mt-1">
                                        <View className="bg-green-100 px-2 py-0.5 rounded-full">
                                            <Text style={{ color: '#10B981', fontSize: 10, fontWeight: 'bold' }}>{t('payments.statusPaid') as string}</Text>
                                        </View>
                                        <View className="flex-row items-center">
                                            <Download size={14} color={theme.colors.primary} />
                                            <Text style={{ color: theme.colors.primary, fontSize: 12, marginLeft: 4 }}>{t('payments.download') as string}</Text>
                                        </View>
                                    </View>
                                </View>
                            </Card.Content>
                        </Card>
                    ))
                )}

            </ScrollView>
        </View>
    );
}
