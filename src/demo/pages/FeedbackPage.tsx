import { useState } from 'react';
import {
  Alert,
  Button,
  ButtonVariant,
  Icon,
  Inline,
  Size,
  Skeleton,
  SkeletonShape,
  Space,
  Spinner,
  Stack,
  Text,
  TextTone,
  Tone,
} from '../../components';
import { DemoSection } from '../DemoSection';
import { CheckIcon, InfoIcon, WarningIcon } from '../icons';

/** Demo of Alert, Spinner and Skeleton. */
export function FeedbackPage() {
  const [dismissed, setDismissed] = useState(false);

  return (
    <Stack gap={Space.S8}>
      <DemoSection
        title="Alert"
        description="Tones, optional title, icon, action and dismiss button."
      >
        <Stack gap={Space.S3}>
          <Alert
            tone={Tone.Info}
            icon={
              <Icon>
                <InfoIcon />
              </Icon>
            }
            title="Heads up"
          >
            A new version is available.
          </Alert>
          <Alert
            tone={Tone.Success}
            icon={
              <Icon>
                <CheckIcon />
              </Icon>
            }
          >
            Your changes have been saved.
          </Alert>
          <Alert
            tone={Tone.Warning}
            icon={
              <Icon>
                <WarningIcon />
              </Icon>
            }
            title="Storage almost full"
            action={
              <Button size={Size.Sm} variant={ButtonVariant.Secondary}>
                Upgrade plan
              </Button>
            }
          >
            You have used 90% of your storage.
          </Alert>
          {dismissed ? (
            <Inline>
              <Button
                size={Size.Sm}
                variant={ButtonVariant.Ghost}
                onClick={() => setDismissed(false)}
              >
                Show dismissed alert again
              </Button>
            </Inline>
          ) : (
            <Alert tone={Tone.Danger} title="Payment failed" onDismiss={() => setDismissed(true)}>
              Check your card details and try again.
            </Alert>
          )}
          <Alert tone={Tone.Neutral}>A neutral note without icon or title.</Alert>
        </Stack>
      </DemoSection>

      <DemoSection title="Spinner" description="Uses the current text color.">
        <Inline gap={Space.S6}>
          <Spinner size={Size.Sm} />
          <Spinner size={Size.Md} />
          <Spinner size={Size.Lg} />
          <Text as="span" tone={TextTone.Primary}>
            <Spinner size={Size.Md} label="Loading projects" />
          </Text>
        </Inline>
      </DemoSection>

      <DemoSection title="Skeleton" description="Rect, Circle and multi-line Text placeholders.">
        <Stack gap={Space.S6}>
          <Inline gap={Space.S4} wrap={false}>
            <Skeleton shape={SkeletonShape.Circle} height="3rem" />
            <Stack gap={Space.S2} style={{ flex: 1 }}>
              <Skeleton shape={SkeletonShape.Text} width="40%" />
              <Skeleton shape={SkeletonShape.Text} lines={3} />
            </Stack>
          </Inline>
          <Skeleton height="8rem" />
        </Stack>
      </DemoSection>
    </Stack>
  );
}
