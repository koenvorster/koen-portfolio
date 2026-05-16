import React from 'react';

const MOTION_PROP_NAMES = new Set([
  'animate',
  'exit',
  'initial',
  'layout',
  'layoutId',
  'transition',
  'variants',
  'viewport',
  'whileHover',
  'whileInView',
  'whileTap',
]);

function stripMotionProps(props: Record<string, unknown>) {
  return Object.fromEntries(
    Object.entries(props).filter(([key]) => !MOTION_PROP_NAMES.has(key))
  );
}

const motion = new Proxy(
  {},
  {
    get: (_target, tagName) =>
      ({ children, ...rest }: { children?: React.ReactNode; [key: string]: unknown }) =>
        React.createElement(tagName as string, stripMotionProps(rest), children),
  }
);

module.exports = {
  motion,
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  useReducedMotion: () => false,
};