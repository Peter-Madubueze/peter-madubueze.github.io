import type { ReactNode } from "react";

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let index = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    const key = `${keyPrefix}-${index}`;
    if (token.startsWith("**")) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("`")) {
      nodes.push(<code key={key}>{token.slice(1, -1)}</code>);
    } else {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const href = linkMatch[2];
        const external = href.startsWith("http");
        nodes.push(
          <a
            key={key}
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {linkMatch[1]}
          </a>,
        );
      } else {
        nodes.push(token);
      }
    }
    lastIndex = match.index + token.length;
    index += 1;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function isUnorderedItem(line: string) {
  return /^[-*] /.test(line);
}

function isOrderedItem(line: string) {
  return /^\d+\. /.test(line);
}

function isBlockquote(line: string) {
  return line.startsWith("> ");
}

export function MarkdownArticle({ source }: { source: string }) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let blockIndex = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === "") {
      i += 1;
      continue;
    }

    if (line.startsWith("# ")) {
      blocks.push(
        <h1 key={blockIndex} id="article-title">
          {renderInline(line.slice(2), `h1-${blockIndex}`)}
        </h1>,
      );
      blockIndex += 1;
      i += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push(
        <h2 key={blockIndex}>{renderInline(line.slice(3), `h2-${blockIndex}`)}</h2>,
      );
      blockIndex += 1;
      i += 1;
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push(
        <h3 key={blockIndex}>{renderInline(line.slice(4), `h3-${blockIndex}`)}</h3>,
      );
      blockIndex += 1;
      i += 1;
      continue;
    }

    if (line.startsWith("*") && line.endsWith("*") && !line.startsWith("**") && line.length > 2) {
      blocks.push(
        <p className="article-deck" key={blockIndex}>
          {renderInline(line.slice(1, -1), `deck-${blockIndex}`)}
        </p>,
      );
      blockIndex += 1;
      i += 1;
      continue;
    }

    if (isBlockquote(line)) {
      const quote: string[] = [];
      while (i < lines.length && isBlockquote(lines[i])) {
        quote.push(lines[i].slice(2));
        i += 1;
      }
      blocks.push(
        <aside className="article-callout" key={blockIndex}>
          {quote.map((item, itemIndex) => (
            <p key={itemIndex}>{renderInline(item, `quote-${blockIndex}-${itemIndex}`)}</p>
          ))}
        </aside>,
      );
      blockIndex += 1;
      continue;
    }

    if (isUnorderedItem(line)) {
      const items: string[] = [];
      while (i < lines.length && isUnorderedItem(lines[i])) {
        items.push(lines[i].replace(/^[-*] /, ""));
        i += 1;
      }
      blocks.push(
        <ul key={blockIndex}>
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item, `ul-${blockIndex}-${itemIndex}`)}</li>
          ))}
        </ul>,
      );
      blockIndex += 1;
      continue;
    }

    if (isOrderedItem(line)) {
      const items: string[] = [];
      while (i < lines.length && isOrderedItem(lines[i])) {
        items.push(lines[i].replace(/^\d+\. /, ""));
        i += 1;
      }
      blocks.push(
        <ol key={blockIndex}>
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item, `ol-${blockIndex}-${itemIndex}`)}</li>
          ))}
        </ol>,
      );
      blockIndex += 1;
      continue;
    }

    const paragraph: string[] = [line];
    i += 1;
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].startsWith("#") &&
      !isUnorderedItem(lines[i]) &&
      !isOrderedItem(lines[i]) &&
      !isBlockquote(lines[i])
    ) {
      paragraph.push(lines[i]);
      i += 1;
    }
    const text = paragraph.join(" ");
    const tags = text.startsWith("*Tags:") && text.endsWith("*");
    blocks.push(
      <p className={tags ? "article-tags" : undefined} key={blockIndex}>
        {tags ? renderInline(text.slice(1, -1), `p-${blockIndex}`) : renderInline(text, `p-${blockIndex}`)}
      </p>,
    );
    blockIndex += 1;
  }

  return <div className="article-body">{blocks}</div>;
}
