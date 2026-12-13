/** Packs entities into a single JSON-LD `@graph` so crawlers see one connected entity set per page. */
import type { Graph, Thing } from "schema-dts";

/**
 * Packs multiple Schema.org entities into a single unified JSON-LD graph.
 * Prevents multiple disconnected script tags from confusing search crawlers.
 *
 * @param schemas - Array of Schema.org Thing entities
 * @returns Complete Schema.org Graph object
 */
export function createCompositeGraph(schemas: Thing[]): Graph {
  return {
    "@context": "https://schema.org",
    "@graph": schemas,
  };
}
