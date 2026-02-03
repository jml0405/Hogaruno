import { useRouter } from 'expo-router';
import { ArrowLeft, Bell, Calendar, Clock, FileText, Users } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { Button, RadioButton, Text, TextInput, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

type NoticeType = 'general' | 'maintenance' | 'fumigation' | 'urgent';

export default function CreateNoticeScreen() {
    const theme = useTheme();
    const router = useRouter();

    // Form state
    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');
    const [noticeType, setNoticeType] = useState<NoticeType>('general');
    const [audience, setAudience] = useState<'all' | 'specific'>('all');
    const [publishDate, setPublishDate] = useState('');
    const [publishTime, setPublishTime] = useState('');

    const handlePublish = () => {
        console.log('Publishing notice:', { title, message, noticeType, audience, publishDate, publishTime });
        router.back();
    };

    const noticeTypes = [
        { id: 'general', label: 'General', icon: Bell, color: '#3B82F6', bgColor: '#EFF6FF' },
        { id: 'maintenance', label: 'Mantenimiento', icon: Bell, color: '#F97316', bgColor: '#FFF7ED' },
        { id: 'fumigation', label: 'Fumigación', icon: Bell, color: '#10B981', bgColor: '#ECFDF5' },
        { id: 'urgent', label: 'Urgente', icon: Bell, color: '#EF4444', bgColor: '#FEF2F2' },
    ];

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
                            <Bell size={28} color="white" />
                            <Text variant="headlineSmall" style={{ color: 'white', fontWeight: 'bold', marginLeft: 12 }}>
                                Crear Aviso
                            </Text>
                        </View>

                        <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 14, lineHeight: 20 }}>
                            Comunica información importante a los residentes
                        </Text>
                    </View>
                </SafeAreaView>
            </View>

            {/* Form Content */}
            <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 24 }}>
                <View className="px-6 -mt-4">
                    {/* Información del Aviso */}
                    <View className="bg-white rounded-2xl p-5 mb-4" style={{ elevation: 2 }}>
                        <Text variant="titleMedium" style={{ fontWeight: 'bold', color: '#1F2937', marginBottom: 16 }}>
                            Información del Aviso
                        </Text>

                        <View className="mb-4">
                            <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                                Título
                            </Text>
                            <TextInput
                                placeholder="Ej: Mantenimiento de ascensores"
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

                        <View>
                            <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                                Mensaje
                            </Text>
                            <TextInput
                                placeholder="Escribe el contenido del aviso..."
                                value={message}
                                onChangeText={setMessage}
                                mode="flat"
                                underlineColor="transparent"
                                activeUnderlineColor="transparent"
                                multiline
                                numberOfLines={5}
                                style={{ backgroundColor: '#F3F4F6', borderRadius: 12, paddingTop: 12 }}
                                theme={{ roundness: 12 }}
                            />
                        </View>
                    </View>

                    {/* Tipo de Aviso */}
                    <View className="bg-white rounded-2xl p-5 mb-4" style={{ elevation: 2 }}>
                        <Text variant="titleMedium" style={{ fontWeight: 'bold', color: '#1F2937', marginBottom: 16 }}>
                            Tipo de Aviso
                        </Text>

                        <View className="flex-row flex-wrap gap-3">
                            {noticeTypes.map((type) => {
                                const Icon = type.icon;
                                const isSelected = noticeType === type.id;

                                return (
                                    <Pressable
                                        key={type.id}
                                        onPress={() => setNoticeType(type.id as NoticeType)}
                                        style={{
                                            width: '47%',
                                            backgroundColor: isSelected ? type.bgColor : '#F9FAFB',
                                            borderRadius: 16,
                                            padding: 16,
                                            borderWidth: 2,
                                            borderColor: isSelected ? type.color : 'transparent',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            minHeight: 80,
                                        }}
                                    >
                                        <Icon size={24} color={type.color} />
                                        <Text style={{
                                            marginTop: 8,
                                            fontWeight: '600',
                                            color: '#1F2937',
                                            fontSize: 14
                                        }}>
                                            {type.label}
                                        </Text>
                                    </Pressable>
                                );
                            })}
                        </View>
                    </View>

                    {/* Audiencia */}
                    <View className="bg-white rounded-2xl p-5 mb-4" style={{ elevation: 2 }}>
                        <Text variant="titleMedium" style={{ fontWeight: 'bold', color: '#1F2937', marginBottom: 16 }}>
                            Audiencia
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
                                        Todo el edificio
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

                    {/* Programación (Opcional) */}
                    <View className="bg-white rounded-2xl p-5 mb-6" style={{ elevation: 2 }}>
                        <Text variant="titleMedium" style={{ fontWeight: 'bold', color: '#1F2937', marginBottom: 8 }}>
                            Programación (Opcional)
                        </Text>

                        <Text style={{ color: '#6B7280', fontSize: 13, marginBottom: 16 }}>
                            Dejar vacío para publicar inmediatamente
                        </Text>

                        <View className="flex-row gap-x-3">
                            <View className="flex-1">
                                <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                                    Fecha de publicación
                                </Text>
                                <Pressable>
                                    <View style={{ backgroundColor: '#F3F4F6', borderRadius: 12, padding: 14, flexDirection: 'row', alignItems: 'center' }}>
                                        <Calendar size={20} color="#9CA3AF" />
                                        <Text style={{ marginLeft: 12, color: '#9CA3AF', fontSize: 14 }}>mm/dd/yyyy</Text>
                                    </View>
                                </Pressable>
                            </View>

                            <View className="flex-1">
                                <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                                    Hora
                                </Text>
                                <Pressable>
                                    <View style={{ backgroundColor: '#F3F4F6', borderRadius: 12, padding: 14, flexDirection: 'row', alignItems: 'center' }}>
                                        <Clock size={20} color="#9CA3AF" />
                                        <Text style={{ marginLeft: 12, color: '#9CA3AF', fontSize: 14 }}>--:-- --</Text>
                                    </View>
                                </Pressable>
                            </View>
                        </View>
                    </View>

                    {/* Action Buttons */}
                    <View className="gap-y-3">
                        <Button
                            mode="contained"
                            onPress={handlePublish}
                            contentStyle={{ height: 56 }}
                            style={{ borderRadius: 16, backgroundColor: theme.colors.primary }}
                            labelStyle={{ fontSize: 16, fontWeight: 'bold' }}
                        >
                            Publicar Aviso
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
