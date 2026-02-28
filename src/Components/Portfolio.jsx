/**
 * Portfolio component
 *
 * Highlights some of  your creations. These can be designs, websites,
 * open source contributions, articles you've written and more.
 *
 * This is a great area for you to to continually add to and refine
 * as you continue to learn and create.
 */

import React from "react";

/**
 * Desk image
 *
 * Below is a sample desk image. Feel free to update this to an image of your choice,
 * updating below imageAltText to string that represents what you see in that image.
 *
 * Need an image? Check out https://unsplash.com to download a photo you
 * freely use on your site.
 */
import image from "../images/image-copy1.png";

const imageAltText = "desktop with white laptop";

/**
 * Project list
 *
 * An array of objects that will be used to display for your project
 * links section. Below is a sample, update to reflect links you'd like to highlight.
 */
const projectList = [
  {
    title: "U-Food App",
    description:
      "Full-stack development and architectural refactoring. Led the system-wide restructuring of user types and backend data integrity, reducing technical debt and improving scalability.",
    url: "https://github.com/BryanGuano02/proyecto-m.a.git",
  },
  {
    title: "Chaucherita (Gestión Financiera) 💰",
    description:
      "Frontend specialist for a financial management app. Transformed complex requirements into functional UX/UI using React/Next.js and provided architectural solutions for backend bottlenecks.",
    url: "https://github.com/BryanGuano02/App_Finanzas.git",
  },
  {
    title: "BI System: Accident Analysis 📊",
    description:
      "End-to-end Data Architecture and ETL. Developed Python scripts for large-scale data normalization and created interactive Power BI dashboards for strategic predictive insights.",
    url: "https://github.com/Brandon-Jaya/Proyecto_BI.git",
  },
];

const Portfolio = () => {
  return (
    <section className="padding" id="portfolio">
      <h2 style={{ textAlign: "center" }}>Portfolio</h2>
      <div style={{ display: "flex", flexDirection: "row", paddingTop: "3rem" }}>
        <div style={{ maxWidth: "40%", alignSelf: "center" }}>
          <img
            src={image}
            style={{ height: "90%", width: "100%", objectFit: "cover" }}
            alt={imageAltText}
          />
        </div>
        <div className="container">
          {projectList.map((project) => (
            <div className="box" key={project.title}>
              <a href={project.url} target="_blank" rel="noopener noreferrer">
                <h3 style={{ flexBasis: "40px" }}>{project.title}</h3>
              </a>
              <p className="small">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
