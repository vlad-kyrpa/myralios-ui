import {
  FontWeight,
  Heading,
  HeadingLevel,
  Inline,
  Link,
  LinkUnderline,
  Space,
  Stack,
  Text,
  TextSize,
  TextTone,
} from '../../components';
import { DemoSection } from '../DemoSection';

const lorem =
  'Myralios UI is a small set of components meant to be copied into projects. Every component reads its look from tokens.css, so changing one variable restyles everything that uses it.';

/** Demo of Heading, Text and Link. */
export function TypographyPage() {
  return (
    <Stack gap={Space.S8}>
      <DemoSection
        title="Heading"
        description="Heading.H1 … Heading.H6. Visual size follows the level unless size is set."
      >
        <Stack gap={Space.S3}>
          <Heading.H1>Heading 1</Heading.H1>
          <Heading.H2>Heading 2</Heading.H2>
          <Heading.H3>Heading 3</Heading.H3>
          <Heading.H4>Heading 4</Heading.H4>
          <Heading.H5>Heading 5</Heading.H5>
          <Heading.H6>Heading 6</Heading.H6>
          <Heading level={HeadingLevel.H2} size={TextSize.Md} tone={TextTone.Muted}>
            An h2 that looks small (level=H2, size=Md)
          </Heading>
        </Stack>
      </DemoSection>

      <DemoSection title="Text sizes">
        <Stack gap={Space.S2}>
          {[TextSize.Xs, TextSize.Sm, TextSize.Md, TextSize.Lg, TextSize.Xl].map((size) => (
            <Text key={size} size={size}>
              TextSize.{size} — The quick brown fox
            </Text>
          ))}
        </Stack>
      </DemoSection>

      <DemoSection title="Weights and tones">
        <Stack gap={Space.S3}>
          <Inline gap={Space.S4}>
            {Object.values(FontWeight).map((weight) => (
              <Text key={weight} weight={weight}>
                {weight}
              </Text>
            ))}
          </Inline>
          <Inline gap={Space.S4}>
            {Object.values(TextTone)
              .filter((t) => t !== TextTone.Inherit)
              .map((tone) => (
                <Text key={tone} tone={tone} weight={FontWeight.Medium}>
                  {tone}
                </Text>
              ))}
          </Inline>
        </Stack>
      </DemoSection>

      <DemoSection title="Truncation" description="truncate (one line) and lines={2}.">
        <Stack gap={Space.S4} style={{ maxWidth: '28rem' }}>
          <Text truncate>{lorem}</Text>
          <Text lines={2}>{lorem}</Text>
        </Stack>
      </DemoSection>

      <DemoSection
        title="Link"
        description="Underline on hover by default. Use as={RouterLink} for client-side routing."
      >
        <Inline gap={Space.S6}>
          <Link href="#">Default link</Link>
          <Link href="#" underline={LinkUnderline.Always}>
            Always underlined
          </Link>
          <Link href="#" tone={TextTone.Muted}>
            Muted link
          </Link>
          <Link href="https://react.dev" external>
            External (new tab)
          </Link>
        </Inline>
      </DemoSection>
    </Stack>
  );
}
