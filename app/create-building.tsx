import { useRouter } from 'expo-router';
import { ArrowLeft, Building2, Check, CreditCard, Globe, Lock, MapPin } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { Button, Card, Text, TextInput, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../lib/store';
import { PaymentInfo, SubscriptionPlan } from '../types';

export default function CreateBuildingWizard() {
    const theme = useTheme();
    const router = useRouter();
    const { createBuilding, isLoading } = useAuthStore();

    // Wizard state
    const [currentStep, setCurrentStep] = useState(1);

    // Step 1: Building Info
    const [buildingName, setBuildingName] = useState('');
    const [address, setAddress] = useState('');
    const [country, setCountry] = useState('República Dominicana');
    const [currency, setCurrency] = useState('RD$');

    // Step 2: Plan Selection
    const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan>('base');

    // Step 3: Payment Info
    const [paymentInfo, setPaymentInfo] = useState<PaymentInfo>({
        card_number: '',
        expiry: '',
        cvc: '',
        cardholder_name: ''
    });

    const totalSteps = selectedPlan === 'pro' ? 3 : 2;

    const handleNext = () => {
        if (currentStep === 1 && !buildingName.trim()) return;

        if (currentStep === 2 && selectedPlan === 'base') {
            // Complete onboarding for base plan
            handleComplete();
        } else if (currentStep < totalSteps) {
            setCurrentStep(currentStep + 1);
        } else {
            handleComplete();
        }
    };

    const handleComplete = async () => {
        // Generate a unique code for the building
        // Format: SLUG-RANDOM (e.g. LOSALAMOS-4829)
        const slug = buildingName.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10) || 'BUILDING';
        const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
        const code = `${slug}-${random}`;

        await createBuilding({
            name: buildingName.trim(),
            address: address.trim(),
            code,
            country,
            currency,
            subscription_plan: selectedPlan,
            image_url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=400&auto=format&fit=crop'
        });

        router.replace('/(tabs)');
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        } else {
            router.back();
        }
    };

    return (
        <SafeAreaView className="flex-1" style={{ backgroundColor: theme.colors.primary }}>
            {/* Header */}
            <View className="px-6 py-4">
                <Pressable onPress={handleBack} className="flex-row items-center mb-4">
                    <ArrowLeft size={24} color="white" />
                    <Text style={{ color: 'white', marginLeft: 8, fontSize: 16 }}>Atrás</Text>
                </Pressable>

                <View className="flex-row items-center mb-2">
                    <Building2 size={32} color="white" />
                    <Text variant="headlineSmall" style={{ color: 'white', fontWeight: 'bold', marginLeft: 12 }}>
                        {currentStep === 1 ? 'Información del Edificio' : currentStep === 2 ? 'Selecciona tu Plan' : 'Información de Pago'}
                    </Text>
                </View>

                <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}>
                    {currentStep === 1 ? 'Datos básicos de tu edificio' : currentStep === 2 ? 'Elige el plan que mejor se adapte' : 'Completa tu suscripción'}
                </Text>

                {/* Progress Indicator */}
                <View className="flex-row gap-x-2 mt-4">
                    {Array.from({ length: totalSteps }).map((_, index) => (
                        <View
                            key={index}
                            className="flex-1 h-1 rounded-full"
                            style={{
                                backgroundColor: index < currentStep ? 'white' : 'rgba(255,255,255,0.3)'
                            }}
                        />
                    ))}
                </View>
            </View>

            {/* Content */}
            <ScrollView className="flex-1">
                <View className="bg-gray-50 rounded-t-3xl pt-6 px-6 pb-8 min-h-full">
                    {currentStep === 1 && <BuildingInfoStep
                        buildingName={buildingName}
                        setBuildingName={setBuildingName}
                        address={address}
                        setAddress={setAddress}
                        country={country}
                        setCountry={setCountry}
                        currency={currency}
                        setCurrency={setCurrency}
                        onNext={handleNext}
                        isLoading={isLoading}
                        theme={theme}
                    />}

                    {currentStep === 2 && <PlanSelectionStep
                        selectedPlan={selectedPlan}
                        setSelectedPlan={setSelectedPlan}
                        onNext={handleNext}
                        isLoading={isLoading}
                        theme={theme}
                    />}

                    {currentStep === 3 && <PaymentInfoStep
                        paymentInfo={paymentInfo}
                        setPaymentInfo={setPaymentInfo}
                        selectedPlan={selectedPlan}
                        onComplete={handleComplete}
                        isLoading={isLoading}
                        theme={theme}
                    />}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

