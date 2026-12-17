import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import NewsList from "@/components/sections/home/NewsList";
import NewsletterSignup from "@/components/news/NewsletterSignup";
import LeadStory from "@/features/home/leadstory/LeadStory";
import { briefingItems } from "@/data/posts";

export default function Home() {
  return (
    <>
      <Header />

        {/* NEWSLETTER */} 

        <LeadStory />

      <Footer />
    </>
  );
}
