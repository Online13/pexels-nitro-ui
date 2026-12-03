import {
  createBottomTabNavigator,
  createStackNavigator,
  NavigationContainer,
} from "nitro-ui-navigation";
import { icons } from "./assets/icons";
import { HomeScreen } from "./screens/HomeScreen";
import { SearchScreen } from "./screens/SearchScreen";
import { AboutScreen } from "./screens/AboutScreen";
import { DetailScreen } from "./screens/DetailScreen";
import { DesignSystemScreen } from "./screens/DesignSystemScreen";

export type Routes = {
  Tab: undefined;
  Detail: { id: string };
};

type TabRoutes = {
  Home: undefined;
  Search: undefined;
  About: undefined;
  UI: undefined;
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
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: icons.home,
        }}
      />
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          tabBarIcon: icons.search,
        }}
      />
      <Tab.Screen
        name="About"
        component={AboutScreen}
        options={{
          tabBarIcon: icons.info,
        }}
      />
      {__DEV__ ? (
        <Tab.Screen
          name="UI"
          component={DesignSystemScreen}
          options={{ tabBarIcon: icons.palette }}
        />
      ) : null}
    </Tab.Navigator>
  );
}
