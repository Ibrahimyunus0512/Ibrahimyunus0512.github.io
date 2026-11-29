import { motion } from 'framer-motion';

// Architecture pipeline diagram: a row of nodes joined by animated connectors.
// Stacks vertically on small screens (see .arch in index.css).
export default function ArchDiagram({ flow, title }) {
  return (
    <figure className="arch" aria-label={`${title} architecture flow`}>
      <figcaption className="arch__cap">
        <span className="dot" /> system.flow
      </figcaption>
      <ol className="arch__list">
        {flow.map((node, i) => (
          <motion.li
            key={node.label}
            className="arch__node"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <span className="arch__idx">{String(i + 1).padStart(2, '0')}</span>
            <span className="arch__label">{node.label}</span>
            <span className="arch__sub">{node.sub}</span>
            {i < flow.length - 1 && <span className="arch__link" aria-hidden="true" />}
          </motion.li>
        ))}
      </ol>
    </figure>
  );
}
