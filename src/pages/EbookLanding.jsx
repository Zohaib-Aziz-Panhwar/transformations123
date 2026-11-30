import Layout from '../components/Layout.jsx';
import EbookContent from '../components/EbookContent.jsx';

/* Standalone free-workbook landing page. The page body is shared with the
   SES / Government landing pages via EbookContent; driven by one entry from
   src/data/ebooks.js. */
export default function EbookLanding({ book }) {
  return (
    <Layout title={book.title}>
      <EbookContent book={book} />
    </Layout>
  );
}
