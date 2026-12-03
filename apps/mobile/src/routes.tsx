import {
  createBottomTabNavigator,
  createStackNavigator,
  NavigationContainer,
} from "nitro-ui-navigation";
import { HomeScreen } from "./screens/HomeScreen";
import { SearchScreen } from "./screens/SearchScreen";
import { AboutScreen } from "./screens/AboutScreen";
import { DetailScreen } from "./screens/DetailScreen";

type Routes = {
  Tab: undefined;
  Detail: { id: string };
};

type TabRoutes = {
  Home: undefined;
  Search: undefined;
  About: undefined;
};

const Stack = createStackNavigator<Routes>();
const Tab = createBottomTabNavigator<TabRoutes>();

export function Root() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Tab"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Tab" component={TabNavigator} />
        <Stack.Screen name="Detail" component={DetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function TabNavigator() {
  return (
    <Tab.Navigator initialRouteName="Home">
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="About" component={AboutScreen} />
    </Tab.Navigator>
  );
}
