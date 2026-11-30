import Modal from "./modal/Modal";
import nexoraLogo from "../assets/img/nexora-logo.png";
import DotsSpinner from "./DotsSpinner";

function PageLoader() {
  return (
    <Modal
      open={true}
      className="flex flex-col items-center justify-center bg-white m-auto w-[250px] max-md:w-[200px] rounded-lg p-8"
    >
      <div className="w-32 max-md:w-25 h-20 max-md:h-15">
        <img
          src={nexoraLogo}
          alt="صفحه ی اصلی نکسورا"
          className="w-full h-full object-cover"
        />
      </div>

      <span className="mb-5 text-3xl text-primary-blue italic font-semibold">
        نکسورا
      </span>
      <DotsSpinner />
    </Modal>
  );
}

export default PageLoader;
