import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa6";

function BackToTopBtn() {
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollBtn(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <button
      onClick={scrollToTop}
      aria-label="بازگشت به ابتدای صفحه"
      className={`fixed z-[120] right-6
      bottom-[calc(1.5rem+var(--quick-add-height))]
      max-lg:right-4
      max-lg:bottom-[calc(1rem+var(--mobile-nav-height)+var(--quick-add-height))]
      bg-darkest-gray rounded-lg text-white
      ${showScrollBtn ? "block" : "hidden"}
      p-3 cursor-pointer active:scale-96`}
    >
      <FaArrowUp size={20} />
    </button>
  );
}

export default BackToTopBtn;
