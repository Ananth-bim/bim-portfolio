import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFound() {
  useDocumentMeta({
    title: 'Page Not Found',
    description: 'The requested page could not be located.',
  });

  return (
    <section className="section">
      <div className="container">
        <div className="panel">
          <p className="eyebrow">404 / Sheet Not Found</p>
          <h1 className="section-title">Page does not exist</h1>
          <p className="section-subtitle" style={{ marginBottom: '24px' }}>
            The URL you requested is not part of this BIM portfolio.
          </p>
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={16} aria-hidden="true" />
            Return to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
