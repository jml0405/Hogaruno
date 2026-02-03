import { Tabs } from 'expo-router';
import BottomTabBar from '../../components/BottomTabBar';

export default function TabLayout() {
  return (
    <Tabs
      tabBar={props => <BottomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="reservations" />
      <Tabs.Screen name="notices" />
      <Tabs.Screen name="payments" />
      <Tabs.Screen name="profile" />

      {/* Hidden tabs */}
      <Tabs.Screen
        name="notifications"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
