import { useEffect, useState } from 'react';
import {
  Alert,
  Align,
  Field,
  Grid,
  Icon,
  IconName,
  IconProvider,
  Inline,
  Input,
  Select,
  Size,
  Space,
  Stack,
  Text,
  TextSize,
  TextTone,
  type IconRegistry,
} from '../../components';
import styles from '../Demo.module.css';
import { DemoSection } from '../DemoSection';

/** Every registry icon with its enum key, e.g. `{ key: 'ArrowRight', name: 'arrow-right' }`. */
const allIcons = Object.entries(IconName).map(([key, name]) => ({ key, name }));

/** Override for the IconProvider demo: a few icons redrawn as solid shapes. */
const solidIcons: Partial<IconRegistry> = {
  [IconName.Close]: {
    viewBox: '0 0 24 24',
    attrs: { fill: 'currentColor' },
    body: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm3.5 5.1L17 8.5 13.4 12l3.6 3.5-1.5 1.5-3.5-3.6L8.5 17 7 15.5l3.6-3.5L7 8.5 8.5 7l3.5 3.6z"/>',
  },
  [IconName.ChevronDown]: {
    viewBox: '0 0 24 24',
    attrs: { fill: 'currentColor' },
    body: '<path d="M5 8h14l-7 9z"/>',
  },
  // Any component that renders an <svg> works too, e.g. one from an icon package.
  [IconName.Info]: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 9h2v6h-2zm0-4h2v2h-2z" />
    </svg>
  ),
};

/** The same components with the default icons, used on both sides of the IconProvider demo. */
function IconSwapSample() {
  return (
    <Stack gap={Space.S3}>
      <Inline gap={Space.S3} align={Align.Center}>
        <Icon name={IconName.Info} tone={TextTone.Info} />
        <Select size={Size.Sm} defaultValue="a" aria-label="Example select">
          <option value="a">Select chevron</option>
        </Select>
      </Inline>
      <Alert title="Alert close button" onDismiss={() => {}} />
    </Stack>
  );
}

/** Demo of the icon registry: a searchable grid of every icon, and IconProvider. */
export function IconsPage() {
  const [query, setQuery] = useState('');
  const [size, setSize] = useState(Size.Lg);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(null), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  const q = query.trim().toLowerCase();
  const shown = q
    ? allIcons.filter(({ key, name }) => name.includes(q) || key.toLowerCase().includes(q))
    : allIcons;

  const copy = async (key: string) => {
    try {
      await navigator.clipboard.writeText(`IconName.${key}`);
      setCopied(key);
    } catch {
      // Clipboard can be blocked (insecure context, permissions); the name is still visible.
    }
  };

  return (
    <Stack gap={Space.S8}>
      <DemoSection
        title="Registry"
        description={`${allIcons.length} icons from src/icons/svg/. Click one to copy its IconName. Add an SVG there and run npm run icons.`}
      >
        <Stack gap={Space.S6}>
          <Inline gap={Space.S4} align={Align.End}>
            <Field label="Search">
              <Input
                type="search"
                size={Size.Sm}
                placeholder="arrow, check…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                leading={<Icon name={IconName.Search} size={Size.Sm} />}
              />
            </Field>
            <Field label="Size">
              <Select size={Size.Sm} value={size} onChange={(e) => setSize(e.target.value as Size)}>
                <option value={Size.Sm}>Sm</option>
                <option value={Size.Md}>Md</option>
                <option value={Size.Lg}>Lg</option>
              </Select>
            </Field>
          </Inline>

          {shown.length === 0 ? (
            <Text tone={TextTone.Muted}>No icons match “{query}”.</Text>
          ) : (
            <Grid minColumnWidth="8rem" gap={Space.S3}>
              {shown.map(({ key, name }) => (
                <button
                  key={name}
                  type="button"
                  className={styles.iconTile}
                  title={`Copy IconName.${key}`}
                  onClick={() => copy(key)}
                >
                  <Icon name={name} size={size} />
                  <Text size={TextSize.Xs} tone={TextTone.Muted} className={styles.mono}>
                    {copied === key ? 'Copied!' : name}
                  </Text>
                </button>
              ))}
            </Grid>
          )}
        </Stack>
      </DemoSection>

      <DemoSection
        title="IconProvider"
        description="Overrides icons for everything inside, including icons drawn by Select and Alert. Right: close, chevron-down and info swapped."
      >
        <Grid columns={2} gap={Space.S6}>
          <IconSwapSample />
          <IconProvider icons={solidIcons}>
            <IconSwapSample />
          </IconProvider>
        </Grid>
      </DemoSection>
    </Stack>
  );
}
