
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Search, Sparkles, ArrowRight } from "lucide-react";

const HeroSection = () => {
  const [keyword, setKeyword] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    if (!keyword.trim()) return;

    console.log("Searching for:", keyword);
    // TODO: Connect this with your job search API or navigation.
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4 py-20 md:py-28">

      {/* Background Decoration */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-indigo-200/30 rounded-full blur-3xl" />

      <div className="relative max-w-5xl mx-auto text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 shadow-sm">
          <Sparkles className="h-4 w-4 text-blue-600" />
          <span className="text-sm font-semibold text-blue-700">
            No. 1 Job Search Platform
          </span>
        </div>

        {/* Heading */}
        <h1 className="mt-7 text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
          Find Your Dream Job.
          <br />
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Build Your Future.
          </span>
        </h1>

        {/* Description */}
        <p className="max-w-2xl mx-auto mt-6 text-base md:text-lg leading-8 text-slate-500">
          Explore thousands of job opportunities, connect with top companies,
          and take the next step towards your dream career.
        </p>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="flex flex-col sm:flex-row items-center gap-3 max-w-2xl mx-auto mt-10 rounded-2xl sm:rounded-full border border-slate-200 bg-white p-2 shadow-xl shadow-blue-100/60"
        >
          <div className="flex items-center gap-3 w-full px-4">
            <Search className="h-5 w-5 text-slate-400 shrink-0" />

            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Job title, skills or company..."
              className="w-full py-3 outline-none border-none bg-transparent text-slate-700 placeholder:text-slate-400"
            />
          </div>

          <Button
            type="submit"
            className="w-full sm:w-auto rounded-xl sm:rounded-full px-8 py-6 bg-blue-600 hover:bg-indigo-700 text-white font-semibold transition-all duration-300"
          >
            Search Jobs
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </form>

        {/* Popular Searches */}
        <div className="flex flex-wrap justify-center items-center gap-2 mt-7 text-sm">
          <span className="text-slate-500 font-medium">
            Popular Searches:
          </span>

          {["Frontend", "Backend", "React Developer", "Full Stack"].map(
            (item) => (
              <button
                key={item}
                type="button"
                onClick={() => setKeyword(item)}
                className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
              >
                {item}
              </button>
            )
          )}
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
