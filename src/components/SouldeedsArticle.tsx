"use client";

import { ClockIcon, UsersIcon } from "lucide-react";
import { Menu, X } from "lucide-react";
import React from "react";
import { useState, useEffect } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export const SouldeedsArticle = (): JSX.Element => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(4);

  const topReadsData = [
    {
      image: "/unsplash-lq-sowqdk84.png",
      title: "How to Balance Faith & Love in Today's World",
      description: "Explore Faith, Values, and Meaningful Connections",
      category: "Faith & Lifestyle",
      author: "Admin",
      date: "21, July",
      comments: "10+",
    },
    {
      image: "/unsplash-lq-sowqdk84-1.png",
      title: "5 Signs of a Meaningful Relationship",
      description: "Explore Faith, Values, and Meaningful Connections",
      category: "Faith & Lifestyle",
      author: "Admin",
      date: "21, July",
      comments: "10+",
    },
    {
      image: "/unsplash-lq-sowqdk84-2.png",
      title: "Why Serving Together Builds Stronger Bonds?",
      description: "Explore Faith, Values, and Meaningful Connections",
      category: "Faith & Lifestyle",
      author: "Admin",
      date: "21, July",
      comments: "10+",
    },
    {
      image: "/unsplash-lq-sowqdk84-3.png",
      title: "Explore Faith, Values, and Meaningful Connections",
      description: "Explore Faith, Values, and Meaningful Connections",
      category: "Faith & Lifestyle",
      author: "Admin",
      date: "21, July",
      comments: "10+",
    },
  ];

  const categoryFilters = [
    { name: "All", active: true, variant: "default" },
    { name: "Faith & Values", active: false, variant: "outline" },
    { name: "Relationships", active: false, variant: "outline" },
    { name: "Community & Service", active: false, variant: "outline" },
    { name: "Personal Growth", active: false, variant: "outline" },
    { name: "Faith & Lifestyle", active: false, variant: "outline" },
  ];

  const latestArticles = [
    {
      image: "/rectangle-22879.png",
      title: "How to Build a Profile That Reflects Your True Self",
      description: "Explore Faith, Values, and Meaningful Connections",
      category: "Faith & Lifestyle",
      author: "Admin",
      date: "21, July",
      comments: "10+",
    },
    {
      image: "/rectangle-22880.png",
      title: "Practicing Gratitude in Relationships",
      description: "Explore Faith, Values, and Meaningful Connections",
      category: "Faith & Lifestyle",
      author: "Admin",
      date: "21, July",
      comments: "10+",
    },
    {
      image: "/rectangle-22881.png",
      title: "The Role of Service in Building Lasting Bonds",
      description: "Explore Faith, Values, and Meaningful Connections",
      category: "Faith & Lifestyle",
      author: "Admin",
      date: "21, July",
      comments: "10+",
    },
  ];

  const navigationItems = [
    { name: "Home", href: "#" },
    { name: "Projects", href: "#" },
    { name: "Groups", href: "#" },
    { name: "How it Works", href: "#" },
  ];

  const totalPages = Math.ceil(topReadsData.length / itemsPerPage);

  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth >= 1280) {
        setItemsPerPage(4);
      } else if (window.innerWidth >= 1024) {
        setItemsPerPage(3);
      } else if (window.innerWidth >= 640) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(1);
      }
    };

    window.addEventListener("resize", updateItemsPerPage);
    updateItemsPerPage();

    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  useEffect(() => {
    if (currentPage >= totalPages) {
      setCurrentPage(Math.max(0, totalPages - 1));
    }
  }, [currentPage, totalPages]);

  return (
    <div className="bg-[#ffffff] overflow-hidden w-full max-w-none relative">
      {/* Background decorative elements */}
      <div className="absolute top-[829px] left-[1391px] w-[485px] h-[497px] rounded-[242.5px/248.5px] blur-[50px] [background:conic-gradient(from_180deg_at_50%_50%,rgba(185,218,251,0.2)_0%,rgba(152,149,238,0.2)_0%,rgba(197,84,146,0.2)_0%,rgba(236,172,173,0.2)_27%)] opacity-70" />
      <div className="absolute top-[1326px] left-[-108px] w-[485px] h-[497px] rounded-[242.5px/248.5px] blur-[50px] [background:conic-gradient(from_180deg_at_50%_50%,rgba(185,218,251,0.2)_0%,rgba(152,149,238,0.2)_0%,rgba(197,84,146,0.2)_0%,rgba(236,172,173,0.2)_27%)] opacity-70" />
      <div className="absolute top-[2929px] left-[51px] w-[485px] h-[497px] rounded-[242.5px/248.5px] blur-[50px] [background:conic-gradient(from_180deg_at_50%_50%,rgba(185,218,251,0.2)_0%,rgba(152,149,238,0.2)_0%,rgba(197,84,146,0.2)_0%,rgba(236,172,173,0.2)_27%)] opacity-70" />
      <div className="absolute top-[2929px] left-[1433px] w-[485px] h-[497px] rounded-[242.5px/248.5px] blur-[50px] [background:conic-gradient(from_180deg_at_50%_50%,rgba(185,218,251,0.2)_0%,rgba(152,149,238,0.2)_0%,rgba(197,84,146,0.2)_0%,rgba(236,172,173,0.2)_27%)] opacity-70" />

      {/* Navigation Header */}
      <header className="flex w-full items-center justify-between px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 py-3 sm:py-4 bg-white shadow-sm border-b border-gray-100 relative z-50">
        <img
          className="w-[100px] h-[28px] sm:w-[120px] sm:h-[34px] md:w-[140px] md:h-[39px] lg:w-[160px] lg:h-[45px] object-cover flex-shrink-0"
          alt="Add a heading"
          src="/add-a-heading--6--1.svg"
        />

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 flex-1 justify-center">
          {navigationItems.map((item, index) => (
            <div
              key={index}
              className="inline-flex items-center gap-2.5 relative cursor-pointer hover:text-[#87127c] transition-colors duration-200"
            >
              <div className="relative [font-family:'Inter',Helvetica] font-medium text-[#6b7280] text-sm lg:text-base tracking-[0] leading-6 whitespace-nowrap hover:text-[#87127c] transition-colors duration-200">
                {item.name}
              </div>
            </div>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <Button className="hidden sm:flex px-3 py-2 md:px-4 md:py-2 lg:px-6 lg:py-3 bg-[#87127c] hover:bg-[#6d0f5f] rounded-lg h-auto transition-colors duration-200 shadow-sm">
          <div className="relative [font-family:'Inter',Helvetica] font-semibold text-white text-xs sm:text-sm text-center tracking-[0] leading-5 whitespace-nowrap">
            Sign Up for Early Access
          </div>
        </Button>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden w-8 h-8 sm:w-10 sm:h-10 p-0"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="w-5 h-5 sm:w-6 sm:h-6 text-[#87127c]" />
          ) : (
            <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-[#87127c]" />
          )}
        </Button>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-100 z-40">
            <nav className="flex flex-col py-4">
              {navigationItems.map((item, index) => (
                <div
                  key={index}
                  className="px-6 py-3 cursor-pointer hover:bg-gray-50 transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <div className="[font-family:'Inter',Helvetica] font-medium text-[#6b7280] text-base tracking-[0] leading-6 hover:text-[#87127c] transition-colors duration-200">
                    {item.name}
                  </div>
                </div>
              ))}
              <div className="px-6 py-3 sm:hidden">
                <Button className="w-full px-4 py-3 bg-[#87127c] hover:bg-[#6d0f5f] rounded-lg h-auto transition-colors duration-200 shadow-sm">
                  <div className="[font-family:'Inter',Helvetica] font-semibold text-white text-sm text-center tracking-[0] leading-5">
                    Sign Up for Early Access
                  </div>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content Container */}
      <div className="max-w-[1500px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24">
        {/* Featured Article Section */}
        <section className="flex flex-col items-start gap-[5px] mt-8 sm:mt-12 md:mt-16 lg:mt-20 xl:mt-[87px] mb-4 sm:mb-6 md:mb-8 lg:mb-[34px]">
          <div className="relative [font-family:'Inter',Helvetica] font-bold text-transparent text-2xl sm:text-3xl md:text-4xl lg:text-[40px] tracking-[0] leading-tight whitespace-nowrap">
            <span className="text-black">Featured </span>
            <span className="text-[#87127c]">Article</span>
          </div>
          <div className="relative w-6 sm:w-7 md:w-8 lg:w-[35px] h-[2px] sm:h-[2.5px] md:h-[3px] bg-[#87127c] rounded-[999px]" />
        </section>

        <Card className="flex flex-col w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] xl:h-[688px] items-start justify-end gap-2.5 p-4 sm:p-6 md:p-8 lg:p-10 mb-8 sm:mb-12 md:mb-16 lg:mb-20 xl:mb-[116px] rounded-[15px] sm:rounded-[20px] bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(0,0,0,0.5)_100%),url(/frame-9.png)] bg-cover bg-center border-0 cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] group">
          <CardContent className="p-0">
            <div className="flex w-full max-w-[278px] items-center gap-3 sm:gap-4 md:gap-6 relative flex-[0_0_auto] mb-2 sm:mb-3 md:mb-4">
              <Badge className="px-3 py-1.5 sm:px-4 sm:py-2 bg-[#fffffff5] rounded-[38px] border border-solid border-[#87127c] backdrop-blur-[10px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(10px)_brightness(100%)] group-hover:bg-[#87127c] group-hover:text-white transition-all duration-300">
                <div className="[font-family:'Inter',Helvetica] font-medium text-[#87127c] group-hover:text-white text-xs sm:text-sm tracking-[0] leading-[13.7px] whitespace-nowrap transition-colors duration-300">
                  Faith & Lifestyle
                </div>
              </Badge>
              <img
                className="relative w-6 sm:w-8 md:w-10 h-px object-cover"
                alt="Line"
                src="/line-1.svg"
              />
              <div className="relative w-fit font-body-base-medium font-[number:var(--body-base-medium-font-weight)] text-white text-sm sm:text-base tracking-[var(--body-base-medium-letter-spacing)] leading-[var(--body-base-medium-line-height)] whitespace-nowrap [font-style:var(--body-base-medium-font-style)]">
                9 Sep, 2025
              </div>
            </div>
            <div className="relative w-full max-w-[924px] [font-family:'Inter',Helvetica] font-medium text-white text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-[44px] tracking-[0] leading-tight group-hover:text-[#f0f0f0] transition-colors duration-300">
              The Role of Service in Building Lasting Bonds
            </div>
          </CardContent>
        </Card>

        {/* Top Reads Section */}
        <section className="mb-20 lg:mb-[140px]">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full mb-10 lg:mb-[60px] gap-4 sm:gap-0">
            <div className="flex flex-col items-start gap-2">
              <h2 className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[48px] leading-tight">
                <span className="text-black">Top </span>
                <span className="text-[#87127c]">Reads</span>
              </h2>
              <div className="w-20 md:w-24 lg:w-[120px] h-[4px] bg-[#87127c] rounded" />
            </div>
            <Button
              variant="outline"
              className="px-6 md:px-8 py-2 sm:py-3 border-[#87127c] text-[#87127c] rounded-[50px] h-auto hover:bg-[#87127c] hover:text-white transition-colors duration-200"
            >
              See All
            </Button>
          </div>

          {/* ✅ Swiper Carousel */}
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              320: { slidesPerView: 1 }, // Mobile
              640: { slidesPerView: 2 }, // Tablet
              1024: { slidesPerView: 3 }, // Laptop
              1280: { slidesPerView: 4 }, // Desktop
            }}
            className="pb-16" // ensures dots sit below cards
          >
            {topReadsData.map((article, index) => (
              <SwiperSlide key={index} className="h-auto">
                <Card className="w-full flex flex-col bg-white rounded-[20px] shadow-[0px_8px_32px_rgba(0,0,0,0.08)] hover:shadow-[0px_16px_48px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 overflow-hidden border-0">
                  <img
                    className="w-full h-[240px] lg:h-[260px] object-cover"
                    alt="Article"
                    src={article.image}
                  />
                  <CardContent className="p-6 flex flex-col gap-3 relative">
                    <Badge className="absolute -top-[20px] left-[20px] px-4 py-2 bg-white rounded-[20px] shadow border-0">
                      <div className="font-medium text-[#87127c] text-sm">
                        {article.category}
                      </div>
                    </Badge>
                    <h3 className="font-semibold text-black text-lg sm:text-xl mb-3 truncate">
                      {article.title}
                    </h3>
                    <p className="text-[#6b7280] text-sm sm:text-base mb-4 line-clamp-2">
                      {article.description}
                    </p>
                    <div className="flex justify-between text-xs sm:text-sm">
                      <div className="flex items-center gap-1">
                        <span className="text-[#6b7280]">By</span>
                        <span className="font-semibold text-[#87127c]">
                          {article.author}
                        </span>
                      </div>
                      <div className="flex gap-4 text-[#6b7280]">
                        <div className="flex items-center gap-1">
                          <ClockIcon className="w-4 h-4" />
                          <span>{article.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <UsersIcon className="w-4 h-4" />
                          <span>{article.comments}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>

        {/* Latest Articles Section */}
        <section className="mb-8 sm:mb-12 md:mb-16 lg:mb-20 xl:mb-[116px]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full mb-4 sm:mb-5 lg:mb-[20px] gap-4 sm:gap-0">
            <h2 className="[font-family:'Inter',Helvetica] font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[48px] tracking-[0] leading-tight whitespace-nowrap">
              <span className="text-black">Latest </span>
              <span className="text-[#87127c]">Articles</span>
            </h2>
            <Button
              variant="outline"
              className="px-4 sm:px-6 md:px-8 py-2 sm:py-3 border-[#87127c] text-[#87127c] rounded-[50px] h-auto hover:bg-[#87127c] hover:text-white transition-colors duration-200"
            >
              <div className="relative w-fit [font-family:'Inter',Helvetica] font-medium text-sm sm:text-base tracking-[0] leading-[20px] whitespace-nowrap">
                See All
              </div>
            </Button>
          </div>
          <div className="w-16 sm:w-20 md:w-24 lg:w-[120px] h-[3px] sm:h-[4px] bg-[#87127c] rounded-[2px] mb-6 sm:mb-8 lg:mb-[40px]" />

          {/* Category filters */}
          <div className="flex gap-2 sm:gap-3 lg:gap-[12px] mb-6 sm:mb-8 lg:mb-[50px] flex-wrap items-center">
            {categoryFilters.map((filter, index) => (
              <Button
                key={index}
                variant={filter.active ? "default" : "outline"}
                className={`px-3 sm:px-4 lg:px-6 py-2 sm:py-2.5 lg:py-3 rounded-[50px] h-auto text-xs sm:text-sm font-medium ${
                  filter.active
                    ? "bg-[#87127c] text-white border-[#87127c] shadow-md"
                    : "border-gray-300 text-gray-600 hover:border-[#87127c] hover:text-[#87127c] hover:shadow-sm"
                }`}
              >
                {filter.name}
              </Button>
            ))}
            <Button
              variant="ghost"
              size="icon"
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#87127c] text-white hover:bg-[#6d0f5f] ml-1 sm:ml-2"
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Button>
          </div>

          {/* Articles grid */}
          <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-[50px]">
            {/* Main article */}
            <div className="flex-1 lg:max-w-[58%]">
              <div className="relative group cursor-pointer">
                <img
                  className="w-full h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] rounded-[15px] sm:rounded-[20px] object-cover mb-4 sm:mb-5 lg:mb-[20px] transition-transform duration-300 group-hover:scale-[1.02]"
                  alt="Rectangle"
                  src="/rectangle-22877.png"
                />
                <Badge className="absolute top-4 left-4 sm:top-6 sm:left-6 lg:top-[30px] lg:left-[30px] inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 bg-white rounded-full shadow-md border-0">
                  <div className="[font-family:'Inter',Helvetica] font-medium text-[#87127c] text-xs sm:text-sm">
                    Faith & Lifestyle
                  </div>
                </Badge>
              </div>
              <h3 className="[font-family:'Inter',Helvetica] font-bold text-black text-xl sm:text-2xl md:text-3xl lg:text-[32px] tracking-[0] leading-tight mb-3 sm:mb-4 lg:mb-[12px] hover:text-[#87127c] transition-colors duration-200 cursor-pointer">
                Halal Dating vs. Soulful Marriage: Understanding the Difference
              </h3>
              <p className="font-normal text-gray-600 text-sm sm:text-base leading-[22px] sm:leading-[24px] [font-family:'Inter',Helvetica] tracking-[0] mb-3 sm:mb-4 lg:mb-[16px]">
                Explore Faith, Values, and Meaningful Connections
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 lg:gap-6 text-xs sm:text-sm text-gray-500 mt-3 sm:mt-4">
                <div className="flex items-center gap-2">
                  <span className="font-normal">By </span>
                  <span className="font-medium text-[#87127c] hover:underline cursor-pointer">
                    Admin
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <ClockIcon className="w-3 sm:w-4 h-3 sm:h-4" />
                    <span>21, July</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <UsersIcon className="w-3 sm:w-4 h-3 sm:h-4" />
                    <span>10+</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Side articles */}
            <div className="flex-1 lg:max-w-[42%] flex flex-col gap-6 sm:gap-8 lg:gap-[60px] py-0 lg:py-4">
              {latestArticles.map((article, index) => (
                <div
                  key={index}
                  className="flex gap-3 sm:gap-4 lg:gap-[20px] items-start group cursor-pointer hover:bg-gray-50 p-3 sm:p-4 lg:p-6 rounded-[12px] sm:rounded-[16px] transition-all duration-200 -m-3 sm:-m-4 lg:-m-6 min-h-[120px] sm:min-h-[140px]"
                >
                  <div className="relative">
                    <img
                      className="w-[120px] sm:w-[150px] lg:w-[180px] h-[90px] sm:h-[115px] lg:h-[140px] rounded-[12px] sm:rounded-[16px] object-cover flex-shrink-0 transition-transform duration-300 group-hover:scale-[1.05]"
                      alt="Rectangle"
                      src={article.image}
                    />
                    <Badge className="absolute top-2 left-2 sm:top-[10px] sm:left-[10px] inline-flex items-center px-2 sm:px-3 py-1 sm:py-1.5 bg-white rounded-full shadow-sm border-0">
                      <div className="[font-family:'Inter',Helvetica] font-medium text-[#87127c] text-[10px] sm:text-xs">
                        {article.category}
                      </div>
                    </Badge>
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between py-1 sm:py-2">
                    <h4 className="[font-family:'Inter',Helvetica] font-bold text-black text-sm sm:text-base lg:text-[20px] tracking-[0] leading-tight mb-2 sm:mb-[8px] line-clamp-2 group-hover:text-[#87127c] transition-colors duration-200">
                      {article.title}
                    </h4>
                    <p className="font-normal text-gray-600 text-xs sm:text-sm lg:text-[15px] leading-[18px] sm:leading-[20px] lg:leading-[22px] [font-family:'Inter',Helvetica] tracking-[0] mb-2 sm:mb-3 lg:mb-[12px] line-clamp-2">
                      {article.description}
                    </p>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-2 lg:gap-4 text-xs sm:text-sm text-gray-500 flex-wrap mt-auto">
                      <div className="flex items-center gap-2">
                        <span className="font-normal">By </span>
                        <span className="font-medium text-[#87127c] hover:underline cursor-pointer">
                          {article.author}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 sm:gap-4">
                        <div className="flex items-center gap-1 sm:gap-2">
                          <ClockIcon className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span>{article.date}</span>
                        </div>
                        <div className="flex items-center gap-1 sm:gap-2">
                          <UsersIcon className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span>{article.comments}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section - Full Width */}
      </div>

      <section className="w-full py-8 sm:py-12 md:py-16 lg:py-20 xl:py-[90px] mb-8 sm:mb-12 md:mb-16 lg:mb-20 xl:mb-[90px] relative bg-[url('/vector.svg')] bg-no-repeat bg-center bg-cover">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 flex flex-col lg:flex-row gap-6 sm:gap-8 md:gap-12 lg:gap-[60px] items-center">
          <img
            className="w-full max-w-[300px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[536px] h-auto lg:h-[357px] object-cover"
            alt="Newsletter Image"
            src="/image-81.svg"
          />
          <div className="flex flex-col relative z-10 flex-1">
            <div className="[font-family:'Inter',Helvetica] font-medium text-[#393939] text-base sm:text-lg tracking-[0] leading-[24px] whitespace-nowrap mb-3 sm:mb-4">
              Get Our Weekly
            </div>
            <div className="[font-family:'Inter',Helvetica] font-bold text-[#87127c] text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[48px] tracking-[0] leading-tight mb-3 sm:mb-4">
              Newsletter
            </div>
            <div className="w-10 sm:w-12 md:w-[60px] h-[2px] sm:h-[3px] bg-[#87127c] rounded-[999px] mb-4 sm:mb-6" />
            <div className="max-w-[600px] [font-family:'Inter',Helvetica] font-normal text-[#5a5a5a] text-sm sm:text-base tracking-[0] leading-[22px] sm:leading-[24px] mb-5 sm:mb-8">
              Receive weekly articles rooted in faith, relationships, and
              soulful living, carefully curated to guide you towards building
              meaningful connections, living with purpose, and finding love that
              aligns with your values.
            </div>
            <div className="w-full max-w-[500px] h-10 sm:h-12 flex relative">
              <Input
                className="w-full h-10 sm:h-12 bg-[#ffffff] rounded-[20px] sm:rounded-[25px] border border-solid border-[#e0e0e0] pl-4 sm:pl-6 pr-[100px] sm:pr-[140px] text-xs sm:text-sm"
                placeholder="Email Address"
              />
              <Button className="absolute right-0 top-0 w-[90px] sm:w-[130px] h-10 sm:h-12 bg-[#87127c] hover:bg-[#6d0f5f] rounded-[20px] sm:rounded-[25px] transition-colors duration-200">
                <div className="[font-family:'Inter',Helvetica] font-semibold text-[#ffffff] text-xs sm:text-sm text-center tracking-[0] leading-[20px]">
                  SUBSCRIBE
                </div>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1500px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24">
        {/* App Download Section */}
        <div className="w-full max-w-[1340px] h-auto aspect-[2.5/1] sm:aspect-[2.8/1] lg:aspect-[2.56/1] bg-white rounded-2xl overflow-hidden border border-solid border-gray-200 relative mx-auto mb-8 sm:mb-12 md:mb-16 lg:mb-20 xl:mb-[116px]">
          {/* Decorative elements (can be hidden on smaller screens if needed) */}
          <div className="absolute top-0 left-0 w-full h-full opacity-50 hidden md:block">
            <div className="absolute top-[55px] right-[-144px] w-[485px] h-[497px] rounded-full blur-[50px] [background:conic-gradient(from_180deg_at_50%_50%,rgba(185,218,251,0.2)_0%,rgba(152,149,238,0.2)_0%,rgba(197,84,146,0.2)_0%,rgba(236,172,173,0.2)_27%)] opacity-70" />
            <div className="absolute top-[-25px] left-[-115px] w-[485px] h-[497px] rounded-full blur-[50px] [background:conic-gradient(from_180deg_at_50%_50%,rgba(185,218,251,0.2)_0%,rgba(152,149,238,0.2)_0%,rgba(197,84,146,0.2)_0%,rgba(236,172,173,0.2)_27%)] opacity-70" />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between w-full h-full p-6 sm:p-8 md:p-0">
            {/* Content */}
            <div className="w-full md:w-1/2 lg:pl-16 xl:pl-20 text-center md:text-left">
              <h2 className="[font-family:'Roboto',Helvetica] font-extrabold text-[#87127c] text-2xl sm:text-3xl lg:text-4xl xl:text-5xl leading-tight">
                Find Your Perfect Match Today!
              </h2>
              <p className="[font-family:'Roboto',Helvetica] font-normal text-gray-700 text-sm sm:text-base lg:text-lg mt-2 sm:mt-4 max-w-md mx-auto md:mx-0">
                Start Your Journey To Meaningful Connections In Just A Few Taps.
                Download The App And Join A Growing Community Of Like-minded
                Individuals.
              </p>
              {/* Download Buttons */}
              <div className="mt-6 sm:mt-8 flex flex-row gap-3 sm:gap-4 justify-center md:justify-start">
                <img
                  className="h-10 sm:h-12 lg:h-14 w-auto cursor-pointer transition-transform hover:scale-105"
                  alt="Get it on Google Play"
                  src="/toppng-2.png"
                />
                <img
                  className="h-10 sm:h-12 lg:h-14 w-auto cursor-pointer transition-transform hover:scale-105"
                  alt="Download on the App Store"
                  src="/pngitem-1144050-3.png"
                />
              </div>
            </div>

            {/* Phone Image */}
            <div className="w-full md:w-1/2 h-64 sm:h-80 md:h-full relative mt-8 md:mt-0">
              <img
                className="absolute w-auto sm:h-[120%] md:h-[140%] h-[100%] max-w-none 
             top-[25%] sm:top-[22%] md:top-[18%] lg:top-[17%] xl:top-[14.69%] 
             right-[10%] sm:right-[12%] md:right-[14%] lg:right-[10%] xl:right-[11.64%] 
             object-contain z-20"
                alt="Souldeeds App"
                src="/rectangle.png"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer gradient */}
    </div>
  );
};
