import { useNavigation, type StackNavigationProp } from "nitro-ui-navigation";
import { Image, View } from "nitro-ui-renderer";
import { useState } from "react";
import { icons, type IconSource } from "../assets/icons";
import logo from "../assets/logo.svg";
import { Button } from "../components/atoms/Button";
import { Icon } from "../components/atoms/Icon";
import { PageIndicator } from "../components/atoms/PageIndicator";
import { Text } from "../components/atoms/Text";
import { Title } from "../components/atoms/Title";
import { Scaffold } from "../components/templates/Scaffold";
import type { Routes } from "../routes";
import { completeOnboarding } from "../services/storage/onboarding-storage";
import { radius, spacing, useTheme } from "../theme";

interface Step {
  icon?: IconSource;
  title: string;
  body: string;
}

const steps: readonly Step[] = [
  {
    title: "Nitro UI is here",
    body: "A new library to build truly native mobile interfaces with React.",
  },
  {
    icon: icons.palette,
    title: "We wanted to try it",
    body: "So we built a real app with it instead of a demo, to see what it can do today.",
  },
  {
    icon: icons.search,
    title: "Powered by Pexels",
    body: "Every photo comes from the Pexels API: free, fast and full of beautiful work by talented photographers.",
  },
  {
    icon: icons.home,
    title: "Here is the result",
    body: "nitro pexel. Browse curated photos, search with filters and open any photo in full detail.",
  },
];

const lastStep = steps.length - 1;
const visualSize = 160;

export function OnboardingScreen() {
  const navigation = useNavigation<StackNavigationProp<Routes>>();
  const [index, setIndex] = useState(0);
  const step = steps[index];
  const isLast = index === lastStep;

  const next = () => {
    const nextIndex = index + 1;
    if (nextIndex === lastStep) completeOnboarding();
    setIndex(nextIndex);
  };

  return (
    <Scaffold layout={{ paddingHorizontal: spacing.screen }}>
      <View layout={{ flex: 1, justifyContent: "center", alignItems: "center", gap: spacing.xxl }}>
        <StepVisual icon={step.icon} />
        <View layout={{ alignItems: "center", gap: spacing.md, paddingHorizontal: spacing.lg }}>
          <Title size="large" textAlign="center">
            {step.title}
          </Title>
          <Text variant="secondary" textAlign="center">
            {step.body}
          </Text>
        </View>
      </View>
      <View layout={{ gap: spacing.xl }}>
        <PageIndicator count={steps.length} index={index} />
        <View layout={{ flexDirection: "row", gap: spacing.md }}>
          {index > 0 ? (
            <Button
              title="Back"
              variant="secondary"
              onPress={() => setIndex(index - 1)}
              layout={{ flex: 1 }}
            />
          ) : null}
          <Button
            title={isLast ? "Get started" : "Next"}
            onPress={isLast ? () => navigation.replace("Home") : next}
            layout={{ flex: 1 }}
          />
        </View>
      </View>
    </Scaffold>
  );
}

function StepVisual({ icon }: { icon?: IconSource }) {
  const theme = useTheme();
  if (!icon) {
    return (
      <Image image={logo} resizeMode="contain" layout={{ width: visualSize * 1.5, height: visualSize }} />
    );
  }
  return (
    <View
      style={{ background: theme.accentMuted, cornerRadius: radius.full(visualSize) }}
      layout={{ width: visualSize, height: visualSize, alignItems: "center", justifyContent: "center" }}
    >
      <Icon source={icon} size={visualSize / 2.5} color={theme.accent} />
    </View>
  );
}
