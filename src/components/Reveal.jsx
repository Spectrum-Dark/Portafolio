import { animated, useSpring } from "@react-spring/web";
import { useEffect, useRef, useState } from "react";

export function Reveal({ as = "div", children, className, delay = 0, ...props }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const styles = useSpring({
    opacity: visible ? 1 : 0,
    y: visible && !reducedMotion ? 0 : reducedMotion ? 0 : 18,
    delay: reducedMotion ? 0 : delay * 1000,
    config: { tension: 170, friction: 24, mass: 1 },
  });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setReducedMotion(media.matches);
    updateMotionPreference();
    media.addEventListener("change", updateMotionPreference);

    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) {
      setVisible(true);
      return () => media.removeEventListener("change", updateMotionPreference);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -48px 0px" },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      media.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  const Element = animated[as] ?? animated.div;
  return (
    <Element ref={ref} className={className} style={styles} {...props}>
      {children}
    </Element>
  );
}
