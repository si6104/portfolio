import PropTypes from 'prop-types';

function SectionWrapper({ id, children, className = '' }) {
  return (
    <section id={id} className={`relative overflow-hidden py-20 ${className}`}>
      {/* Gradient overlay for glass effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none" />
      
      <div className="relative z-10">
        {children}
      </div>
    </section>
  );
}

SectionWrapper.propTypes = {
  id: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

export default SectionWrapper;
