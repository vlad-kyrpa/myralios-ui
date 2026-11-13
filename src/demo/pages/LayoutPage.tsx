import {
  Axis,
  Box,
  BoxSurface,
  Container,
  ContainerSize,
  Divider,
  Gap,
  Grid,
  Inline,
  Justify,
  Radius,
  Space,
  spaceToken,
  Stack,
  Text,
  TextSize,
  TextTone,
} from '../../components';
import { DemoSection } from '../DemoSection';
import { Placeholder } from '../Placeholder';

const steps = Object.values(Space).filter((v): v is Space => typeof v === 'number');

/** Demo of the layout components and the spacing scale. */
export function LayoutPage() {
  return (
    <Stack gap={Space.S8}>
      <DemoSection
        title="Spacing scale"
        description="Space.S0 … Space.S12 → --space-0 … --space-12. Numeric: gap={4} works too."
      >
        <Stack gap={Space.S2}>
          {steps.map((step) => (
            <Inline key={step} gap={Space.S4} wrap={false}>
              <Text as="code" size={TextSize.Sm} tone={TextTone.Muted} style={{ width: '2.5rem' }}>
                S{step}
              </Text>
              <Box
                surface={BoxSurface.Muted}
                radius={Radius.Sm}
                style={{
                  height: '1rem',
                  width: spaceToken[step],
                  background: 'var(--color-primary)',
                }}
              />
            </Inline>
          ))}
        </Stack>
      </DemoSection>

      <DemoSection title="Stack" description="Vertical list with an even gap.">
        <Stack gap={Space.S3}>
          <Placeholder>One</Placeholder>
          <Placeholder>Two</Placeholder>
          <Placeholder>Three</Placeholder>
        </Stack>
      </DemoSection>

      <DemoSection
        title="Inline"
        description="Horizontal row that wraps. justify={Justify.Between} pushes items apart."
      >
        <Stack gap={Space.S4}>
          <Inline gap={Space.S2}>
            {['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta'].map((t) => (
              <Placeholder key={t}>{t}</Placeholder>
            ))}
          </Inline>
          <Inline justify={Justify.Between}>
            <Placeholder>Left</Placeholder>
            <Placeholder>Right</Placeholder>
          </Inline>
        </Stack>
      </DemoSection>

      <DemoSection
        title="Grid"
        description="Fixed columns={3}, or responsive minColumnWidth (resize the window)."
      >
        <Stack gap={Space.S6}>
          <Grid columns={3} gap={Space.S3}>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <Placeholder key={n}>Cell {n}</Placeholder>
            ))}
          </Grid>
          <Grid minColumnWidth="10rem" gap={Space.S3}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Placeholder key={n}>Auto {n}</Placeholder>
            ))}
          </Grid>
        </Stack>
      </DemoSection>

      <DemoSection
        title="Box"
        description="Padding, background, border and radius around one thing."
      >
        <Inline gap={Space.S4}>
          <Box p={Space.S4} surface={BoxSurface.Muted} radius={Radius.Md}>
            <Text size={TextSize.Sm}>p=S4, muted</Text>
          </Box>
          <Box p={Space.S6} bordered radius={Radius.Lg}>
            <Text size={TextSize.Sm}>p=S6, bordered</Text>
          </Box>
          <Box px={Space.S6} py={Space.S2} surface={BoxSurface.Muted} radius={Radius.Full}>
            <Text size={TextSize.Sm}>px=S6 py=S2, pill</Text>
          </Box>
        </Inline>
      </DemoSection>

      <DemoSection
        title="Container"
        description="Centers content and limits width. Dashed outline added for the demo."
      >
        <Container size={ContainerSize.Sm} style={{ outline: '1px dashed var(--color-primary)' }}>
          <Placeholder>size=Sm (max 640px), px=S4 by default</Placeholder>
        </Container>
      </DemoSection>

      <DemoSection
        title="Gap"
        description="One-off extra space. Prefer the gap prop for regular spacing."
      >
        <Stack gap={Space.S2}>
          <Placeholder>Item</Placeholder>
          <Placeholder>Item</Placeholder>
          <Gap size={Space.S8} />
          <Placeholder>After an extra Gap of S8</Placeholder>
        </Stack>
      </DemoSection>

      <DemoSection title="Divider" description="Horizontal by default; vertical inside an Inline.">
        <Stack gap={Space.S4}>
          <Placeholder>Above</Placeholder>
          <Divider />
          <Placeholder>Below</Placeholder>
          <Inline gap={Space.S4}>
            <Placeholder>Left</Placeholder>
            <Divider orientation={Axis.Vertical} />
            <Placeholder>Middle</Placeholder>
            <Divider orientation={Axis.Vertical} />
            <Placeholder>Right</Placeholder>
          </Inline>
        </Stack>
      </DemoSection>
    </Stack>
  );
}
