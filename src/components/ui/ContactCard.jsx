const ContactCard = ({ icon, title, value, link }) => {
  const Tag = link ? "a" : "div";

  return (
    <Tag
      {...(link && { href: link, target: "_blank", rel: "noreferrer" })}
      className={`group flex items-center gap-5 rounded-3xl border border-line bg-graphite/90 p-6 transition duration-300 ${
        link ? "hover:-translate-y-2 hover:border-accent" : ""
      }`}
    >
      <span className="text-2xl text-accent transition duration-300 group-hover:scale-110">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block font-display text-base font-semibold text-snow">
          {title}
        </span>
        <span className="block break-words text-sm text-muted">{value}</span>
      </span>
    </Tag>
  );
};

export default ContactCard;
