type HtmlFragmentProps = {
  className?: string;
  html: string;
};

export function HtmlFragment({ className, html }: HtmlFragmentProps) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
