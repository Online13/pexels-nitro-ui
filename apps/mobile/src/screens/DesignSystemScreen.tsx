import type { Orientation, Photo, PhotoColor } from "@nitro-ui-pexel/shared";
import { ScrollView, ScrollViewContent, View } from "nitro-ui-renderer";
import { useState, type ReactNode } from "react";
import { icons } from "../assets/icons";
import { Avatar } from "../components/atoms/Avatar";
import { Button } from "../components/atoms/Button";
import { Card } from "../components/atoms/Card";
import { ColorDot } from "../components/atoms/ColorDot";
import { IconButton } from "../components/atoms/IconButton";
import { Link } from "../components/atoms/Link";
import { Text, type TextVariant } from "../components/atoms/Text";
import { Title, type TitleSize } from "../components/atoms/Title";
import { AppBar, AppBarAction, AppBarBackButton, AppBarTitle } from "../components/molecules/AppBar";
import { ChipGroup, type ChipOption } from "../components/molecules/ChipGroup";
import { ListRow } from "../components/molecules/ListRow";
import { PhotoGridSkeleton } from "../components/molecules/PhotoGridSkeleton";
import { PhotoTile } from "../components/molecules/PhotoTile";
import { ScreenHeader } from "../components/molecules/ScreenHeader";
import { SearchField } from "../components/molecules/SearchField";
import { SectionLabel } from "../components/molecules/SectionLabel";
import { StateView } from "../components/molecules/StateView";
import { SwatchRow, type Swatch } from "../components/molecules/SwatchRow";
import { ListGroup } from "../components/organisms/ListGroup";
import { Tabs, type TabOption } from "../components/organisms/Tabs";
import { Scaffold } from "../components/templates/Scaffold";
import { radius, spacing, useTheme } from "../theme";

type Category = "curated" | "nature" | "architecture" | "people" | "travel" | "food";
type OrientationFilter = Orientation | "all";

const categories: readonly TabOption<Category>[] = [
  { value: "curated", label: "Curated" },
  { value: "nature", label: "Nature" },
  { value: "architecture", label: "Architecture" },
  { value: "people", label: "People" },
  { value: "travel", label: "Travel" },
  { value: "food", label: "Food" },
];

const orientations: readonly ChipOption<OrientationFilter>[] = [
  { value: "all", label: "All" },
  { value: "landscape", label: "Landscape" },
  { value: "portrait", label: "Portrait" },
  { value: "square", label: "Square" },
];

const swatches: readonly Swatch<PhotoColor>[] = [
  { value: "red", color: "#e5484d" },
  { value: "orange", color: "#f5873a" },
  { value: "yellow", color: "#f5c842" },
  { value: "green", color: "#3ea66b" },
  { value: "turquoise", color: "#2bb5b0" },
  { value: "blue", color: "#3b7dd8" },
  { value: "violet", color: "#7c5bd6" },
  { value: "pink", color: "#e86aa3" },
  { value: "brown", color: "#8b5a3c" },
  { value: "black", color: "#1f2328" },
  { value: "gray", color: "#9aa1ab" },
  { value: "white", color: "#ffffff" },
];

function samplePhoto(id: number, width: number, height: number, avgColor: string, name: string): Photo {
  const base = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`;
  const sized = (query: string) => `${base}?auto=compress&cs=tinysrgb&${query}`;
  return {
    id,
    width,
    height,
    url: `https://www.pexels.com/photo/${id}/`,
    alt: "Sample photo",
    avgColor,
    photographer: { id, name, url: "https://www.pexels.com" },
    src: {
      original: base,
      large2x: sized("dpr=2&h=650&w=940"),
      large: sized("h=650&w=940"),
      medium: sized("h=350"),
      small: sized("h=130"),
      portrait: sized("fit=crop&h=1200&w=800"),
      landscape: sized("fit=crop&h=627&w=1200"),
      tiny: sized("dpr=1&fit=crop&h=200&w=280"),
    },
  };
}

