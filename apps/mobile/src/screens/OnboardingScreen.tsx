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
import { fanPhotos, mosaicPhotos } from "../constants/sample-photos";
import { useRootWidth } from "../hooks/useRootWidth";
import type { Routes } from "../Routes";
import { completeOnboarding } from "../services/storage/onboarding-storage";
import { motion, spacing, typography } from "../theme";

type StepId = "nitro" | "pexels" | "result";

type HeadingPart = string | "nitroLogo" | "pexelsLogo";

interface Step {
  id: StepId;
  heading: readonly HeadingPart[];
  body: string;
}

const steps: readonly Step[] = [
  {
    id: "nitro",
    heading: ["nitroLogo", "just landed"],
    body: "Truly native iOS and Android apps, written in React. We had to see what it can really do.",
  },
  {
    id: "pexels",
    heading: ["So we tried it on", "pexelsLogo"],
    body: "A real app on top of the Pexels API, a super API with millions of free photos shared by creators around the world.",
  },
  {
    id: "result",
    heading: ["Here is nitro pexel"],
    body: "Browse curated photos, search with filters and open any shot in full detail. All native, all React.",
  },
];

const lastStep = steps.length - 1;
const titleLineHeight = typography.largeTitle.lineHeight;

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
          <StepHeading parts={step.heading} />
          <Text color="secondary">{step.body}</Text>
        </Reveal>
      </View>
      <View
        key={`actions:${step.id}`}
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

function StepHeading({ parts }: { parts: readonly HeadingPart[] }) {
  const words = parts.flatMap((part) =>
    part === "nitroLogo" || part === "pexelsLogo" ? [part] : part.split(" "),
  );
  return (
    <View
      layout={{
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "flex-end",
        columnGap: spacing.sm + 2,
      }}
    >
      {words.map((word, index) => (
        <HeadingWord key={`${word}:${index}`} word={word} />
      ))}
    </View>
  );
}

function HeadingWord({ word }: { word: string }) {
  if (word === "nitroLogo") {
    return (
      <View layout={{ marginBottom: -2 }}>
        <NitroUILogo height={titleLineHeight * 1.25} />
      </View>
    );
  }
  if (word === "pexelsLogo") {
    return (
      <View layout={{ marginBottom: -3 }}>
        <PexelsLogo height={titleLineHeight * 1.2} />
      </View>
    );
  }
  return <Title size="large">{word}</Title>;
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
