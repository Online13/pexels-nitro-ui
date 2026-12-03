import { Linking } from "nitro-ui-core";
import { ScrollView, ScrollViewContent, View } from "nitro-ui-renderer";
import { useState } from "react";
import { Card } from "../components/atoms/Card";
import { Text } from "../components/atoms/Text";
import { Title } from "../components/atoms/Title";
import { ChipGroup, type ChipOption } from "../components/molecules/ChipGroup";
import { ListRow } from "../components/molecules/ListRow";
import { AppBar, AppBarBackButton, AppBarTitle } from "../components/molecules/AppBar";
import { SectionLabel } from "../components/molecules/SectionLabel";
import { ListGroup } from "../components/organisms/ListGroup";
import { Scaffold } from "../components/templates/Scaffold";
import {
  getThemePreference,
  setThemePreference,
  type ThemePreference,
} from "../services/storage/theme-storage";
import { spacing } from "../theme";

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
  return (
    <Scaffold layout={{ paddingBottom: 0 }}>
      <AppBar>
        <AppBarBackButton />
        <AppBarTitle>About</AppBarTitle>
      </AppBar>
      <ScrollView layout={{ flex: 1 }}>
        <ScrollViewContent
          layout={{ paddingTop: spacing.md, paddingBottom: spacing.xxl, gap: spacing.xl }}
        >
          <View layout={{ paddingHorizontal: spacing.screen, gap: spacing.xl }}>
            <Card layout={{ gap: spacing.sm }}>
              <Title size="medium">nitro pexel</Title>
              <Text>
                A test app for Nitro UI, built to see what it can do today. Browse curated photos,
                search with filters and open any photo in full detail.
              </Text>
              <Text variant="caption">Version 1.0</Text>
            </Card>
            <AppearanceSection />
            <LinkSection label="Credits" rows={credits} />
            <LinkSection label="Project" rows={project} />
          </View>
        </ScrollViewContent>
      </ScrollView>
    </Scaffold>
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
