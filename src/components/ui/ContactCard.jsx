const ContactCard = ({ icon, title, value, link }) => {
  const Tag = link ? "a" : "div";

  return (
    <Tag
      {...(link && { href: link, target: "_blank", rel: "noreferrer" })}
      className={`group flex items-center gap-5 rounded-3xl border border-line bg-card/90 p-6 transition duration-300 ${
        link ? "hover:-translate-y-2 hover:border-teal" : ""
      }`}
    >
      <span className="text-2xl text-gold transition duration-300 group-hover:scale-110">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block font-display text-base font-semibold text-cream">
          {title}
        </span>
        <span className="block break-words text-sm text-muted">{value}</span>
      </span>
    </Tag>
  );
};

export default ContactCard;
