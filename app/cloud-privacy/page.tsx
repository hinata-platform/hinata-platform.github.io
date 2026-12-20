import { LangRedirect } from '@/components/LangRedirect';

export const metadata = {
  title: 'Hinata',
  alternates: { canonical: '/en/cloud-privacy/' },
};

/** /cloud-privacy is a language-neutral entry point.
 *
 * It is the URL hinata Cloud hands the apps as its privacy notice, so it
 * cannot be an /en/ or /de/ URL. It forwards to the reader's language, and
 * offers both as plain links for anything that does not run scripts. */
export default function Page() {
  return <LangRedirect slug="cloud-privacy" />;
}
