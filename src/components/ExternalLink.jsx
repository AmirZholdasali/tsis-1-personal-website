import { useTranslation } from 'react-i18next';

// Opens in a new tab safely (NFR-06) and announces it to screen readers.
export default function ExternalLink({ href, children, className = '' }) {
  const { t } = useTranslation();
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> {t('a11y.opensNewTab')}</span>
    </a>
  );
}
