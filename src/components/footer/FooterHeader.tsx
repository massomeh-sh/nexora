import { footerProductFeatures } from "@/constants/footerProductFeatures";

function FooterHeader() {
  return (
    <ul className="grid grid-cols-4 max-lg:grid-cols-2 max-sm:grid-cols-1 max-lg:gap-y-5 text-sm max-md:text-xs py-8">
      {footerProductFeatures.map((f) => {
        const Icon = f.icon;
        return (
          <li
            key={f.id}
            className="flex gap-2 w-full justify-start items-start"
          >
            <Icon size={25} className="text-primary-blue shrink-0" />
            <p className="flex flex-col gap-0.5 max-md:gap-1">
              <span className="text-white max-lg:text-xs">{f.title}</span>
              <span className="text-gray-500 text-xs max-lg:text-[10px]">
                {f.label}
              </span>
            </p>
          </li>
        );
      })}
    </ul>
  );
}

export default FooterHeader;
