import { Button, Card, Icons, Row } from '@packages/daisy-ui-components';
import Link from 'next/link';

import { newsletterList } from './NewsletterList';

const NewsLetterView = (props: any) => {
  const { id, lang } = props;
  const newsletter = newsletterList.find(item => item.id === parseInt(id));

  if (!newsletter) {
    return <div>Newsletter not found</div>;
  }

  return (
    <Card>
      <Link href={`/${lang}`}>
        <Button variant="square" size="lg">
          <Icons iconType="caretLeft" />
        </Button>
      </Link>
      <div
        className="newsletter-content"
        dangerouslySetInnerHTML={{ __html: newsletter.content }}
      />
    </Card>
  );
};

export default NewsLetterView;
