import React from "react";
import type { JSX } from "react";
import SlowRow from "../SlowRow";
import styles from "./styles.module.css";

const testimonials = [
  {
    message:
      "With ReductStore's approach to data retention, we have forgotten about the disk overrun problems on our edge devices.",
    author: "Ingo Kaiser",
    position: "CEO and Co-founder",
    company: "PANDA GmbH",
  },
  {
    message:
      "The main reason for choosing ReductStore was that it was quick and easy to deploy, use and integrate. This allowed us to have a working system up and running and ingesting data within a day.",
    author: "Daniel Wedlund",
    position: "Founder",
    company: "Mounte AB",
  },
  {
    message:
      "Finding a storage solution that actually works well on resource-constrained edge devices is harder than it sounds. ReductStore fits perfectly due to the ease of deployment, multi-language SDK and low footprint.",
    author: "Hashem Hashem",
    position: "COO, Head of Engineering",
    company: "CanEduDev",
  },
  {
    message:
      "In the rare case of issues or for feature requests, quick support is vital. ReductStore delivers exceptional response times to any issues coming up, allowing for rapid development.",
    author: "Phil Malessa",
    position: "Hardware Engineer",
    company: "ROTEC GmbH",
  },
  {
    message:
      "ReductStore is a vital part of our infrastructure. It handles terabytes of unstructured data in a production environment.",
    author: "Michael Welsch",
    position: "Founder",
    company: "Metric Space UG",
  },
  {
    // One sentence of a longer quote.
    message:
      "Managing high-frequency, unstructured sensor data is one of the most significant hurdles in robotics, and ReductStore solves it with a tool that is remarkably performant and built for real-world hardware constraints.",
    author: "Victor Massagué Respall",
    position: "Co-founder & CTO",
    company: "INSAION",
  },
];

/** All quotes in one slow row. */
export default function HomepageTestimonials(): JSX.Element {
  return (
    <SlowRow seconds={90}>
      {testimonials.map(({ message, author, position, company }) => (
        <figure key={author} className={styles.quote}>
          <blockquote>“{message}”</blockquote>
          <figcaption>
            <b>{author}</b>
            <span>
              {position}, {company}
            </span>
          </figcaption>
        </figure>
      ))}
    </SlowRow>
  );
}
