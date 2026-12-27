export const toText = (node) =>
  node.type === 'text'
    ? node.value
    : (node.children ?? []).map(toText).join('');

export const findNode = (test) => (nodes) => {
  for (const node of nodes) {
    if (test(node)) {
      return node;
    }
    const found = findNode(test)(node.children ?? []);
    if (found) {
      return found;
    }
  }
};
