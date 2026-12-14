import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import NewsList from "@/components/sections/home/NewsList";
import NewsletterSignup from "@/components/sections/home/NewsletterSignup";
import { briefingItems } from "@/data/posts";

export default function Home() {
  return (
    <>
      <Header />

        {/* NEWSLETTER */}
        <NewsletterSignup />

      <Footer />
    </>
  );
}
