const Card = ({ children }) => {
  return (
    <div className="bg-graphite border border-line rounded-3xl p-8 hover:border-accent transition duration-300">
      {children}
    </div>
  );
};

export default Card;
