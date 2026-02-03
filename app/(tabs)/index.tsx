import { useRouter } from 'expo-router';
import { Bell, Building2, Calendar, CreditCard, DollarSign, Plus, Users } from 'lucide-react-native';
import { Pressable, ScrollView, View } from 'react-native';
import { Card, Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../../lib/store';

export default function HomeScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { user, building } = useAuthStore();
  const isAdmin = user?.role === 'admin';

  if (!isAdmin) {
    // Resident home screen
    return (
      <View className="flex-1 bg-gray-50">
        {/* Teal Gradient Header */}
        <View style={{ backgroundColor: theme.colors.primary, paddingBottom: 32 }}>
          <SafeAreaView edges={['top']}>
            <View className="px-6 pt-4">
              {/* Greeting */}
              <View className="flex-row items-center justify-between mb-6">
                <View>
                  <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 16, marginBottom: 4 }}>
                    Hola,
                  </Text>
                  <Text variant="headlineMedium" style={{ color: 'white', fontWeight: 'bold' }}>
                    {user?.name || 'Residente'}
                  </Text>
                </View>
                <View className="w-12 h-12 bg-white/20 rounded-xl items-center justify-center">
                  <Building2 size={24} color="white" />
                </View>
              </View>

              {/* Building & Unit Info Card */}
              <View className="bg-white/10 rounded-2xl p-4 backdrop-blur">
                <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 14, marginBottom: 2 }}>
                  {building?.name || 'Edificio Los Alamos'}
                </Text>
                <Text style={{ color: 'white', fontSize: 18, fontWeight: '600' }}>
                  Depto. {user?.unit || '402'}
                </Text>
              </View>
            </View>
          </SafeAreaView>
        </View>

        {/* Content */}
        <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 24 }}>
          {/* Próximas Reservas */}
          <View className="mb-6 mt-4">
            <View className="px-6">
              <View className="flex-row items-center justify-between mb-4">
                <View className="flex-row items-center">
                  <Calendar size={20} color={theme.colors.primary} />
                  <Text variant="titleMedium" style={{ fontWeight: 'bold', color: '#1F2937', marginLeft: 8 }}>
                    Próximas Reservas
                  </Text>
                </View>
                <Pressable className="flex-row items-center" onPress={() => router.push('/reservations')}>
                  <Text style={{ color: theme.colors.primary, fontSize: 14, fontWeight: '600' }}>Ver todo</Text>
                  <Text style={{ color: theme.colors.primary, marginLeft: 4 }}>›</Text>
                </Pressable>
              </View>

              <Pressable className="bg-white rounded-2xl p-4" style={{ elevation: 1 }} onPress={() => router.push('/reservations')}>
                <View className="flex-row items-center justify-between">
                  <View className="flex-1">
                    <Text style={{ fontSize: 16, fontWeight: '600', color: '#1F2937', marginBottom: 6 }}>
                      Quincho
                    </Text>
                    <Text style={{ fontSize: 13, color: '#6B7280', marginBottom: 8 }}>
                      15 Feb, 2026 • 18:00 - 22:00
                    </Text>
                    <View className="bg-green-100 rounded-full px-3 py-1 self-start">
                      <Text style={{ color: '#059669', fontSize: 11, fontWeight: '600' }}>Aprobada</Text>
                    </View>
                  </View>
                  <Text style={{ color: '#9CA3AF', fontSize: 20 }}>›</Text>
                </View>
              </Pressable>
            </View>
          </View>

          {/* Últimos Avisos */}
          <View className="mb-6 px-6">
            <View className="flex-row items-center justify-between mb-4">
              <View className="flex-row items-center">
                <Bell size={20} color={theme.colors.primary} />
                <Text variant="titleMedium" style={{ fontWeight: 'bold', color: '#1F2937', marginLeft: 8 }}>
                  Últimos Avisos
                </Text>
              </View>
              <Pressable className="flex-row items-center" onPress={() => router.push('/notices')}>
                <Text style={{ color: theme.colors.primary, fontSize: 14, fontWeight: '600' }}>Ver todo</Text>
                <Text style={{ color: theme.colors.primary, marginLeft: 4 }}>›</Text>
              </Pressable>
            </View>

            <View className="bg-white rounded-2xl p-4" style={{ elevation: 1 }}>
              {/* Notice 1 */}
              <Pressable className="flex-row items-start mb-4 pb-4" style={{ borderBottomWidth: 1, borderBottomColor: '#F3F4F6' }} onPress={() => router.push('/notices')}>
                <View className="w-10 h-10 rounded-full bg-orange-100 items-center justify-center mr-3">
                  <Bell size={18} color="#F97316" />
                </View>
                <View className="flex-1">
                  <Text style={{ fontSize: 15, fontWeight: '600', color: '#1F2937', marginBottom: 4 }}>
                    Mantención de Ascensores
                  </Text>
                  <Text style={{ fontSize: 12, color: '#9CA3AF' }}>
                    2 Feb, 2026 • 09:00
                  </Text>
                </View>
                <View className="w-2 h-2 rounded-full bg-green-500 mt-2" />
              </Pressable>

              {/* Notice 2 */}
              <Pressable className="flex-row items-start" onPress={() => router.push('/notices')}>
                <View className="w-10 h-10 rounded-full bg-blue-100 items-center justify-center mr-3">
                  <Bell size={18} color="#3B82F6" />
                </View>
                <View className="flex-1">
                  <Text style={{ fontSize: 15, fontWeight: '600', color: '#1F2937', marginBottom: 4 }}>
                    Reunión de Copropietarios
                  </Text>
                  <Text style={{ fontSize: 12, color: '#9CA3AF' }}>
                    28 Ene, 2026 • 19:00
                  </Text>
                </View>
              </Pressable>
            </View>
          </View>

          {/* Pagos Pendientes */}
          <View className="mb-6 px-6">
            <View className="flex-row items-center justify-between mb-4">
              <View className="flex-row items-center">
                <CreditCard size={20} color={theme.colors.primary} />
                <Text variant="titleMedium" style={{ fontWeight: 'bold', color: '#1F2937', marginLeft: 8 }}>
                  Pagos Pendientes
                </Text>
              </View>
              <Pressable className="flex-row items-center" onPress={() => router.push('/payments')}>
                <Text style={{ color: theme.colors.primary, fontSize: 14, fontWeight: '600' }}>Ver todo</Text>
                <Text style={{ color: theme.colors.primary, marginLeft: 4 }}>›</Text>
              </Pressable>
            </View>

            <View className="bg-white rounded-2xl p-5" style={{ elevation: 1 }}>
              <View className="flex-row items-start justify-between mb-3">
                <View className="flex-1">
                  <Text style={{ fontSize: 16, fontWeight: '600', color: '#1F2937', marginBottom: 4 }}>
                    Gastos Comunes Febrero
                  </Text>
                  <Text style={{ fontSize: 13, color: '#6B7280' }}>
                    Vence: 5 Feb, 2026
                  </Text>
                </View>
                <View className="bg-orange-100 rounded-full px-3 py-1">
                  <Text style={{ color: '#EA580C', fontSize: 11, fontWeight: '600' }}>Pendiente</Text>
                </View>
              </View>

              <Text style={{ fontSize: 32, fontWeight: 'bold', color: theme.colors.primary, marginBottom: 16 }}>
                $125.000
              </Text>

              <Pressable
                onPress={() => router.push('/payments')}
                style={{
                  backgroundColor: 'white',
                  borderWidth: 1,
                  borderColor: theme.colors.primary,
                  borderRadius: 12,
                  paddingVertical: 14,
                  alignItems: 'center',
                }}
              >
                <Text style={{ color: theme.colors.primary, fontSize: 16, fontWeight: 'bold' }}>
                  Subir Comprobante
                </Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }

  // Admin Dashboard
  return (
    <View className="flex-1 bg-gray-50">
      {/* Teal Header with Stats */}
      <View style={{ backgroundColor: theme.colors.primary, paddingBottom: 24 }}>
        <SafeAreaView edges={['top']}>
          <View className="px-6 pt-4 pb-2">
            {/* Building Name & Badge */}
            <View className="flex-row items-center mb-2">
              <Building2 size={28} color="white" />
              <Text variant="headlineSmall" style={{ color: 'white', fontWeight: 'bold', marginLeft: 12 }}>
                {building?.name || 'Mi Edificio'}
              </Text>
            </View>

            <View className="flex-row items-center justify-between mb-6">
              <View className="bg-white/20 rounded-full px-3 py-1">
                <Text style={{ color: 'white', fontSize: 12, fontWeight: '600' }}>
                  Administrador
                </Text>
              </View>
              <Text style={{ color: 'white', fontSize: 14, opacity: 0.9 }}>
                Plan Base
              </Text>
            </View>

            <Text style={{ color: 'white', fontSize: 13, opacity: 0.8, marginBottom: 12 }}>
              12 / 20 unidades
            </Text>

            {/* Stats Cards */}
            <View className="flex-row gap-x-3">
              <View className="flex-1 bg-white/20 rounded-2xl p-4 items-center">
                <Text style={{ color: 'white', fontSize: 28, fontWeight: 'bold' }}>20</Text>
                <Text style={{ color: 'white', fontSize: 12, opacity: 0.9 }}>Total Unidades</Text>
              </View>
              <View className="flex-1 bg-white/20 rounded-2xl p-4 items-center">
                <Text style={{ color: 'white', fontSize: 28, fontWeight: 'bold' }}>12</Text>
                <Text style={{ color: 'white', fontSize: 12, opacity: 0.9 }}>Activas</Text>
              </View>
              <View className="flex-1 bg-white/20 rounded-2xl p-4 items-center">
                <Text style={{ color: 'white', fontSize: 28, fontWeight: 'bold' }}>8</Text>
                <Text style={{ color: 'white', fontSize: 12, opacity: 0.9 }}>Invitaciones</Text>
              </View>
            </View>
          </View>
        </SafeAreaView>
      </View>

      {/* Main Content */}
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 24 }}>
        <View className="px-6">
          {/* Quick Actions */}
          <View className="-mt-8 mb-6">
            <Text variant="titleMedium" style={{ fontWeight: 'bold', color: '#1F2937', marginBottom: 16 }}>
              Acciones Rápidas
            </Text>

            <View className="flex-row flex-wrap gap-4">
              <QuickActionCard
                icon={<Plus size={24} color="#10B981" />}
                label="Agregar área reservable"
                onPress={() => router.push('/add-reservable-area')}
                theme={theme}
              />
              <QuickActionCard
                icon={<Bell size={24} color="#8B5CF6" />}
                label="Crear aviso"
                onPress={() => router.push('/create-notice')}
                theme={theme}
              />
              <QuickActionCard
                icon={<CreditCard size={24} color="#10B981" />}
                label="Crear cuota de mantenimiento"
                onPress={() => router.push('/create-fee')}
                theme={theme}
              />
              <QuickActionCard
                icon={<Users size={24} color="#8B5CF6" />}
                label="Administrar unidades"
                onPress={() => router.push('/manage-units')}
                theme={theme}
              />
            </View>
          </View>

          {/* Mi Hogar Section */}
          <Text variant="titleMedium" style={{ fontWeight: 'bold', color: '#1F2937', marginBottom: 16 }}>
            Mi Hogar
          </Text>

          {/* Mis Reservas */}
          <Card style={{ marginBottom: 16, borderRadius: 16, backgroundColor: 'white' }}>
            <Card.Content style={{ padding: 16 }}>
              <View className="flex-row items-center justify-between mb-4">
                <View className="flex-row items-center">
                  <Calendar size={20} color={theme.colors.primary} />
                  <Text variant="titleSmall" style={{ fontWeight: 'bold', marginLeft: 8 }}>
                    Mis Reservas
                  </Text>
                </View>
                <Text style={{ color: theme.colors.primary, fontSize: 14, fontWeight: '600' }}>
                  Ver todos →
                </Text>
              </View>

              <View className="bg-gray-50 rounded-xl p-4">
                <View className="flex-row justify-between items-start mb-1">
                  <Text style={{ fontSize: 15, fontWeight: '600', color: '#1F2937' }}>
                    Área Social
                  </Text>
                  <View className="bg-green-100 rounded-full px-3 py-1">
                    <Text style={{ color: '#059669', fontSize: 11, fontWeight: '600' }}>
                      Confirmada
                    </Text>
                  </View>
                </View>
                <Text style={{ color: '#6B7280', fontSize: 13 }}>
                  Sáb 8 Mar • 18:00 - 22:00
                </Text>
              </View>
            </Card.Content>
          </Card>

          {/* Mis Avisos */}
          <Card style={{ marginBottom: 16, borderRadius: 16, backgroundColor: 'white' }}>
            <Card.Content style={{ padding: 16 }}>
              <View className="flex-row items-center justify-between mb-4">
                <View className="flex-row items-center">
                  <Bell size={20} color={theme.colors.primary} />
                  <Text variant="titleSmall" style={{ fontWeight: 'bold', marginLeft: 8 }}>
                    Mis Avisos
                  </Text>
                </View>
                <Text style={{ color: theme.colors.primary, fontSize: 14, fontWeight: '600' }}>
                  Ver todos →
                </Text>
              </View>

              <View className="gap-y-3">
                <NoticeItem
                  title="Mantenimiento de ascensores"
                  time="Hace 2 días"
                  isActive
                />
                <NoticeItem
                  title="Fumigación programada"
                  time="Hace 5 días"
                  isActive={false}
                />
              </View>
            </Card.Content>
          </Card>

          {/* Mi Cuota */}
          <Card style={{ marginBottom: 16, borderRadius: 16, backgroundColor: 'white' }}>
            <Card.Content style={{ padding: 16 }}>
              <View className="flex-row items-center justify-between mb-3">
                <View className="flex-row items-center">
                  <DollarSign size={20} color={theme.colors.primary} />
                  <Text variant="titleSmall" style={{ fontWeight: 'bold', marginLeft: 8 }}>
                    Mi Cuota
                  </Text>
                </View>
                <View className="bg-orange-100 rounded-full px-3 py-1">
                  <Text style={{ color: '#EA580C', fontSize: 11, fontWeight: '600' }}>
                    Pendiente
                  </Text>
                </View>
              </View>

              <View className="mb-4">
                <Text style={{ color: '#6B7280', fontSize: 14, marginBottom: 4 }}>
                  Cuota de Marzo
                </Text>
                <Text style={{ fontSize: 13, color: '#9CA3AF' }}>
                  Vence: 15 Mar
                </Text>
              </View>

              <View className="flex-row items-center justify-between mb-4">
                <Text style={{ fontSize: 32, fontWeight: 'bold', color: theme.colors.primary }}>
                  RD$ 10,000
                </Text>
              </View>

              <Pressable
                style={{
                  backgroundColor: theme.colors.primary,
                  borderRadius: 12,
                  paddingVertical: 14,
                  alignItems: 'center',
                }}
              >
                <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>
                  Pagar ahora
                </Text>
              </Pressable>
            </Card.Content>
          </Card>
        </View>
      </ScrollView>
    </View>
  );
}

// Quick Action Card Component
function QuickActionCard({ icon, label, onPress, theme }: any) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        width: '47%',
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
      }}
    >
      <View
        style={{
          width: 48,
          height: 48,
          borderRadius: 12,
          backgroundColor: '#F3F4F6',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 12,
        }}
      >
        {icon}
      </View>
      <Text style={{ fontSize: 14, fontWeight: '600', color: '#1F2937', lineHeight: 18 }}>
        {label}
      </Text>
    </Pressable>
  );
}

// Notice Item Component
function NoticeItem({ title, time, isActive }: { title: string; time: string; isActive: boolean }) {
  return (
    <View className="flex-row items-start">
      <View
        style={{
          width: 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: isActive ? '#10B981' : '#6B7280',
          marginTop: 6,
          marginRight: 12,
        }}
      />
      <View className="flex-1">
        <Text style={{ fontSize: 14, fontWeight: '600', color: '#1F2937', marginBottom: 2 }}>
          {title}
        </Text>
        <Text style={{ fontSize: 12, color: '#9CA3AF' }}>{time}</Text>
      </View>
    </View>
  );
}
