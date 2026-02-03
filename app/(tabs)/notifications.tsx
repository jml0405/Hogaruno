import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NotificationsScreen() {
    return (
        <SafeAreaView className="flex-1 bg-background justify-center items-center">
            <Text className="text-text font-bold text-xl">Notificaciones</Text>
            <Text className="text-muted">Próximamente</Text>
        </SafeAreaView>
    );
}
