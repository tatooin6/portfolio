"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";

import { technologies } from "../components/common/technologies";
import experienceData from "@/app/content/experience.json";
import { calculateProfessionalExperience } from "@/utils/professionalExperience";
import Icon from "../components/common/Icon";
import Badge, { badgeColor } from "../components/common/Badge";

function subscribeToDateChange(refresh: () => void) {
  const timer = window.setInterval(refresh, 86_400_000);
  return () => window.clearInterval(timer);
}

const About = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const experience = useSyncExternalStore(
    subscribeToDateChange,
    () => calculateProfessionalExperience(experienceData),
    () => "5+ years",
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const handleChange = (event: MediaQueryListEvent | MediaQueryList) => {
      setIsExpanded(event.matches);
    };

    handleChange(mediaQuery);
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  return (
    <section className="flex min-h-screen flex-col items-center gap-10 px-4 py-16 text-theme-text">
      <div className="flex w-full max-w-4xl flex-col gap-8">
        <div className="space-y-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-theme-secondary">
            Who am I?
          </p>
          <h2 className="text-4xl font-bold text-theme-primary">
            A curious mind, a builder and a lifelong learner
          </h2>
          <p className="text-lg leading-relaxed text-theme-text">
            With a background in teaching and professional software development,
            I&apos;ve found a way to combine curiosity, creativity, and engineering
            to build meaningful solutions. Whether I&apos;m crafting user interfaces,
            designing backend services, or exploring emerging technologies,{" "}
            <strong className="text-theme-accent">
              I bring heart and logic to the work I do.
            </strong>
          </p>
        </div>

        <div className="flex w-full flex-col gap-10 lg:flex-row">
          <div className="w-full p-2 lg:w-1/2">
            <h1 className="pb-6 pt-8 text-xl text-theme-accent">Get to know me</h1>
            <div
              className={`relative overflow-hidden transition-all duration-300 ${
                isExpanded ? "max-h-full" : "max-h-40"
              }`}
            >
              <p>
                Hi there! My name is Antonio Pantoja, but most people know me as Tato.
                I hold a degree in Computer Science from La Paz, Bolivia, and have{" "}
                <strong>{experience}</strong> of professional{" "}
                <a
                  href="/experience"
                  className="text-theme-primary underline-offset-4 hover:underline"
                >
                  experience in software development.
                </a>{" "}
                Throughout my career, I&apos;ve contributed to projects across
                telecommunications, banking, digital government, geospatial platforms,
                and low-code frameworks, strengthening my frontend and backend skills.
              </p>
              <p className="mt-4">
                I work across the full software development stack, with a strong
                background in React, Next.js, and TypeScript, as well as backend
                development with Node.js, Express, NestJS, and C#/.NET Core.
              </p>
              <p className="mt-4">
                My recent experience includes microservices, REST APIs, enterprise
                integrations, event-driven systems with Kafka, Redis/Valkey caching,
                automated testing, software security, and containerized deployments.
              </p>
              <p className="mt-4">
                I&apos;m also exploring agentic software engineering and AI-assisted
                development workflows, with an emphasis on clear specifications,
                context engineering, code quality, automated testing, and human validation.
              </p>
              <p className="mt-4">
                As an educator and mentor, I enjoy teaching and sharing what I learn
                with the web development community. Visit my{" "}
                <Link
                  href="/blog"
                  className="text-theme-primary underline-offset-4 hover:underline"
                >
                  blog
                </Link>{" "}
                for tips, tutorials, and ideas to explore in your own projects.
              </p>
              <p className="mt-4">
                I&apos;m open to new professional opportunities, particularly remote
                roles and collaborations with international teams, where I can
                contribute my full-stack development experience and continue growing
                as a software engineer. Feel free to get in touch. I&apos;d love to connect!
              </p>
              {!isExpanded && (
                <div className="pointer-events-none absolute bottom-0 left-0 h-16 w-full bg-gradient-to-t from-theme-surface to-transparent"></div>
              )}
            </div>
            <div className="flex flex-row justify-center">
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="mt-4 text-theme-secondary hover:underline focus:outline-none"
              >
                {isExpanded ? "Show less" : "Read more"}
              </button>
            </div>
          </div>
          <div className="w-full p-2 lg:w-1/2">
            <h1 className="pb-6 pt-8 text-xl text-theme-accent">Skills</h1>

            <div>
              <Badge tag="Languages" color={badgeColor.red} />
              <div className="flex flex-wrap gap-2 mt-2">
                <Icon {...technologies.javascript} />
                <Icon {...technologies.typescript} />
                <Icon {...technologies.csharp} />
                <Icon {...technologies.python} />
                <Icon {...technologies.sql} />
                <Icon {...technologies.html5} />
                <Icon {...technologies.css3} />
              </div>
            </div>

            <div className="mt-6">
              <Badge tag="Frameworks & Libraries" color={badgeColor.purple} />
              <div className="flex flex-wrap gap-2 mt-2">
                <Icon {...technologies.react} />
                <Icon {...technologies.nextjs} />
                <Icon {...technologies.angular} />
                <Icon {...technologies.nodejs} />
                <Icon {...technologies.express} />
                <Icon {...technologies.nestjs} />
                <Icon {...technologies.dotnet} />
                <Icon {...technologies.aspnetmvc} />
                <Icon {...technologies.blazor} />
                <Icon {...technologies.mudblazor} />
                <Icon {...technologies.tailwindcss} />
              </div>
            </div>

            <div className="mt-6">
              <Badge tag="Databases & Caching" color={badgeColor.yellow} />
              <div className="flex flex-wrap gap-2 mt-2">
                <Icon {...technologies.postgresql} />
                <Icon {...technologies.mysql} />
                <Icon {...technologies.mongodb} />
                <Icon {...technologies.sqlserver} />
                <Icon {...technologies.redis} />
                <Icon {...technologies.valkey} />
              </div>
            </div>

            <div className="mt-6">
              <Badge tag="Messaging & Integration" color={badgeColor.pink} />
              <div className="flex flex-wrap gap-2 mt-2">
                <Icon {...technologies.kafka} />
                <Icon {...technologies.rest} />
                <Icon {...technologies.socketio} />
              </div>
            </div>

            <div className="mt-6">
              <Badge tag="Cloud & DevOps" color={badgeColor.indigo} />
              <div className="flex flex-wrap gap-2 mt-2">
                <Icon {...technologies.docker} />
                <Icon {...technologies.kubernetes} />
                <Icon {...technologies.linux} />
                <Icon {...technologies.azure} />
                <Icon {...technologies.azuredevops} />
                <Icon {...technologies.gitlab} />
                <Icon {...technologies.github} />
              </div>
            </div>

            <div className="mt-6">
              <Badge tag="Testing & Software Quality" color={badgeColor.gray} />
              <div className="flex flex-wrap gap-2 mt-2">
                <Icon {...technologies.selenium} />
                <Icon {...technologies.k6} />
                <Icon {...technologies.automatedtesting} />
                <Icon {...technologies.tdd} />
                <Icon {...technologies.security} />
                <Icon {...technologies.cleancode} />
              </div>
            </div>

            <div className="mt-6">
              <Badge tag="Design" color={badgeColor.blue} />
              <div className="flex flex-wrap gap-2 mt-2">
                <Icon {...technologies.figma} />
                <Icon {...technologies.atomicdesign} />
                <Icon {...technologies.uiux} />
              </div>
            </div>

            <div className="mt-6">
              <Badge tag="Tools" color={badgeColor.green} />
              <div className="flex flex-wrap gap-2 mt-2">
                <Icon {...technologies.git} />
                <Icon {...technologies.sourcetree} />
                <Icon {...technologies.sap} />
                <Icon {...technologies.bash} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
