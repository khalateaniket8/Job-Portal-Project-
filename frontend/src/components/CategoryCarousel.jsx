
import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const categories = [
  "Frontend Developer",
  "Backend Developer",
  "Data Science",
  "Graphic Designer",
  "FullStack Developer",
];

const CategoryCarousel = () => {
  return (
    <section className="w-full py-16 px-4 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">
          <span className="text-sm font-semibold tracking-wider uppercase text-indigo-600">
            Explore Opportunities
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">
            Browse by <span className="text-indigo-600">Category</span>
          </h2>

          <p className="text-slate-500 mt-3 max-w-xl mx-auto">
            Discover exciting career opportunities and find the perfect role
            that matches your skills and interests.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative max-w-5xl mx-auto px-12">
          <Carousel opts={{ align: "start", loop: true }}>
            <CarouselContent className="-ml-4">
              {categories.map((cat, index) => (
                <CarouselItem
                  key={index}
                  className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
                >
                  <Button
                    variant="outline"
                    className="w-full h-14 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold text-sm shadow-sm transition-all duration-300 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 hover:shadow-lg hover:-translate-y-1"
                  >
                    {cat}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious className="left-0 border-slate-200 hover:bg-indigo-600 hover:text-white" />
            <CarouselNext className="right-0 border-slate-200 hover:bg-indigo-600 hover:text-white" />
          </Carousel>
        </div>

      </div>
    </section>
  );
};

export default CategoryCarousel;
