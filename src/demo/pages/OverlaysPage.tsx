import { useState } from 'react';
import {
  Button,
  ButtonVariant,
  Field,
  Icon,
  IconName,
  Inline,
  Input,
  Modal,
  Size,
  Space,
  Stack,
  Text,
  Textarea,
  TextTone,
} from '../../components';
import { DemoSection } from '../DemoSection';

/** Open/closed state for one demo modal. */
function useDisclosure() {
  const [open, setOpen] = useState(false);
  return { open, show: () => setOpen(true), hide: () => setOpen(false) };
}

/** Demo of Modal. */
export function OverlaysPage() {
  const confirm = useDisclosure();
  const form = useDisclosure();
  const long = useDisclosure();
  const blocking = useDisclosure();
  const [result, setResult] = useState('Nothing yet.');

  return (
    <Stack gap={Space.S8}>
      <DemoSection
        title="Confirm"
        description="Size Sm. Esc, the close button and a backdrop click all call onClose."
      >
        <Stack gap={Space.S3}>
          <Inline>
            <Button
              variant={ButtonVariant.Danger}
              leading={<Icon name={IconName.Trash} size={Size.Sm} />}
              onClick={confirm.show}
            >
              Delete project
            </Button>
          </Inline>
          <Text tone={TextTone.Muted}>Last action: {result}</Text>
        </Stack>

        <Modal open={confirm.open} onClose={confirm.hide} size={Size.Sm}>
          <Modal.Header description="This can't be undone.">Delete project?</Modal.Header>
          <Modal.Body>
            All environments, deployments and logs of <strong>myralios-web</strong> will be removed.
          </Modal.Body>
          <Modal.Footer>
            <Button variant={ButtonVariant.Secondary} onClick={confirm.hide}>
              Cancel
            </Button>
            <Button
              variant={ButtonVariant.Danger}
              onClick={() => {
                setResult('Project deleted.');
                confirm.hide();
              }}
            >
              Delete
            </Button>
          </Modal.Footer>
        </Modal>
      </DemoSection>

      <DemoSection
        title="With a form"
        description="Focus starts on the field marked data-autofocus. Submitting closes the modal."
      >
        <Inline>
          <Button leading={<Icon name={IconName.Plus} size={Size.Sm} />} onClick={form.show}>
            New contact
          </Button>
        </Inline>

        <Modal open={form.open} onClose={form.hide}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const name = new FormData(e.currentTarget).get('name');
              setResult(`Saved contact "${name}".`);
              e.currentTarget.reset();
              form.hide();
            }}
          >
            <Modal.Header>New contact</Modal.Header>
            <Modal.Body>
              <Stack gap={Space.S4}>
                <Field label="Name" required>
                  <Input name="name" data-autofocus />
                </Field>
                <Field label="Email">
                  <Input
                    name="email"
                    type="email"
                    leading={<Icon name={IconName.Mail} size={Size.Sm} />}
                  />
                </Field>
                <Field label="Notes">
                  <Textarea name="notes" rows={3} />
                </Field>
              </Stack>
            </Modal.Body>
            <Modal.Footer>
              <Button type="button" variant={ButtonVariant.Secondary} onClick={form.hide}>
                Cancel
              </Button>
              <Button type="submit">Save</Button>
            </Modal.Footer>
          </form>
        </Modal>
      </DemoSection>

      <DemoSection
        title="Long content"
        description="Size Lg. Header and footer stay put; the body scrolls. The page behind doesn't."
      >
        <Inline>
          <Button variant={ButtonVariant.Secondary} onClick={long.show}>
            Read terms
          </Button>
        </Inline>

        <Modal open={long.open} onClose={long.hide} size={Size.Lg}>
          <Modal.Header>Terms of service</Modal.Header>
          <Modal.Body>
            <Stack gap={Space.S3}>
              {Array.from({ length: 30 }, (_, i) => (
                <Text key={i}>
                  {i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
                  tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
                </Text>
              ))}
            </Stack>
          </Modal.Body>
          <Modal.Footer>
            <Button onClick={long.hide}>I agree</Button>
          </Modal.Footer>
        </Modal>
      </DemoSection>

      <DemoSection
        title="Requires a choice"
        description="closeOnBackdrop={false} and hideClose: only the footer buttons (or Esc) close it."
      >
        <Inline>
          <Button variant={ButtonVariant.Secondary} onClick={blocking.show}>
            Open
          </Button>
        </Inline>

        <Modal open={blocking.open} onClose={blocking.hide} closeOnBackdrop={false}>
          <Modal.Header hideClose description="Pick one to continue.">
            Unsaved changes
          </Modal.Header>
          <Modal.Footer>
            <Button
              variant={ButtonVariant.Ghost}
              onClick={() => {
                setResult('Changes discarded.');
                blocking.hide();
              }}
            >
              Discard
            </Button>
            <Button
              onClick={() => {
                setResult('Changes saved.');
                blocking.hide();
              }}
            >
              Save
            </Button>
          </Modal.Footer>
        </Modal>
      </DemoSection>
    </Stack>
  );
}
