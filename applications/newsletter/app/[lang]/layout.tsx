import {
  generateStaticParams,
  setTranslationEnv,
  useServerTranslations,
} from '@/lib/hooks/useServerTranslation';
import LogoImg from '@/public/images/logo_2.jpeg';
import {
  Icons,
  ImageBox,
  LangSettings,
  LoadScreen,
  Row,
  ThemeSettings,
  Toastify,
  TopNavBar,
  UserInitials,
} from '@packages/daisy-ui-components';
import type { Metadata } from 'next';
import { Suspense } from 'react';

export { generateStaticParams };

export async function generateMetadata(props: any): Promise<Metadata> {
  const { t } = await useServerTranslations(props);
  return {
    title: t('metadata.title'),
    description: t('metadata.description'),
  };
}

export default async function PageLayout(props: any) {
  setTranslationEnv((await props.params)?.lang);
  const { t } = await useServerTranslations(props);

  return (
    <Suspense fallback={<LoadScreen />}>
      <TopNavBar
        className="bg-white"
        leftComponent={
          <Row gap={4}>
            <ImageBox src={LogoImg.src} width={120} alt="Logo" className="-m-2" />
          </Row>
        }
        rightComponent={
          <Row flexX="end">
            <ThemeSettings />
            <LangSettings />
            <UserInitials name="K" />
          </Row>
        }
      />
      <Toastify />
      {props.children}
    </Suspense>
  );
}
