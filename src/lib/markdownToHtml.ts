// lib/markdownToHtml.ts
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeStringify from 'rehype-stringify';

type MarkdownNode = { type: string; depth?: number; children?: MarkdownNode[] };

/** The reader owns the page H1. Shift Markdown heading levels together,
 * preserving nested sections, slug text and code blocks. */
function normalizeArticleHeadings() {
  return (tree: MarkdownNode) => {
    const headings: MarkdownNode[] = [];
    const visit = (node: MarkdownNode) => {
      if (node.type === "heading") headings.push(node);
      node.children?.forEach(visit);
    };
    visit(tree);
    if (headings.some(node => node.depth === 1)) {
      for (const node of headings) node.depth = Math.min(6, (node.depth ?? 1) + 1);
    }
  };
}

export async function markdownToHtml(markdown: string, options: { article?: boolean } = {}): Promise<string> {
  const parser = unified()
    .use(remarkParse)
    .use(remarkGfm)
  if (options.article) parser.use(normalizeArticleHeadings);
  const file = await parser.use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, {
      behavior: 'wrap',
      properties: { className: ['anchor-link'] },
    })
    .use(rehypeStringify)
    .process(markdown);

  return String(file);
}
