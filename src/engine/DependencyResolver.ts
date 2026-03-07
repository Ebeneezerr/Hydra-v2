/**
 * DependencyResolver extracts resource references from specs using template patterns.
 */
export class DependencyResolver {
  // Pattern: ${resources.name} or ${resources.name.property...}
  // We only capture the resource name (first identifier after resources.)
  private readonly pattern = /\$\{resources\.([a-zA-Z0-9_-]+)(?:\..*)?\}/g;

  /**
   * Extract all resource names that a spec depends on.
   */
  extractDependencies(spec: unknown): Set<string> {
    const dependencies = new Set<string>();
    const text = JSON.stringify(spec);

    let match: RegExpExecArray | null;
    while ((match = this.pattern.exec(text)) !== null) {
      // match[1] is the resource name (before any property access)
      const resourceName = match[1];
      dependencies.add(resourceName);
    }

    return dependencies;
  }
}
