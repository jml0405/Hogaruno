import { useRouter } from 'expo-router';
import { ArrowLeft, Clock, Info, MapPin } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { Button, Checkbox, Text, TextInput, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AddReservableAreaScreen() {
    const theme = useTheme();
    const router = useRouter();

    // Form state
    const [areaName, setAreaName] = useState('');
    const [description, setDescription] = useState('');
    const [startTime, setStartTime] = useState('08:00 AM');
    const [endTime, setEndTime] = useState('10:00 PM');
    const [maxDuration, setMaxDuration] = useState('4');
    const [bufferTime, setBufferTime] = useState('30');
    const [requiresApproval, setRequiresApproval] = useState(false);
    const [rules, setRules] = useState('');

    const handleCreateArea = () => {
        // TODO: Save area to backend
        console.log('Creating area:', { areaName, description, startTime, endTime, maxDuration, bufferTime, requiresApproval, rules });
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
                            <MapPin size={28} color="white" />
                            <Text variant="headlineSmall" style={{ color: 'white', fontWeight: 'bold', marginLeft: 12 }}>
                                Agregar Área Reservable
                            </Text>
                        </View>

                        <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 14, lineHeight: 20 }}>
                            Configura una nueva área para que los residentes puedan reservar
                        </Text>
                    </View>
                </SafeAreaView>
            </View>

            {/* Form Content */}
            <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 24 }}>
                <View className="px-6 -mt-4">
                    {/* Información Básica */}
                    <View className="bg-white rounded-2xl p-5 mb-4" style={{ elevation: 2 }}>
                        <Text variant="titleMedium" style={{ fontWeight: 'bold', color: '#1F2937', marginBottom: 16 }}>
                            Información Básica
                        </Text>

                        <View className="mb-4">
                            <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                                Nombre del Área
                            </Text>
                            <TextInput
                                placeholder="Ej: Área Social, Gazebo, BBQ"
                                value={areaName}
                                onChangeText={setAreaName}
                                mode="flat"
                                underlineColor="transparent"
                                activeUnderlineColor="transparent"
                                style={{ backgroundColor: '#F3F4F6', borderRadius: 12, height: 52 }}
                                theme={{ roundness: 12 }}
                                left={<TextInput.Icon icon={() => <MapPin size={20} color="#9CA3AF" />} />}
                            />
                        </View>

                        <View>
                            <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                                Descripción (Opcional)
                            </Text>
                            <TextInput
                                placeholder="Describe el área y sus facilidades..."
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

                    {/* Horarios Disponibles */}
                    <View className="bg-white rounded-2xl p-5 mb-4" style={{ elevation: 2 }}>
                        <Text variant="titleMedium" style={{ fontWeight: 'bold', color: '#1F2937', marginBottom: 16 }}>
                            Horarios Disponibles
                        </Text>

                        <View className="flex-row gap-x-3">
                            <View className="flex-1">
                                <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                                    Hora Inicio
                                </Text>
                                <Pressable>
                                    <View style={{ backgroundColor: '#F3F4F6', borderRadius: 12, padding: 14, flexDirection: 'row', alignItems: 'center' }}>
                                        <Clock size={20} color="#9CA3AF" />
                                        <Text style={{ marginLeft: 12, color: '#1F2937', fontSize: 15 }}>{startTime}</Text>
                                    </View>
                                </Pressable>
                            </View>

                            <View className="flex-1">
                                <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                                    Hora Fin
                                </Text>
                                <Pressable>
                                    <View style={{ backgroundColor: '#F3F4F6', borderRadius: 12, padding: 14, flexDirection: 'row', alignItems: 'center' }}>
                                        <Clock size={20} color="#9CA3AF" />
                                        <Text style={{ marginLeft: 12, color: '#1F2937', fontSize: 15 }}>{endTime}</Text>
                                    </View>
                                </Pressable>
                            </View>
                        </View>
                    </View>

                    {/* Restricciones */}
                    <View className="bg-white rounded-2xl p-5 mb-4" style={{ elevation: 2 }}>
                        <Text variant="titleMedium" style={{ fontWeight: 'bold', color: '#1F2937', marginBottom: 16 }}>
                            Restricciones
                        </Text>

                        <View className="flex-row gap-x-3 mb-4">
                            <View className="flex-1">
                                <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                                    Duración Máxima (horas)
                                </Text>
                                <TextInput
                                    value={maxDuration}
                                    onChangeText={setMaxDuration}
                                    keyboardType="numeric"
                                    mode="flat"
                                    underlineColor="transparent"
                                    activeUnderlineColor="transparent"
                                    style={{ backgroundColor: '#F3F4F6', borderRadius: 12, height: 52 }}
                                    theme={{ roundness: 12 }}
                                />
                            </View>

                            <View className="flex-1">
                                <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                                    Tiempo de Buffer{'\n'}(minutos)
                                </Text>
                                <TextInput
                                    value={bufferTime}
                                    onChangeText={setBufferTime}
                                    keyboardType="numeric"
                                    mode="flat"
                                    underlineColor="transparent"
                                    activeUnderlineColor="transparent"
                                    style={{ backgroundColor: '#F3F4F6', borderRadius: 12, height: 52 }}
                                    theme={{ roundness: 12 }}
                                />
                            </View>
                        </View>

                        <View className="flex-row items-center mb-4" style={{ backgroundColor: '#EFF6FF', borderRadius: 10, padding: 12 }}>
                            <Info size={16} color="#3B82F6" />
                            <Text style={{ marginLeft: 8, color: '#1E40AF', fontSize: 13 }}>
                                Tiempo entre reservas para limpieza
                            </Text>
                        </View>

                        <Pressable
                            onPress={() => setRequiresApproval(!requiresApproval)}
                            style={{ flexDirection: 'row', alignItems: 'center' }}
                        >
                            <Checkbox
                                status={requiresApproval ? 'checked' : 'unchecked'}
                                onPress={() => setRequiresApproval(!requiresApproval)}
                                color={theme.colors.primary}
                            />
                            <Text style={{ marginLeft: 8, color: '#1F2937', fontSize: 15 }}>
                                Requiere aprobación del administrador
                            </Text>
                        </Pressable>
                    </View>

                    {/* Reglas del Área */}
                    <View className="bg-white rounded-2xl p-5 mb-6" style={{ elevation: 2 }}>
                        <Text variant="titleMedium" style={{ fontWeight: 'bold', color: '#1F2937', marginBottom: 16 }}>
                            Reglas del Área
                        </Text>

                        <TextInput
                            placeholder="Ej: Máximo 50 personas, no se permite música después de las 10pm..."
                            value={rules}
                            onChangeText={setRules}
                            mode="flat"
                            underlineColor="transparent"
                            activeUnderlineColor="transparent"
                            multiline
                            numberOfLines={4}
                            style={{ backgroundColor: '#F3F4F6', borderRadius: 12, paddingTop: 12 }}
                            theme={{ roundness: 12 }}
                        />
                    </View>

                    {/* Action Buttons */}
                    <View className="gap-y-3">
                        <Button
                            mode="contained"
                            onPress={handleCreateArea}
                            contentStyle={{ height: 56 }}
                            style={{ borderRadius: 16, backgroundColor: theme.colors.primary }}
                            labelStyle={{ fontSize: 16, fontWeight: 'bold' }}
                        >
                            Crear Área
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
