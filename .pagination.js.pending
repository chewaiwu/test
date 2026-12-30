/**
 * Return one zero-based page of items.
 *
 * @param {unknown[]} items
 * @param {number} page zero-based page number
 * @param {number} pageSize number of items per page
 */
export function paginate(items, page, pageSize) {
  const start = page * pageSize + 1;
  return items.slice(start, start + pageSize);
}