// Step 1: Building Info
function BuildingInfoStep({ buildingName, setBuildingName, address, setAddress, country, setCountry, currency, setCurrency, onNext, isLoading, theme }: any) {
    return (
        <View>
            <View className="gap-y-5 mb-8">
                {/* Building Name */}
                <View>
                    <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                        Nombre del Edificio
                    </Text>
                    <TextInput
                        placeholder="Ej: Edificio Los Alamos"
                        value={buildingName}
                        onChangeText={setBuildingName}
                        mode="flat"
                        underlineColor="transparent"
                        activeUnderlineColor="transparent"
                        style={{ backgroundColor: '#F3F4F6', borderRadius: 12, height: 52 }}
                        theme={{ roundness: 12 }}
                        left={<TextInput.Icon icon={() => <Building2 size={20} color="#9CA3AF" />} />}
                    />
                </View>

                {/* Address (Optional) */}
                <View>
                    <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                        Dirección (Opcional)
                    </Text>
                    <TextInput
                        placeholder="Av. Principal 123"
                        value={address}
                        onChangeText={setAddress}
                        mode="flat"
                        underlineColor="transparent"
                        activeUnderlineColor="transparent"
                        style={{ backgroundColor: '#F3F4F6', borderRadius: 12, height: 52 }}
                        theme={{ roundness: 12 }}
                        left={<TextInput.Icon icon={() => <MapPin size={20} color="#9CA3AF" />} />}
                    />
                </View>

                {/* Country & Currency */}
                <View className="flex-row gap-x-3">
                    <View className="flex-1">
                        <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                            País
                        </Text>
                        <View className="bg-gray-100 rounded-xl p-4 flex-row items-center">
                            <Globe size={20} color="#9CA3AF" />
                            <Text style={{ marginLeft: 12, color: '#1F2937' }}>{country}</Text>
                        </View>
                    </View>

                    <View style={{ width: 100 }}>
                        <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                            Moneda
                        </Text>
                        <View className="bg-gray-100 rounded-xl p-4 flex-row items-center justify-center">
                            <Text style={{ color: '#1F2937', fontWeight: '600' }}>{currency}</Text>
                        </View>
                    </View>
                </View>
            </View>

            <Button
                mode="contained"
                onPress={onNext}
                disabled={!buildingName.trim() || isLoading}
                loading={isLoading}
                contentStyle={{ height: 56 }}
                style={{ borderRadius: 16, backgroundColor: theme.colors.primary, elevation: 2 }}
                labelStyle={{ fontSize: 16, fontWeight: 'bold' }}
            >
                Continuar
            </Button>
        </View>
    );
}

