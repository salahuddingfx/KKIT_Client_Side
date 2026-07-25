import React from "react";
import Hero from "@/components/sections/Hero";
import TrustedCompanies from "@/components/sections/TrustedCompanies";
import FeaturedServices from "@/components/sections/FeaturedServices";
import FeaturedCourses from "@/components/sections/FeaturedCourses";
import Categories from "@/components/sections/Categories";
import LearningRoadmap from "@/components/sections/LearningRoadmap";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import OurProcess from "@/components/sections/OurProcess";
import PortfolioPreview from "@/components/sections/PortfolioPreview";
import StudentSuccess from "@/components/sections/StudentSuccess";
import Testimonials from "@/components/sections/Testimonials";
import TeamPreview from "@/components/sections/TeamPreview";
import LatestBlogs from "@/components/sections/LatestBlogs";
import FAQ from "@/components/sections/FAQ";
import CallToAction from "@/components/sections/CallToAction";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <TrustedCompanies />
      <FeaturedServices />
      <FeaturedCourses />
      <Categories />
      <LearningRoadmap />
      <WhyChooseUs />
      <OurProcess />
      <PortfolioPreview />
      <StudentSuccess />
      <Testimonials />
      <TeamPreview />
      <LatestBlogs />
      <FAQ />
      <CallToAction />
    </div>
  );
}
