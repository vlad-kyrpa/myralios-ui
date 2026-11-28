import { useState } from 'react';
import {
  Button,
  ButtonVariant,
  Icon,
  IconName,
  IconButton,
  Inline,
  Size,
  Space,
  Stack,
} from '../../components';
import { DemoSection } from '../DemoSection';

/** Demo of Button and IconButton. */
export function ActionsPage() {
  const [loading, setLoading] = useState(false);

  const fakeSave = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <Stack gap={Space.S8}>
      <DemoSection title="Variants">
        <Inline gap={Space.S3}>
          <Button variant={ButtonVariant.Primary}>Primary</Button>
          <Button variant={ButtonVariant.Secondary}>Secondary</Button>
          <Button variant={ButtonVariant.Ghost}>Ghost</Button>
          <Button variant={ButtonVariant.Danger}>Danger</Button>
        </Inline>
      </DemoSection>

      <DemoSection title="Sizes">
        <Inline gap={Space.S3}>
          <Button size={Size.Sm}>Small</Button>
          <Button size={Size.Md}>Medium</Button>
          <Button size={Size.Lg}>Large</Button>
        </Inline>
      </DemoSection>

      <DemoSection title="With icons">
        <Inline gap={Space.S3}>
          <Button leading={<Icon name={IconName.Plus} size={Size.Sm} />}>New item</Button>
          <Button
            variant={ButtonVariant.Secondary}
            trailing={<Icon name={IconName.ArrowRight} size={Size.Sm} />}
          >
            Continue
          </Button>
          <Button
            variant={ButtonVariant.Danger}
            leading={<Icon name={IconName.Trash} size={Size.Sm} />}
          >
            Delete
          </Button>
        </Inline>
      </DemoSection>

      <DemoSection title="States" description="Loading keeps the width and blocks clicks.">
        <Inline gap={Space.S3}>
          <Button loading={loading} onClick={fakeSave}>
            {loading ? 'Saving…' : 'Click to save'}
          </Button>
          <Button loading>Loading</Button>
          <Button disabled>Disabled</Button>
          <Button variant={ButtonVariant.Secondary} disabled>
            Disabled
          </Button>
        </Inline>
      </DemoSection>

      <DemoSection title="Full width">
        <Button fullWidth>Full width</Button>
      </DemoSection>

      <DemoSection
        title="IconButton"
        description="Square, icon-only. label is required for screen readers."
      >
        <Inline gap={Space.S3}>
          <IconButton
            size={Size.Sm}
            label="Add"
            icon={<Icon name={IconName.Plus} size={Size.Sm} />}
          />
          <IconButton
            label="Settings"
            variant={ButtonVariant.Secondary}
            icon={<Icon name={IconName.Settings} />}
          />
          <IconButton
            label="Settings"
            variant={ButtonVariant.Ghost}
            icon={<Icon name={IconName.Settings} />}
          />
          <IconButton
            size={Size.Lg}
            label="Delete"
            variant={ButtonVariant.Danger}
            icon={<Icon name={IconName.Trash} size={Size.Lg} />}
          />
        </Inline>
      </DemoSection>
    </Stack>
  );
}
