// Renders HTML from the /content folder with the site's article styling.
export default function Prose({ html }: { html: string }) {
  return <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />;
}
