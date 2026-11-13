import {
  Badge,
  FontWeight,
  BadgeVariant,
  ButtonVariant,
  Icon,
  IconButton,
  Inline,
  List,
  Size,
  Space,
  Stack,
  Text,
  TextSize,
  TextTone,
  Tone,
} from '../../components';
import { DemoSection } from '../DemoSection';
import { CheckIcon, InfoIcon, MailIcon, SettingsIcon, TrashIcon, WarningIcon } from '../icons';

const tones = Object.values(Tone);

const invoices = [
  { id: 'INV-001', customer: 'Acme Corp', status: Tone.Success, label: 'Paid' },
  { id: 'INV-002', customer: 'Globex', status: Tone.Warning, label: 'Pending' },
  { id: 'INV-003', customer: 'Initech', status: Tone.Danger, label: 'Overdue' },
];

/** Demo of List, Badge and Icon. */
export function DataDisplayPage() {
  return (
    <Stack gap={Space.S8}>
      <DemoSection title="List" description="divided, with leading and trailing slots.">
        <List divided>
          {invoices.map((inv) => (
            <List.Item
              key={inv.id}
              leading={
                <Icon tone={TextTone.Muted}>
                  <MailIcon />
                </Icon>
              }
              trailing={
                <Inline gap={Space.S3} wrap={false}>
                  <Badge tone={inv.status}>{inv.label}</Badge>
                  <IconButton
                    size={Size.Sm}
                    variant={ButtonVariant.Ghost}
                    label={`Delete ${inv.id}`}
                    icon={
                      <Icon size={Size.Sm}>
                        <TrashIcon />
                      </Icon>
                    }
                  />
                </Inline>
              }
            >
              <Text weight={FontWeight.Medium}>{inv.customer}</Text>
              <Text size={TextSize.Sm} tone={TextTone.Muted}>
                {inv.id}
              </Text>
            </List.Item>
          ))}
        </List>
      </DemoSection>

      <DemoSection title="List with gap" description="Not divided: gap={Space.S2}, ordered.">
        <List ordered gap={Space.S2}>
          <List.Item
            leading={
              <Text as="span" tone={TextTone.Muted}>
                1.
              </Text>
            }
          >
            Copy tokens.css
          </List.Item>
          <List.Item
            leading={
              <Text as="span" tone={TextTone.Muted}>
                2.
              </Text>
            }
          >
            Copy core/
          </List.Item>
          <List.Item
            leading={
              <Text as="span" tone={TextTone.Muted}>
                3.
              </Text>
            }
          >
            Copy the components you need
          </List.Item>
        </List>
      </DemoSection>

      <DemoSection title="Badge" description="Every tone in subtle, solid and outline.">
        <Stack gap={Space.S3}>
          {Object.values(BadgeVariant).map((variant) => (
            <Inline key={variant} gap={Space.S2}>
              {tones.map((tone) => (
                <Badge key={tone} tone={tone} variant={variant}>
                  {tone}
                </Badge>
              ))}
            </Inline>
          ))}
          <Inline gap={Space.S2}>
            <Badge size={Size.Sm} tone={Tone.Primary}>
              Small
            </Badge>
            <Badge size={Size.Md} tone={Tone.Primary}>
              Medium
            </Badge>
            <Badge size={Size.Lg} tone={Tone.Primary}>
              Large
            </Badge>
          </Inline>
        </Stack>
      </DemoSection>

      <DemoSection
        title="Icon"
        description="Sizes Sm / Md / Lg and text tones. Any SVG using currentColor works."
      >
        <Inline gap={Space.S6}>
          <Inline gap={Space.S3}>
            <Icon size={Size.Sm}>
              <SettingsIcon />
            </Icon>
            <Icon size={Size.Md}>
              <SettingsIcon />
            </Icon>
            <Icon size={Size.Lg}>
              <SettingsIcon />
            </Icon>
          </Inline>
          <Inline gap={Space.S3}>
            <Icon tone={TextTone.Info} label="Info">
              <InfoIcon />
            </Icon>
            <Icon tone={TextTone.Success} label="Done">
              <CheckIcon />
            </Icon>
            <Icon tone={TextTone.Warning} label="Warning">
              <WarningIcon />
            </Icon>
            <Icon tone={TextTone.Danger} label="Delete">
              <TrashIcon />
            </Icon>
          </Inline>
        </Inline>
      </DemoSection>
    </Stack>
  );
}
