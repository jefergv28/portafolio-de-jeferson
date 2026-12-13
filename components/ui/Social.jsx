import Link from "next/link";
import { FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const socials = [
  { icon: <FaGithub />, path: "https://github.com/jefergv28" },
  {
    icon: <FaLinkedinIn />,
    path: "https://www.linkedin.com/in/jeferson-galvis-vega-4078a5202/",
  },
  { icon: <FaInstagram />, path: "https://www.instagram.com/jefergv28/" },
];

const Social = ({ containerStyles, iconStyles }) => {
  return (
    <div className={containerStyles}>
      {socials.map(
        (item, index) =>
          !!item.path && ( // Evitar enlaces vacíos
            <Link
              key={index}
              href={item.path}
              target="_blank"
              rel="noopener noreferrer"
              className={iconStyles}
            >
              {item.icon}
            </Link>
          )
      )}
    </div>
  );
};

export default Social;
