import type { ReactNode } from 'react';
import { Box, BoxSurface, Radius, Space, Text, TextSize, TextTone } from '../components';

/** Grey labelled block used to visualize layout components. */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <Box px={Space.S3} py={Space.S2} surface={BoxSurface.Muted} radius={Radius.Sm} bordered>
      <Text as="span" size={TextSize.Sm} tone={TextTone.Muted}>
        {children}
      </Text>
    </Box>
  );
}
