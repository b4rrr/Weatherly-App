import { Link } from 'react-router-dom';
import { CloudFog, ArrowLeft } from 'lucide-react';

/** Shown for unknown routes. */
export default function NotFound() {
  return (
    <div className="empty-state card not-found">
      <span className="empty-state__icon">
        <CloudFog size={34} />
      </span>
      <h3>This page is lost in the fog</h3>
      <p>The page you are looking for doesn&apos;t exist.</p>
      <Link to="/" className="btn btn--primary">
        <ArrowLeft size={16} /> Back to dashboard
      </Link>
    </div>
  );
}
