import { createStackNavigator, NavigationContainer } from "nitro-ui-navigation";
import { useState } from "react";
import { HomeScreen } from "./screens/HomeScreen";
import { SearchScreen } from "./screens/SearchScreen";
import { AboutScreen } from "./screens/AboutScreen";
import { DetailScreen } from "./screens/DetailScreen";
import { DesignSystemScreen } from "./screens/DesignSystemScreen";
import { OnboardingScreen } from "./screens/OnboardingScreen";
import { isOnboardingCompleted } from "./services/storage/onboarding-storage";

export type Routes = {
  Home: undefined;
  Search: undefined;
  About: undefined;
  UI: undefined;
  Detail: { id: string };
};

const Stack = createStackNavigator<Routes>();

export function Root() {
  const [onboarding, setOnboarding] = useState(() => __DEV__ || !isOnboardingCompleted());

  if (onboarding) {
    return <OnboardingScreen onDone={() => setOnboarding(false)} />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Detail" component={DetailScreen} />
        <Stack.Screen name="Search" component={SearchScreen} />
        <Stack.Screen name="About" component={AboutScreen} />
        {__DEV__ ? (
          <Stack.Screen name="UI" component={DesignSystemScreen} />
        ) : null}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
