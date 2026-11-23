/**
 * Cleans the markdown migrated from Wix before it is rendered (pages and posts).
 * The files in content/ stay verbatim; this only decides what reaches the page.
 *
 * Nothing rendered may point at Wix (client decision):
 *  - images on static.wixstatic.com are dropped — templates render the local
 *    copies from frontmatter through `localImage()`;
 *  - links to the old wixsite.com pages are dropped (back links, feed lists).
 *
 * Also removed: crawler comments and "Extraction note" / "Attached document"
 * notes, the page's own H1 (the template prints the title), and the repeated
 * "Στείλτε μας μήνυμα." block at the end of every old page (now ContactPanel).
 * Headings are shifted so the shallowest one is an h2.
 */
const WIX = /wixstatic\.com|wixsite\.com|wix\.com/i;
const NOTE = /^\s*(Extraction note|Attached document|Συνημμένο αρχείο \(το URL)/;
const CONTAINERS = new Set(['paragraph', 'link', 'listItem', 'list', 'emphasis', 'strong', 'blockquote', 'heading']);

const text = (node) => node.value ?? (node.children ? node.children.map(text).join('') : '');
const isBlank = (node) =>
  !node.children?.some((c) => !((c.type === 'text' && !c.value.trim()) || c.type === 'break'));

function prune(node) {
  if (!node.children) return;
  node.children = node.children.filter((child) => {
    if (child.type === 'html') {
      child.value = child.value.replace(/<!--[\s\S]*?-->/g, '');
      if (!child.value.trim()) return false;
    }
    if ((child.type === 'image' || child.type === 'link') && WIX.test(child.url ?? '')) return false;
    if ((child.type === 'blockquote' || child.type === 'paragraph') && NOTE.test(text(child))) return false;
    prune(child);
    if (CONTAINERS.has(child.type) && isBlank(child)) return false;
    return true;
  });
}

function walk(node, fn) {
  fn(node);
  node.children?.forEach((c) => walk(c, fn));
}

export default function remarkCleanWix() {
  return (tree) => {
    const cut = tree.children.findIndex(
      (n) => n.type === 'heading' && /^Στείλτε μας (ένα )?μήνυμα/.test(text(n).trim()),
    );
    if (cut !== -1) tree.children.length = cut;

    const h1 = tree.children.findIndex((n) => n.type === 'heading' && n.depth === 1);
    if (h1 !== -1) tree.children.splice(h1, 1);

    prune(tree);

    let min = 7;
    walk(tree, (n) => n.type === 'heading' && (min = Math.min(min, n.depth)));
    if (min !== 7 && min !== 2) {
      walk(tree, (n) => {
        if (n.type === 'heading') n.depth = Math.min(6, Math.max(2, n.depth + 2 - min));
      });
    }
  };
}
