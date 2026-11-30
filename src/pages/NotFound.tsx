import { Link, useNavigate } from "react-router";
import seaVideo from "../assets/videos/sea-waves.mp4";
import seaVideoLow from "../assets/videos/blue-sea.webp";
import React, { useState } from "react";

function NotFoundPage() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const page = search.trim();
    if (!page) return;

    navigate(`/${page}`, { replace: true });
  };

  return (
    <section className="relative min-h-screen">
      <video
        muted
        autoPlay
        loop
        playsInline
        className="w-full h-full object-cover absolute inset-0"
      >
        <source src={seaVideoLow} type="video/webp" />
        <source src={seaVideo} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-slate-900/70" />
      <form
        onSubmit={handleSubmit}
        className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 left-1/2 flex flex-col items-center justify-center gap-4 text-white"
      >
        <span lang="en" className="text-9xl font-semibold">
          404
        </span>
        <p className="text-center">متاسفانه صفحه مورد نظر پیدا نشد.</p>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border-2 border-white outline-none w-sm max-sm:w-xs h-10 px-4 rounded-sm caret-white hover:border-blue-600 placeholder:text-white focus:border-blue-600 transition-colors duration-200"
          placeholder="جستجو صفحه مورد نظر..."
        />
        <p>
          شروع از
          <Link
            to="/"
            replace
            className="underline underline-offset-6 hover:text-blue-600 transition-colors duration-200"
          >
            صفحه ی اصلی
          </Link>
        </p>
      </form>
    </section>
  );
}

export default NotFoundPage;
