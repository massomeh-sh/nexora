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
      className={`fixed back-to-top z-30 right-6 max-lg:right-4 bg-darkest-gray rounded-lg text-white ${showScrollBtn ? "block" : "hidden"} p-3 cursor-pointer active:scale-96`}
    >
      <FaArrowUp size={20} />
    </button>
  );
}

export default BackToTopBtn;
