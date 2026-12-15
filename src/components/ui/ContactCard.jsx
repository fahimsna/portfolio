const ContactCard = ({ icon, title, value, link }) => {
  const Tag = link ? "a" : "div";

  return (
    <Tag
      {...(link && { href: link, target: "_blank", rel: "noreferrer" })}
      className={`group flex items-center gap-5 rounded-3xl border border-slate-800 bg-[#111827]/90 p-6 transition duration-300 ${
        link ? "hover:-translate-y-2 hover:border-cyan-400" : ""
      }`}
    >
      <span className="text-3xl text-cyan-400 transition duration-300 group-hover:scale-110">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block font-display text-lg font-semibold text-white">
          {title}
        </span>
        <span className="block break-words text-slate-400">{value}</span>
      </span>
    </Tag>
  );
};

export default ContactCard;
