import { axe } from 'jest-axe';

/**
 * Assert zero axe accessibility violations on a rendered DOM node.
 * Usage: await checkA11y(container)
 */
export async function checkA11y(container: Element): Promise<void> {
  const results = await axe(container);
  expect(results).toHaveNoViolations();
}
