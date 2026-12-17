import Image from "next/image"; 
import Link from "next/link";
import styles from "./LeadStory.module.css";
import { leadStory } from "@/data/leadstory";


export default function LeadStory() {
  return (
    <section
      className={styles.hero}
      aria-labelledby="lead-story-title"
    >
      {/* Background photograph */}
      <Image
        src={leadStory.image}
        alt={leadStory.imageAlt}
        fill
        priority
        sizes="100vw"
        className={styles.backgroundImage}
      />

      {/* Contrast overlay */}
      <div
        className={styles.overlay}
        aria-hidden="true"
      />

      {/* Independently rendered news content */}
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.category}>
            <span className={styles.categoryLine} />
            {leadStory.category}
          </span>

          <h1
            id="lead-story-title"
            className={styles.headline}
          >
            {leadStory.headline}
          </h1>

          <p className={styles.summary}>
            {leadStory.summary}
          </p>

          <div className={styles.meta}>
            <Link
              href={leadStory.href}
              className={styles.readButton}
            >
              Read Full Report
              <span aria-hidden="true">→</span>
            </Link>

            <div className={styles.byline}>
              <span>By {leadStory.author}</span>
              <span className={styles.separator}>·</span>
              <span>{leadStory.readingTime}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
