// Keep responsive tables keyboard-reachable and give read-only GFM checklist
// inputs names derived from their visible task text. No runtime dependency.
function textOf(node) {
  if (node.type === 'text') return node.value ?? '';
  if (node.tagName === 'ul' || node.tagName === 'ol' || node.tagName === 'input') return '';
  return (node.children ?? []).map(textOf).join('');
}
export default function rehypeAccessibleDocs() {
  return root => {
    function visit(node, taskLabel) {
      if (node.type === 'element') {
        node.properties ??= {};
        if (node.tagName === 'table') node.properties.tabIndex = 0;
        if (node.tagName === 'li') {
          taskLabel = textOf(node).replace(/\s+/g, ' ').trim();
        }
        if (node.tagName === 'input' && node.properties.type === 'checkbox' && node.properties.disabled &&
            !node.properties.ariaLabel && !node.properties.ariaLabelledBy && taskLabel) {
          node.properties.ariaLabel = taskLabel;
        }
      }
      for (const child of node.children ?? []) visit(child, taskLabel);
    }
    visit(root, '');
  };
}
