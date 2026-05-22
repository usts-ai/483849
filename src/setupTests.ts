import "@testing-library/jest-dom";

jest.mock("framer-motion", () => {
  const React = require("react");
  const motionHandler = () => ({
    ref: null,
    onClick: undefined,
    style: undefined,
  });

  const motionProxy = new Proxy(
    {},
    {
      get: (_target, prop) => {
        if (prop === "div" || typeof prop === "string") {
          return React.forwardRef(
            (
              props: React.ComponentProps<"div"> & {
                initial?: unknown;
                animate?: unknown;
                exit?: unknown;
                transition?: unknown;
                whileHover?: unknown;
                whileTap?: unknown;
                whileInView?: unknown;
                viewport?: unknown;
              },
              ref: React.Ref<HTMLDivElement>
            ) => {
              const {
                initial: _i,
                animate: _a,
                exit: _e,
                transition: _t,
                whileHover: _wh,
                whileTap: _wt,
                whileInView: _wiv,
                viewport: _vp,
                ...rest
              } = props;
              const Tag = String(prop);
              return React.createElement(Tag, { ...rest, ref });
            }
          );
        }
        return motionHandler;
      },
    }
  );

  return {
    motion: motionProxy,
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: () => 0,
  };
});
