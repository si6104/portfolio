import PropTypes from 'prop-types';

/**
 * ScrollReveal Component
 * Scroll animations disabled - renders children directly
 */
function ScrollReveal({
  as: Component = 'div',
  className = '',
  children,
  ...props
}) {
  return (
    <Component className={className} {...props}>
      {children}
    </Component>
  );
}

ScrollReveal.propTypes = {
  animation: PropTypes.string,
  delay: PropTypes.number,
  threshold: PropTypes.number,
  rootMargin: PropTypes.string,
  once: PropTypes.bool,
  as: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default ScrollReveal;
