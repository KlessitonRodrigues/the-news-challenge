import { newsletterList } from '@/lib/components/newsletter/NewsletterList';
import NewsLetterView from '@/lib/components/newsletter/NewsletterView';
import { Page, PageContent } from '@packages/daisy-ui-components';

export const generateStaticParams = () => {
  const newsletterIds = newsletterList.map(newsletter => String(newsletter.id));
  return newsletterIds.map(id => ({
    id,
  }));
};

export default async function NewsletterPage(props: { params: Promise<any> }) {
  const lang = (await props?.params)?.lang;
  const newsletterId = (await props?.params)?.id;

  return (
    <Page>
      <PageContent className="pt-8">
        <NewsLetterView id={newsletterId} lang={lang} />
      </PageContent>
    </Page>
  );
}
