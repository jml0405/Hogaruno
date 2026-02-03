import { useRouter } from 'expo-router';
import { ArrowLeft, Calendar, CreditCard, DollarSign, FileText, Users } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { Button, RadioButton, Text, TextInput, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CreateFeeScreen() {
    const theme = useTheme();
    const router = useRouter();

    // Form state
    const [amount, setAmount] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [audience, setAudience] = useState<'all' | 'specific'>('all');

    const handleCreateFee = () => {
        console.log('Creating fee:', { amount, dueDate, title, description, audience });
        router.back();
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
                            <CreditCard size={28} color="white" />
                            <Text variant="headlineSmall" style={{ color: 'white', fontWeight: 'bold', marginLeft: 12 }}>
                                Crear Cuota de Mantenimiento
                            </Text>
                        </View>

                        <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 14, lineHeight: 20 }}>
                            Configura la cuota mensual para los residentes
                        </Text>
                    </View>
                </SafeAreaView>
            </View>

            {/* Form Content */}
            <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 24 }}>
                <View className="px-6 -mt-4">
                    {/* Información de la Cuota */}
                    <View className="bg-white rounded-2xl p-5 mb-4" style={{ elevation: 2 }}>
                        <Text variant="titleMedium" style={{ fontWeight: 'bold', color: '#1F2937', marginBottom: 16 }}>
                            Información de la Cuota
                        </Text>

                        <View className="mb-4">
                            <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                                Título
                            </Text>
                            <TextInput
                                placeholder="Ej: Cuota de Marzo 2024"
                                value={title}
                                onChangeText={setTitle}
                                mode="flat"
                                underlineColor="transparent"
                                activeUnderlineColor="transparent"
                                style={{ backgroundColor: '#F3F4F6', borderRadius: 12, height: 52 }}
                                theme={{ roundness: 12 }}
                                left={<TextInput.Icon icon={() => <FileText size={20} color="#9CA3AF" />} />}
                            />
                        </View>

                        <View className="mb-4">
                            <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                                Monto (RD$)
                            </Text>
                            <TextInput
                                placeholder="10,000.00"
                                value={amount}
                                onChangeText={setAmount}
                                keyboardType="numeric"
                                mode="flat"
                                underlineColor="transparent"
                                activeUnderlineColor="transparent"
                                style={{ backgroundColor: '#F3F4F6', borderRadius: 12, height: 52 }}
                                theme={{ roundness: 12 }}
                                left={<TextInput.Icon icon={() => <DollarSign size={20} color="#9CA3AF" />} />}
                            />
                        </View>

                        <View className="mb-4">
                            <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                                Fecha de Vencimiento
                            </Text>
                            <Pressable>
                                <View style={{ backgroundColor: '#F3F4F6', borderRadius: 12, padding: 14, flexDirection: 'row', alignItems: 'center', height: 52 }}>
                                    <Calendar size={20} color="#9CA3AF" />
                                    <Text style={{ marginLeft: 12, color: dueDate ? '#1F2937' : '#9CA3AF', fontSize: 15 }}>
                                        {dueDate || 'Seleccionar fecha'}
                                    </Text>
                                </View>
                            </Pressable>
                        </View>

                        <View>
                            <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                                Descripción (Opcional)
                            </Text>
                            <TextInput
                                placeholder="Describe los conceptos incluidos en esta cuota..."
                                value={description}
                                onChangeText={setDescription}
                                mode="flat"
                                underlineColor="transparent"
                                activeUnderlineColor="transparent"
                                multiline
                                numberOfLines={4}
                                style={{ backgroundColor: '#F3F4F6', borderRadius: 12, paddingTop: 12 }}
                                theme={{ roundness: 12 }}
                            />
                        </View>
                    </View>

                    {/* Aplicar a */}
                    <View className="bg-white rounded-2xl p-5 mb-6" style={{ elevation: 2 }}>
                        <Text variant="titleMedium" style={{ fontWeight: 'bold', color: '#1F2937', marginBottom: 16 }}>
                            Aplicar a
                        </Text>

                        <RadioButton.Group onValueChange={value => setAudience(value as 'all' | 'specific')} value={audience}>
                            <Pressable
                                onPress={() => setAudience('all')}
                                style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}
                            >
                                <RadioButton value="all" color={theme.colors.primary} />
                                <View className="flex-row items-center ml-2">
                                    <Users size={18} color="#6B7280" />
                                    <Text style={{ marginLeft: 8, color: '#1F2937', fontSize: 15 }}>
                                        Todas las unidades
                                    </Text>
                                </View>
                            </Pressable>

                            <Pressable
                                onPress={() => setAudience('specific')}
                                style={{ flexDirection: 'row', alignItems: 'center' }}
                            >
                                <RadioButton value="specific" color={theme.colors.primary} />
                                <Text style={{ marginLeft: 8, color: '#1F2937', fontSize: 15 }}>
                                    Unidades específicas
                                </Text>
                            </Pressable>
                        </RadioButton.Group>
                    </View>

                    {/* Action Buttons */}
                    <View className="gap-y-3">
                        <Button
                            mode="contained"
                            onPress={handleCreateFee}
                            contentStyle={{ height: 56 }}
                            style={{ borderRadius: 16, backgroundColor: theme.colors.primary }}
                            labelStyle={{ fontSize: 16, fontWeight: 'bold' }}
                        >
                            Crear Cuota
                        </Button>

                        <Button
                            mode="outlined"
                            onPress={() => router.back()}
                            contentStyle={{ height: 56 }}
                            style={{ borderRadius: 16, borderColor: '#D1D5DB' }}
                            labelStyle={{ fontSize: 16, fontWeight: '600', color: '#6B7280' }}
                        >
                            Cancelar
                        </Button>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}