// Step 2: Plan Selection
function PlanSelectionStep({ selectedPlan, setSelectedPlan, onNext, isLoading, theme }: any) {
    return (
        <View>
            <View className="gap-y-4 mb-8">
                {/* Plan Base */}
                <Pressable onPress={() => setSelectedPlan('base')}>
                    <Card
                        style={{
                            borderRadius: 20,
                            borderWidth: 2,
                            borderColor: selectedPlan === 'base' ? theme.colors.primary : '#E5E7EB',
                            backgroundColor: 'white',
                            elevation: 0
                        }}
                    >
                        <Card.Content style={{ padding: 20 }}>
                            <View className="flex-row justify-between items-start mb-3">
                                <View>
                                    <Text variant="titleMedium" style={{ fontWeight: 'bold', color: '#1F2937' }}>
                                        Plan Base
                                    </Text>
                                    <Text variant="bodySmall" style={{ color: '#9CA3AF' }}>
                                        Hasta 20 unidades
                                    </Text>
                                </View>
                                {selectedPlan === 'base' && (
                                    <View className="w-8 h-8 rounded-full items-center justify-center" style={{ backgroundColor: theme.colors.primary }}>
                                        <Check size={18} color="white" />
                                    </View>
                                )}
                            </View>

                            <Text variant="headlineSmall" style={{ fontWeight: 'bold', color: theme.colors.primary, marginBottom: 16 }}>
                                Gratis
                            </Text>

                            <View className="gap-y-2">
                                {['Gestión de reservas', 'Avisos a residentes', 'Registro de pagos', 'Hasta 20 unidades'].map((feature, idx) => (
                                    <View key={idx} className="flex-row items-center">
                                        <Check size={16} color={theme.colors.primary} />
                                        <Text style={{ marginLeft: 8, color: '#4B5563' }}>{feature}</Text>
                                    </View>
                                ))}
                            </View>
                        </Card.Content>
                    </Card>
                </Pressable>

                {/* Plan Pro */}
                <Pressable onPress={() => setSelectedPlan('pro')}>
                    <Card
                        style={{
                            borderRadius: 20,
                            borderWidth: 2,
                            borderColor: selectedPlan === 'pro' ? theme.colors.primary : '#E5E7EB',
                            backgroundColor: 'white',
                            elevation: 0
                        }}
                    >
                        <View className="absolute top-4 right-4 bg-primary rounded-full px-3 py-1" style={{ backgroundColor: theme.colors.primary }}>
                            <Text style={{ color: 'white', fontSize: 12, fontWeight: '600' }}>Más popular</Text>
                        </View>

                        <Card.Content style={{ padding: 20 }}>
                            <View className="flex-row justify-between items-start mb-3">
                                <View>
                                    <Text variant="titleMedium" style={{ fontWeight: 'bold', color: '#1F2937' }}>
                                        Plan Pro
                                    </Text>
                                    <Text variant="bodySmall" style={{ color: '#9CA3AF' }}>
                                        Más de 20 unidades
                                    </Text>
                                </View>
                                {selectedPlan === 'pro' && (
                                    <View className="w-8 h-8 rounded-full items-center justify-center" style={{ backgroundColor: theme.colors.primary }}>
                                        <Check size={18} color="white" />
                                    </View>
                                )}
                            </View>

                            <Text variant="headlineSmall" style={{ fontWeight: 'bold', color: theme.colors.primary, marginBottom: 16 }}>
                                RD$ 20/mes
                            </Text>

                            <View className="gap-y-2">
                                {['Todo lo del Plan Base', 'Unidades ilimitadas', 'Reportes avanzados', 'Soporte prioritario'].map((feature, idx) => (
                                    <View key={idx} className="flex-row items-center">
                                        <Check size={16} color={theme.colors.primary} />
                                        <Text style={{ marginLeft: 8, color: '#4B5563' }}>{feature}</Text>
                                    </View>
                                ))}
                            </View>
                        </Card.Content>
                    </Card>
                </Pressable>
            </View>

            <Button
                mode="contained"
                onPress={onNext}
                disabled={isLoading}
                loading={isLoading}
                contentStyle={{ height: 56 }}
                style={{ borderRadius: 16, backgroundColor: theme.colors.primary, elevation: 2 }}
                labelStyle={{ fontSize: 16, fontWeight: 'bold' }}
            >
                {selectedPlan === 'base' ? 'Finalizar' : 'Continuar'}
            </Button>
        </View>
    );
}

