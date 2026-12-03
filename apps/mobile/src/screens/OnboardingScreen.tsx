import { useNavigation, type StackNavigationProp } from "nitro-ui-navigation";
import { View } from "nitro-ui-renderer";
import { useState } from "react";
import { icons } from "../assets/icons";
import { NitroUILogo, PexelsLogo } from "../components/atoms/BrandLogo";
import { Button } from "../components/atoms/Button";
import { PageIndicator } from "../components/atoms/PageIndicator";
import { Text } from "../components/atoms/Text";
import { Title } from "../components/atoms/Title";
import { Reveal } from "../components/core/Reveal";
import { NitroSpeedLines } from "../components/organisms/NitroSpeedLines";
import { PhotoFan } from "../components/organisms/PhotoFan";
import { PhotoMosaic } from "../components/organisms/PhotoMosaic";
import { Scaffold } from "../components/templates/Scaffold";
import { fanPhotos, mosaicPhotos } from "../constants/samplePhotos";
import { useRootWidth } from "../hooks/useRootWidth";
import type { Routes } from "../routes";
import { completeOnboarding } from "../services/storage/onboarding-storage";
import { motion, spacing } from "../theme";

type StepId = "nitro" | "pexels" | "result";

interface Step {
  id: StepId;
  body: string;
}

const steps: readonly Step[] = [
  {
    id: "nitro",
    body: "Truly native iOS and Android apps, written in React. We wanted to see what it can really do, so we built a real app with it.",
  },
  {
    id: "pexels",
    body: "Every photo comes from the Pexels API, a super API with millions of free images shared by creators around the world.",
  },
  {
    id: "result",
    body: "Browse curated photos, search with filters and open any shot in full detail. All native, all React.",
  },
];

const lastStep = steps.length - 1;
const headingHeight = 56;

export function OnboardingScreen() {
  const navigation = useNavigation<StackNavigationProp<Routes>>();
  const width = useRootWidth();
  const [index, setIndex] = useState(0);
  const step = steps[index];
  const isLast = index === lastStep;

  const next = () => {
    const nextIndex = index + 1;
    if (nextIndex === lastStep) completeOnboarding();
    setIndex(nextIndex);
  };

  return (
    <Scaffold>
      <View layout={{ paddingHorizontal: spacing.xl, paddingVertical: spacing.sm }}>
        <PageIndicator count={steps.length} index={index} />
      </View>
      <View key={step.id} layout={{ flex: 1 }}>
        <View
          layout={{
            flex: 1,
            marginTop: spacing.lg,
            paddingHorizontal: step.id === "pexels" ? spacing.screen : spacing.xl,
          }}
        >
          <StepIllustration id={step.id} width={width} />
        </View>
        <Reveal
          delay={motion.stagger * 2}
          fromY={spacing.lg}
          layout={{ paddingHorizontal: spacing.xl, paddingTop: spacing.xl, gap: spacing.md }}
        >
          <StepHeading id={step.id} />
          <Text color="secondary">{step.body}</Text>
        </Reveal>
      </View>
      <View
        layout={{
          flexDirection: "row",
          gap: spacing.md,
          paddingHorizontal: spacing.xl,
          paddingTop: spacing.xl,
        }}
      >
        {index > 0 ? (
          <Button
            title="Back"
            variant="secondary"
            icon={icons.back}
            onPress={() => setIndex(index - 1)}
          />
        ) : null}
        <Button
          title={isLast ? "Get started" : "Next"}
          onPress={isLast ? () => navigation.replace("Home") : next}
          layout={{ flex: 1 }}
        />
      </View>
    </Scaffold>
  );
}

function StepHeading({ id }: { id: StepId }) {
  if (id === "nitro") {
    return <NitroUILogo height={headingHeight} />;
  }
  if (id === "pexels") {
    return <PexelsLogo height={headingHeight} />;
  }
  return <Title size="large">Here is nitro pexel</Title>;
}

function StepIllustration({ id, width }: { id: StepId; width: number }) {
  if (id === "nitro") {
    return <NitroSpeedLines width={width - spacing.xl * 2} />;
  }
  if (id === "pexels") {
    return <PhotoMosaic photos={mosaicPhotos} width={width - spacing.screen * 2} />;
  }
  return <PhotoFan photos={fanPhotos} width={width - spacing.xl * 2} />;
}
