import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Bell, Calendar, CreditCard, Home, User } from 'lucide-react-native';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from '../hooks/useTranslation';

export default function BottomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
    const theme = useTheme();
    const { t } = useTranslation();

    return (
        <View style={{ backgroundColor: '#F9FAFB', borderTopWidth: 1, borderTopColor: '#F3F4F6' }}>
            <SafeAreaView edges={['bottom']} style={{ flexDirection: 'row', height: 80, paddingHorizontal: 8 }}>
                {state.routes.map((route, index) => {
                    const { options } = descriptors[route.key];

                    // STRICT FILTERING: Only show permitted tabs
                    const allowedRoutes = ['index', 'reservations', 'notices', 'payments', 'profile'];
                    if (!allowedRoutes.includes(route.name)) {
                        return null;
                    }

                    if (options.href === null) return null;

                    const isFocused = state.index === index;

                    const onPress = () => {
                        const event = navigation.emit({
                            type: 'tabPress',
                            target: route.key,
                            canPreventDefault: true,
                        });

                        if (!isFocused && !event.defaultPrevented) {
                            navigation.navigate(route.name, route.params);
                        }
                    };

                    const onLongPress = () => {
                        navigation.emit({
                            type: 'tabLongPress',
                            target: route.key,
                        });
                    };

                    // Icon Selection Logic
                    let IconComponent = Home;
                    let label = t('nav.home');

                    switch (route.name) {
                        case 'index':
                            IconComponent = Home;
                            label = t('nav.home');
                            break;
                        case 'reservations':
                            IconComponent = Calendar;
                            label = t('nav.reservations');
                            break;
                        case 'notices':
                            IconComponent = Bell;
                            label = t('nav.notices');
                            break;
                        case 'payments':
                            IconComponent = CreditCard;
                            label = t('nav.payments');
                            break;
                        case 'profile':
                            IconComponent = User;
                            label = t('nav.profile');
                            break;
                        default:
                            return null; // Should be caught by allowedRoutes, but safety first
                    }

                    return (
                        <TouchableOpacity
                            key={route.key}
                            accessibilityRole="button"
                            accessibilityState={isFocused ? { selected: true } : {}}
                            accessibilityLabel={options.tabBarAccessibilityLabel}
                            testID={options.tabBarTestID}
                            onPress={onPress}
                            onLongPress={onLongPress}
                            style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 12 }}
                        >
                            <View style={{
                                width: 64,
                                height: 32,
                                borderRadius: 16,
                                backgroundColor: isFocused ? '#E6F4F1' : 'transparent',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: 4
                            }}>
                                <IconComponent
                                    size={24}
                                    color={isFocused ? theme.colors.primary : '#4B5563'}
                                    strokeWidth={isFocused ? 2.5 : 2}
                                />
                            </View>
                            <Text style={{
                                fontSize: 12,
                                color: isFocused ? '#1F2937' : '#6B7280',
                                fontWeight: isFocused ? '600' : '400'
                            }}>
                                {label}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </SafeAreaView>
        </View>
    );
}
