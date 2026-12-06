import { Linking } from "nitro-ui-core";
import { useNavigation, type StackNavigationProp } from "nitro-ui-navigation";
import { Image, ScrollView, ScrollViewContent, View } from "nitro-ui-renderer";
import { useState } from "react";
import appIcon from "../assets/app-icon.svg";
import { icons } from "../assets/icons";
import { IconButton } from "../components/atoms/IconButton";
import { Text } from "../components/atoms/Text";
import { Title } from "../components/atoms/Title";
import { ChipGroup, type ChipOption } from "../components/molecules/ChipGroup";
import { ListRow } from "../components/molecules/ListRow";
import {
  AppBar,
  AppBarAction,
  AppBarBackButton,
  AppBarTitle,
} from "../components/molecules/AppBar";
import { SectionLabel } from "../components/molecules/SectionLabel";
import { ListGroup } from "../components/organisms/ListGroup";
import { Scaffold } from "../components/templates/Scaffold";
import type { Routes } from "../Routes";
import {
  getThemePreference,
  setThemePreference,
  type ThemePreference,
} from "../services/storage/theme-storage";
import { radius, sizes, spacing } from "../theme";

interface LinkRow {
  title: string;
  subtitle: string;
  url: string;
}

const themeOptions: readonly ChipOption<ThemePreference>[] = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

const credits: readonly LinkRow[] = [
  {
    title: "Photos provided by Pexels",
    subtitle: "All photos and photographer credits come from Pexels",
    url: "https://www.pexels.com",
  },
  {
    title: "Pexels API",
    subtitle: "The public API this app is built on",
    url: "https://www.pexels.com/api",
  },
  {
    title: "Built with Nitro UI",
    subtitle: "The UI library this app is testing",
    url: "https://github.com/margelo/nitro-ui",
  },
];

const project: readonly LinkRow[] = [
  {
    title: "Source code",
    subtitle: "github.com/Online13/pexels-nitro-ui",
    url: "https://github.com/Online13/pexels-nitro-ui",
  },
  {
    title: "Made by Nekena Rayane",
    subtitle: "nekena-rayane.com",
    url: "https://nekena-rayane.com",
  },
];

export function AboutScreen() {
  const navigation = useNavigation<StackNavigationProp<Routes>>();

  return (
    <Scaffold layout={{ paddingBottom: 0 }}>
      <AppBar>
        <AppBarBackButton />
        <AppBarTitle>About</AppBarTitle>
        {__DEV__ ? (
          <AppBarAction>
            <IconButton icon={icons.palette} onPress={() => navigation.navigate("UI")} />
          </AppBarAction>
        ) : null}
      </AppBar>
      <ScrollView layout={{ flex: 1 }}>
        <ScrollViewContent
          layout={{ paddingTop: spacing.md, paddingBottom: spacing.xxl, gap: spacing.xl }}
        >
          <View layout={{ paddingHorizontal: spacing.screen, gap: spacing.xl }}>
            <AppHeader />
            <AppearanceSection />
            <LinkSection label="Credits" rows={credits} />
            <LinkSection label="Project" rows={project} />
          </View>
        </ScrollViewContent>
      </ScrollView>
    </Scaffold>
  );
}

function AppHeader() {
  return (
    <View layout={{ alignItems: "center", gap: spacing.md }}>
      <View
        style={{ cornerRadius: radius.lg, cornerCurve: "continuous" }}
        layout={{ width: sizes.appIcon, height: sizes.appIcon, overflow: "hidden" }}
      >
        <Image
          image={appIcon}
          resizeMode="cover"
          layout={{ width: sizes.appIcon, height: sizes.appIcon }}
        />
      </View>
      <View layout={{ alignItems: "center", gap: spacing.xs }}>
        <Title size="medium" textAlign="center">
          nitro pexel
        </Title>
        <Text variant="caption" textAlign="center">
          Version 1.2.0
        </Text>
      </View>
      <Text variant="secondary" textAlign="center">
        A test app for Nitro UI, built to see what it can do today. Browse curated photos, search
        with filters and open any photo in full detail.
      </Text>
    </View>
  );
}

function AppearanceSection() {
  const [preference, setPreference] = useState(getThemePreference);

  const select = (next: ThemePreference) => {
    setThemePreference(next);
    setPreference(next);
  };

  return (
    <View>
      <SectionLabel label="Appearance" />
      <ChipGroup options={themeOptions} value={preference} onChange={select} />
    </View>
  );
}

function LinkSection({ label, rows }: { label: string; rows: readonly LinkRow[] }) {
  return (
    <View>
      <SectionLabel label={label} />
      <ListGroup>
        {rows.map((row) => (
          <ListRow
            key={row.url}
            title={row.title}
            subtitle={row.subtitle}
            onPress={() => void Linking.openURL(row.url)}
          />
        ))}
      </ListGroup>
    </View>
  );
}
