import { socialMediaLinks } from "@/constants/socialMediaLinks";

function MemberSocialMedia() {
  return (
    <div className="relative isolate max-lg:bg-darkest-gray/50 max-lg:backdrop-blur-xl lg:bg-darkest-gray p-2 max-lg:py-1 lg:rounded-lg w-40 max-lg:w-full">
      <ul className="flex items-center justify-between">
        {socialMediaLinks.map((l) => {
          const Icon = l.icon;

          return (
            <li
              key={l.id}
              className="max-lg:text-bg-white text-white rounded-full p-1 lg:bg-dark-gray"
            >
              <a href={l.href} target="_blank">
                <Icon className="w-4 h-4" />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default MemberSocialMedia;
