import React from "react";
import "./team.css";

const people = [
  {
    "name": "Marvin Wijnhard",
    "role": "Trial Operations Research",
    "bio": "Marvin studies how coordinators track protocol versions, unclear criteria and questions for the next reviewer.",
    "image": "/team-portraits/marvin-wijnhard.jpg"
  },
  {
    "name": "Fenna Kooistra",
    "role": "Product Design",
    "bio": "Fenna designs the queue view that connects each criterion to the approved protocol and its source notes.",
    "image": "/team-portraits/fenna-kooistra.jpg"
  },
  {
    "name": "Nadira Hartono",
    "role": "Evidence Engineering",
    "bio": "Nadira works on the links that help a coordinator trace a cited criterion through a protocol amendment.",
    "image": "/team-portraits/nadira-hartono.jpg"
  }
];

export function Team({ standalone = false, showPageLink = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-trialqueue" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Amsterdam, Netherlands</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the TrialQueue team</Heading>
          <p>We work on the evidence handoff between protocol review and a trial coordinator’s next decision.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {showPageLink && <p className="portfolio-team-page-link"><a href="/team/">View the Team page</a></p>}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
