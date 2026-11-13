import { useState } from 'react';
import {
  Axis,
  Button,
  Checkbox,
  Field,
  Grid,
  Icon,
  Inline,
  Input,
  Justify,
  Radio,
  Select,
  Size,
  Space,
  Stack,
  Switch,
  Text,
  TextSize,
  TextTone,
  Textarea,
} from '../../components';
import { DemoSection } from '../DemoSection';
import { MailIcon, SearchIcon } from '../icons';

/** Demo of the form components, plus a small composed form. */
export function FormsPage() {
  const [email, setEmail] = useState('');
  const [plan, setPlan] = useState('pro');
  const emailError = email && !email.includes('@') ? 'Enter a valid email address.' : undefined;

  return (
    <Stack gap={Space.S8}>
      <DemoSection
        title="Composed form"
        description="Field wires label, hint and error to any control. No ids written by hand."
      >
        <Stack gap={Space.S5} style={{ maxWidth: '28rem' }}>
          <Field label="Email" hint="We never share it." error={emailError} required>
            <Input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leading={
                <Icon size={Size.Sm}>
                  <MailIcon />
                </Icon>
              }
            />
          </Field>
          <Field label="Country">
            <Select placeholder="Choose a country">
              <option value="ua">Ukraine</option>
              <option value="pl">Poland</option>
              <option value="de">Germany</option>
            </Select>
          </Field>
          <Field label="Plan">
            <Radio.Group value={plan} onValueChange={setPlan}>
              <Radio.Item value="free" label="Free" description="Up to 3 projects" />
              <Radio.Item value="pro" label="Pro" description="Unlimited projects" />
              <Radio.Item value="team" label="Team" description="Coming soon" disabled />
            </Radio.Group>
          </Field>
          <Field label="About you" hint="Grows as you type.">
            <Textarea autoResize placeholder="A few words…" />
          </Field>
          <Checkbox label="I agree to the terms" />
          <Inline justify={Justify.End} gap={Space.S3}>
            <Button>Create account</Button>
          </Inline>
        </Stack>
      </DemoSection>

      <DemoSection title="Input sizes and slots">
        <Stack gap={Space.S3} style={{ maxWidth: '28rem' }}>
          <Input size={Size.Sm} placeholder="Small" />
          <Input
            size={Size.Md}
            placeholder="Medium"
            leading={
              <Icon size={Size.Sm}>
                <SearchIcon />
              </Icon>
            }
          />
          <Input
            size={Size.Lg}
            placeholder="Large"
            trailing={
              <Text as="span" size={TextSize.Sm} tone={TextTone.Muted}>
                USD
              </Text>
            }
          />
          <Input placeholder="Invalid" invalid />
          <Input placeholder="Disabled" disabled />
        </Stack>
      </DemoSection>

      <DemoSection title="Checkbox, Switch and horizontal Radio">
        <Grid minColumnWidth="14rem" gap={Space.S6}>
          <Stack gap={Space.S3}>
            <Checkbox label="Default" />
            <Checkbox label="Checked" defaultChecked />
            <Checkbox label="With description" description="Secondary text goes here." />
            <Checkbox label="Invalid" invalid />
            <Checkbox label="Disabled" disabled />
          </Stack>
          <Stack gap={Space.S3}>
            <Switch label="Notifications" defaultChecked />
            <Switch label="Dark mode" description="Follows the OS by default." />
            <Switch label="Disabled" disabled />
          </Stack>
          <Field label="Size">
            <Radio orientation={Axis.Horizontal} gap={Space.S4} defaultValue="md">
              <Radio.Item value="sm" label="S" />
              <Radio.Item value="md" label="M" />
              <Radio.Item value="lg" label="L" />
            </Radio>
          </Field>
        </Grid>
      </DemoSection>
    </Stack>
  );
}
