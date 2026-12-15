const Card = ({ children }) => {
  return (
    <div className="bg-card border border-line rounded-3xl p-8 hover:border-teal transition duration-300">
      {children}
    </div>
  );
};

export default Card;
