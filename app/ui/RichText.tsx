import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * Affiche le markdown de Linear (gras, italique, listes, liens) au lieu des symboles bruts.
 * Le HTML brut n'est jamais interprété et les URL dangereuses (javascript:…) sont neutralisées
 * par react-markdown.
 */
/** Une adresse collée telle quelle devient « drive.google.com/… » : lisible, sans casser la ligne. */
function shortUrl(href: string) {
  try {
    const u = new URL(href);
    const host = u.hostname.replace(/^www\./, "");
    return u.pathname.length > 1 || u.search ? `${host}/…` : host;
  } catch {
    return href.length > 40 ? href.slice(0, 39) + "…" : href;
  }
}

export function RichText({ children }: { children: string }) {
  return (
    <div className="rich">
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noopener noreferrer" title={href}>
              {children === href && href ? shortUrl(href) : children}
            </a>
          ),
          // Une image Linear demande une connexion à Linear : on la propose en lien.
          img: ({ src, alt }) => (
            <a href={typeof src === "string" ? src : undefined} target="_blank" rel="noopener noreferrer">
              {alt || "Voir l'image"}
            </a>
          ),
          h1: "h3",
          h2: "h3",
        }}
      >
        {children}
      </Markdown>
    </div>
  );
}
