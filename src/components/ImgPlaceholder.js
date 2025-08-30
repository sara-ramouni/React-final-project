const Img = ({ src, alt = "", className = "" }) => (
  <img 
    src={src} 
    alt={alt} 
    className={`rounded-3xl ${className}`} 
  />
);

export default Img;