const photos = [
  samplePhoto(1108099, 5184, 3456, "#7A6A54", "Chevanon Photography"),
  samplePhoto(2014422, 3024, 4032, "#8C8C7C", "Joey Kyber"),
];

const titleSizes: readonly TitleSize[] = ["large", "medium", "small"];
const textVariants: readonly TextVariant[] = ["body", "strong", "secondary", "caption"];

export function DesignSystemScreen() {
  const theme = useTheme();
  const [lastAction, setLastAction] = useState("None");
  const [category, setCategory] = useState<Category>("curated");
  const [orientation, setOrientation] = useState<OrientationFilter>("all");
  const [color, setColor] = useState<PhotoColor | null>(null);
  const [query, setQuery] = useState("");
  const [state, setState] = useState<"empty" | "error">("empty");
  const report = (action: string) => () => setLastAction(action);
  const colorLabel = swatches.find((swatch) => swatch.value === color)?.value ?? "Any";

  return (
    <Scaffold layout={{ paddingBottom: 0 }}>
      <ScrollView layout={{ flex: 1 }}>
        <ScrollViewContent layout={{ paddingBottom: spacing.xxl, gap: spacing.xl }}>
          <ScreenHeader
            title="nitro pexel"
            trailing={
              <View layout={{ alignItems: "flex-end" }}>
                <Text variant="secondary">Photos provided</Text>
                <View layout={{ flexDirection: "row", alignItems: "baseline" }}>
                  <Text variant="secondary">by </Text>
                  <Link url="https://www.pexels.com" variant="secondary">
                    Pexels
                  </Link>
                </View>
              </View>
            }
          />

          <Section title="Last action">
            <Text variant="strong" color="accent">
              {lastAction}
            </Text>
          </Section>

          <Section title="Typography">
            {titleSizes.map((size) => (
              <Title key={size} size={size}>
                {`Title ${size}`}
              </Title>
            ))}
            {textVariants.map((variant) => (
              <Text key={variant} variant={variant}>
                {`Text ${variant}`}
              </Text>
            ))}
            <Text color="accent">accent</Text>
          </Section>

          <Section title="AppBar + IconButton" bleed>
            <AppBar>
              <AppBarBackButton onPress={report("Back")} />
              <AppBarAction>
                <IconButton icon={icons.share} onPress={report("Share")} />
              </AppBarAction>
            </AppBar>
            <AppBar>
              <AppBarBackButton onPress={report("Back")} />
              <AppBarTitle>Title</AppBarTitle>
              <AppBarAction>
                <IconButton icon={icons.download} onPress={report("Download")} />
                <IconButton icon={icons.share} onPress={report("Share")} />
              </AppBarAction>
            </AppBar>
          </Section>

          <Section title="Buttons">
            <View layout={{ flexDirection: "row", gap: spacing.md }}>
              <Button
                title="Download"
                icon={icons.download}
                onPress={report("Download")}
                layout={{ flex: 1 }}
              />
              <Button
                title="View on Pexels"
                variant="secondary"
                onPress={report("View on Pexels")}
                layout={{ flex: 1 }}
              />
            </View>
            <View layout={{ flexDirection: "row", gap: spacing.md }}>
              <Button title="Disabled" disabled onPress={report("Disabled primary")} layout={{ flex: 1 }} />
              <Button
                title="Disabled"
                variant="secondary"
                disabled
                onPress={report("Disabled secondary")}
                layout={{ flex: 1 }}
              />
            </View>
          </Section>

          <Section title="Card">
            <Card layout={{ gap: spacing.sm }}>
              <Title size="medium">nitro pexel</Title>
              <Text>
                A test app for Nitro UI, built to see what it can do today. Browse curated photos,
                search with filters and open any photo in full detail.
              </Text>
              <Text variant="caption">Version 1.0</Text>
            </Card>
          </Section>

          <Section title="ListGroup + ListRow">
            <View>
              <SectionLabel label="Credits" />
              <ListGroup>
                <ListRow
                  title="Photos provided by Pexels"
                  subtitle="All photos and photographer credits come from Pexels"
                  onPress={report("Row: Pexels")}
                />
                <ListRow
                  title="Pexels API"
                  subtitle="The public API this app is built on"
                  onPress={report("Row: Pexels API")}
                />
                <ListRow title="Static row" subtitle="No onPress, no chevron" />
              </ListGroup>
            </View>
          </Section>

          <Section title="Tabs" bleed>
            <Tabs
              options={categories}
              value={category}
              onChange={setCategory}
              accessory={<IconButton icon={icons.filter} onPress={report("Filter")} />}
            />
            <Text variant="caption" layout={{ paddingHorizontal: spacing.screen }}>
              {`Selected: ${category}`}
            </Text>
          </Section>

          <Section title="ChipGroup">
            <View>
              <SectionLabel label="Orientation" />
              <ChipGroup options={orientations} value={orientation} onChange={setOrientation} />
            </View>
          </Section>

          <Section title="SwatchRow" bleed>
            <View layout={{ paddingHorizontal: spacing.screen }}>
              <SectionLabel label="Color" value={colorLabel === "Any" ? "Any" : capitalize(colorLabel)} />
            </View>
            <SwatchRow swatches={swatches} value={color} onChange={setColor} />
          </Section>

          <Section title="SearchField">
            <SearchField value={query} onChangeText={setQuery} />
            <Text variant="caption">{`Value: "${query}"`}</Text>
          </Section>

          <Section title="Avatar + ColorDot">
            <View layout={{ flexDirection: "row", alignItems: "center", gap: spacing.md }}>
              <Avatar name="Lina Moreau" />
              <View layout={{ gap: 2 }}>
                <Text variant="strong">Lina Moreau</Text>
                <View layout={{ flexDirection: "row", alignItems: "baseline" }}>
                  <Text variant="secondary">Photographer on </Text>
                  <Link url="https://www.pexels.com" variant="secondary">
                    Pexels
                  </Link>
                </View>
              </View>
            </View>
            <ColorDot color="#7A8B6F" />
          </Section>

          <Section title="PhotoTile">
            <View layout={{ flexDirection: "row", gap: spacing.md, alignItems: "flex-start" }}>
              {photos.map((photo) => (
                <PhotoTile
                  key={photo.id}
                  photo={photo}
                  width={170}
                  onPress={(pressed) => setLastAction(`Photo ${pressed.id}`)}
                />
              ))}
            </View>
          </Section>

          <Section title="PhotoGridSkeleton" bleed>
            <View layout={{ height: 320 }}>
              <PhotoGridSkeleton />
            </View>
          </Section>

          <Section title="StateView">
            <ChipGroup
              options={[
                { value: "empty", label: "Empty" },
                { value: "error", label: "Error" },
              ]}
              value={state}
              onChange={setState}
            />
            <View
              style={{ borderColor: theme.border, cornerRadius: radius.md }}
              layout={{ height: 180, borderWidth: 1 }}
            >
              {state === "empty" ? <StateView state="empty" message="No photos found." /> : null}
              {state === "error" ? (
                <StateView state="error" message="Something went wrong." onRetry={report("Retry")} />
              ) : null}
            </View>
          </Section>
        </ScrollViewContent>
      </ScrollView>
    </Scaffold>
  );
}

function Section({ title, bleed = false, children }: { title: string; bleed?: boolean; children: ReactNode }) {
  return (
    <View layout={{ gap: spacing.md, paddingHorizontal: bleed ? 0 : spacing.screen }}>
      <Title layout={{ paddingHorizontal: bleed ? spacing.screen : 0 }}>{title}</Title>
      {children}
    </View>
  );
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