// Step 3: Payment Info
function PaymentInfoStep({ paymentInfo, setPaymentInfo, selectedPlan, onComplete, isLoading, theme }: any) {
    return (
        <View>
            {/* Selected Plan Summary */}
            <View className="bg-white rounded-2xl p-4 mb-6 flex-row justify-between items-center">
                <Text variant="bodyMedium" style={{ color: '#6B7280' }}>Plan seleccionado</Text>
                <View className="flex-row items-center">
                    <Text variant="titleMedium" style={{ fontWeight: 'bold', color: '#1F2937', marginRight: 8 }}>Plan Pro</Text>
                    <Text variant="titleMedium" style={{ fontWeight: 'bold', color: theme.colors.primary }}>RD$ 20/mes</Text>
                </View>
            </View>

            <View className="gap-y-5 mb-6">
                {/* Card Number */}
                <View>
                    <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                        Número de Tarjeta
                    </Text>
                    <TextInput
                        placeholder="1234 5678 9012 3456"
                        value={paymentInfo.card_number}
                        onChangeText={(text) => setPaymentInfo({ ...paymentInfo, card_number: text })}
                        keyboardType="numeric"
                        mode="flat"
                        underlineColor="transparent"
                        activeUnderlineColor="transparent"
                        style={{ backgroundColor: '#F3F4F6', borderRadius: 12, height: 52 }}
                        theme={{ roundness: 12 }}
                        left={<TextInput.Icon icon={() => <CreditCard size={20} color="#9CA3AF" />} />}
                    />
                </View>

                {/* Expiry & CVC */}
                <View className="flex-row gap-x-3">
                    <View className="flex-1">
                        <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                            Vencimiento
                        </Text>
                        <TextInput
                            placeholder="MM/YY"
                            value={paymentInfo.expiry}
                            onChangeText={(text) => setPaymentInfo({ ...paymentInfo, expiry: text })}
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
                            CVC
                        </Text>
                        <TextInput
                            placeholder="123"
                            value={paymentInfo.cvc}
                            onChangeText={(text) => setPaymentInfo({ ...paymentInfo, cvc: text })}
                            keyboardType="numeric"
                            mode="flat"
                            underlineColor="transparent"
                            activeUnderlineColor="transparent"
                            style={{ backgroundColor: '#F3F4F6', borderRadius: 12, height: 52 }}
                            theme={{ roundness: 12 }}
                            maxLength={3}
                        />
                    </View>
                </View>

                {/* Cardholder Name */}
                <View>
                    <Text variant="labelMedium" style={{ marginBottom: 8, fontWeight: '600', color: '#1F2937' }}>
                        Nombre en la Tarjeta
                    </Text>
                    <TextInput
                        placeholder="Juan Pérez"
                        value={paymentInfo.cardholder_name}
                        onChangeText={(text) => setPaymentInfo({ ...paymentInfo, cardholder_name: text })}
                        mode="flat"
                        underlineColor="transparent"
                        activeUnderlineColor="transparent"
                        style={{ backgroundColor: '#F3F4F6', borderRadius: 12, height: 52 }}
                        theme={{ roundness: 12 }}
                    />
                </View>
            </View>

            {/* Security Badge */}
            <View className="flex-row items-center justify-center mb-8">
                <Lock size={16} color="#9CA3AF" />
                <Text style={{ marginLeft: 8, color: '#9CA3AF', fontSize: 13 }}>Pago seguro encriptado</Text>
            </View>

            <Button
                mode="contained"
                onPress={onComplete}
                disabled={isLoading || !paymentInfo.card_number || !paymentInfo.expiry || !paymentInfo.cvc || !paymentInfo.cardholder_name}
                loading={isLoading}
                contentStyle={{ height: 56 }}
                style={{ borderRadius: 16, backgroundColor: theme.colors.primary, elevation: 2 }}
                labelStyle={{ fontSize: 16, fontWeight: 'bold' }}
            >
                Confirmar Pago
            </Button>
        </View>
    );
}
