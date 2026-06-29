import NewsLetterList from '@/lib/components/newsletter/NewsletterList';
import { Page, PageContent } from '@packages/daisy-ui-components';

export default async function HomePage(props: { params: Promise<any> }) {
  const lang = (await props?.params)?.lang;

  return (
    <Page>
      <PageContent className="pt-8">
        <NewsLetterList lang={lang} />
      </PageContent>
    </Page>
  );
}
