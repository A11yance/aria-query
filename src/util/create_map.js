/**
 * Creates the `Map`-like collection that each export of this package uses.
 * Unlike a `Map`, `keys`, `values` and `entries` return arrays, and keys are
 * compared with `equals` so that object keys can be looked up by value.
 *
 * @template K, V
 * @param {Array<[K, V]>} entries
 * @param {(a: K, b: K) => boolean} [equals]
 * @returns {import('../types.js').QueryMap<K, V>}
 */
export function create_map(entries, equals = (a, b) => a === b) {
  /** @param {K} key */
  const get = (key) => entries.find((entry) => equals(key, entry[0]))?.[1];

  /** @type {import('../types.js').QueryMap<K, V>} */
  const map = {
    entries: () => entries,
    forEach(fn, this_arg = null) {
      for (const [key, value] of entries) {
        fn.call(this_arg, value, key, entries);
      }
    },
    get,
    has: (key) => !!get(key),
    keys: () => entries.map(([key]) => key),
    values: () => entries.map(([, value]) => value),
    [Symbol.iterator]: () => entries[Symbol.iterator](),
  };

  // keeps object spread and Object.assign from copying the iterator
  return Object.defineProperty(map, Symbol.iterator, {
    enumerable: false,
    writable: false,
    configurable: false,
  });
}
