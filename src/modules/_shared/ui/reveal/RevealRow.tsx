import { motion } from "motion/react";
import { revealRow, useReveal } from "#/modules/_shared/lib/motion";

/**
 * A list row that reveals once when it scrolls into view (450ms, ease-out),
 * honouring prefers-reduced-motion and print (renders static, no enter).
 * className carries layout + look only; the reveal motion is owned here.
 */
export function RevealRow({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const { ref, visible } = useReveal();
  return (
    <motion.li
      ref={ref}
      variants={revealRow}
      initial={visible ? "visible" : "hidden"}
      animate="visible"
      className={className}
    >
      {children}
    </motion.li>
  );
}
