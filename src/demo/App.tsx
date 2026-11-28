import { useEffect, useState, type ComponentType } from 'react';
import {
  Badge,
  Container,
  ContainerSize,
  Field,
  FontWeight,
  Heading,
  Select,
  Size,
  Space,
  Stack,
  Text,
  TextSize,
  TextTone,
} from '../components';
import styles from './Demo.module.css';
import { ActionsPage } from './pages/ActionsPage';
import { DataDisplayPage } from './pages/DataDisplayPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { FormsPage } from './pages/FormsPage';
import { IconsPage } from './pages/IconsPage';
import { LayoutPage } from './pages/LayoutPage';
import { OverlaysPage } from './pages/OverlaysPage';
import { TypographyPage } from './pages/TypographyPage';

type Page = {
  title: string;
  components: string;
  Component: ComponentType;
};

const pages: Page[] = [
  {
    title: 'Layout',
    components: 'Box · Stack · Inline · Grid · Container · Gap · Divider',
    Component: LayoutPage,
  },
  { title: 'Typography', components: 'Heading · Text · Link', Component: TypographyPage },
  { title: 'Actions', components: 'Button · IconButton', Component: ActionsPage },
  {
    title: 'Forms',
    components: 'Field · Input · Textarea · Select · Checkbox · Radio · Switch',
    Component: FormsPage,
  },
  { title: 'Data display', components: 'List · Badge · Icon', Component: DataDisplayPage },
  { title: 'Feedback', components: 'Alert · Spinner · Skeleton', Component: FeedbackPage },
  { title: 'Overlays', components: 'Modal', Component: OverlaysPage },
  { title: 'Icons', components: 'Icon registry · IconProvider', Component: IconsPage },
];

type Theme = 'system' | 'light' | 'dark';

function readHashPage(): number {
  const index = pages.findIndex((p) => `#${encodeURIComponent(p.title)}` === window.location.hash);
  return index === -1 ? 0 : index;
}

/** Demo app shell: sidebar with page links and a theme switcher, current page on the right. */
export default function App() {
  const [pageIndex, setPageIndex] = useState(readHashPage);
  const [theme, setTheme] = useState<Theme>('system');
  const page = pages[pageIndex];

  useEffect(() => {
    const onHash = () => setPageIndex(readHashPage());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (theme === 'system') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <Stack gap={Space.S6} p={Space.S4}>
          <Stack gap={Space.S1} px={Space.S3}>
            <Text weight={FontWeight.Bold} size={TextSize.Lg}>
              Myralios UI
            </Text>
            <div>
              <Badge size={Size.Sm}>v1</Badge>
            </div>
          </Stack>

          <Stack as="nav" gap={Space.S1}>
            {pages.map((p, i) => (
              <a
                key={p.title}
                href={`#${encodeURIComponent(p.title)}`}
                className={styles.navItem}
                aria-current={i === pageIndex ? 'page' : undefined}
              >
                {p.title}
              </a>
            ))}
          </Stack>

          <Field label="Theme">
            <Select
              size={Size.Sm}
              value={theme}
              onChange={(e) => setTheme(e.target.value as Theme)}
            >
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </Select>
          </Field>
        </Stack>
      </aside>

      <main className={styles.main}>
        <Container size={ContainerSize.Md} py={Space.S8}>
          <Stack gap={Space.S8}>
            <Stack gap={Space.S2}>
              <Heading.H1>{page.title}</Heading.H1>
              <Text tone={TextTone.Muted}>{page.components}</Text>
            </Stack>
            <page.Component />
          </Stack>
        </Container>
      </main>
    </div>
  );
}
