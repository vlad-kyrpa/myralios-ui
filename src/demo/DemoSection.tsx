import type { ReactNode } from 'react';
import {
  Box,
  BoxSurface,
  Heading,
  Radius,
  Space,
  Stack,
  Text,
  TextSize,
  TextTone,
} from '../components';

type DemoSectionProps = {
  title: string;
  description?: ReactNode;
  children: ReactNode;
};

/** A titled block on a demo page with the examples inside a bordered preview box. */
export function DemoSection({ title, description, children }: DemoSectionProps) {
  return (
    <Stack as="section" gap={Space.S3}>
      <Stack gap={Space.S1}>
        <Heading.H3 size={TextSize.Lg}>{title}</Heading.H3>
        {description && (
          <Text size={TextSize.Sm} tone={TextTone.Muted}>
            {description}
          </Text>
        )}
      </Stack>
      <Box p={Space.S6} bordered radius={Radius.Lg} surface={BoxSurface.Base}>
        {children}
      </Box>
    </Stack>
  );
}
