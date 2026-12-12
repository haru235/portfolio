"use client";
import React, { useTransition, useState } from "react";
import Image from "next/image";
import TabButton from "./TabButton";

const TAB_DATA = [
  {
    title: "Skills",
    id: "skills",
    content: (
      <ul className="list-disc pl-2">
        <li>Programming Languages: C#, TypeScript, JavaScript, SQL, Python, Dart, C++, Java, HTML, CSS/SCSS</li>
        <li>Backend: .NET, ASP.NET Core (MVC, Razor, Web API), Entity Framework Core, SQL Server, Firebase</li>
        <li>Frontend: Web Components, Bootstrap, React, Next.js, Flutter, Webpack</li>
        <li>Cloud &amp; DevOps: Azure (Functions, Application Insights), Azure DevOps, Vercel</li>
        <li>Testing: NUnit, Karma, Selenium, SpecFlow</li>
        <li>Tools: Visual Studio, ReSharper, Git/GitHub, Xcode, OpenAI</li>
        <li>Languages: Japanese (native), English (fluent)</li>
      </ul>
    ),
  },
  {
    title: "Education",
    id: "education",
    content: (
      <div className="pl-2">
        <p>University of Texas at Tyler | Fall 2023</p>
        <ul className="list-disc pl-6">
          <li>
            B.S. in Computer Science, minor in Mathematics
          </li>
          <li>GPA: 4.0 (Summa Cum Laude)</li>
          <li>Presidents Honor Roll (7 of 7 semesters)</li>
          <li>Treasurer of Asian Student Association</li>
          <li>Member of Association for Computing Machinery</li>
        </ul>
        <p>Winona High School | Spring 2020</p>
        <ul className="list-disc pl-6">
          <li>
            Valedictorian
          </li>
        </ul>
      </div>
    ),
  },
  {
    title: "Experiences",
    id: "experiences",
    content: (
      <div className="pl-2">
        <p>Full Stack .NET Developer | September 2024 - Present</p>
        <ul className="list-disc pl-6">
          <li>
            The Genesis Group, Tyler, TX
          </li>
          <li>Develop eBONDS, a secure, paperless platform that connects jails
            and bail bond agents, from bond application to inmate release
          </li>
          <li>Build features end to end with C#, ASP.NET Core (MVC, Razor,
            Web API), Entity Framework Core, SQL Server and TypeScript
          </li>
          <li>Deploy to Azure and write automated tests with NUnit, Karma
            and Selenium, using Azure DevOps for source control and pipelines
          </li>
        </ul>
        <p>Mobile App Dev | June 2022 - August 2023</p>
        <ul className="list-disc pl-6">
          <li>
            University of Texas at Tyler
          </li>
          <li>Developed a cross-platform application for smartphone fluency
            assessment in senior citizens, collaborating with the UT Tyler
            Memory Assessment and Research Center</li>
          <li>Utilized Flutter and Firebase for robust, multi-device compatible
            development
          </li>
          <li>Implemented secure data collection methods for psychology team
            analysis
          </li>
        </ul>
        <p>AVID Tutor | August 2020 - May 2021</p>
        <ul className="list-disc pl-6">
          <li>
            Winona High School
          </li>
          <li>
            Conducted group tutoring sessions for 5-20 students, adapting
            teaching methods to individual learning style
          </li>
          <li>
            Identified and implemented effective educational resources to
            support student learning
          </li>
          <li>
            Maintained regular communication with students and teachers to
            track progress and adjust strategies
          </li>
        </ul>
      </div>
    ),
  },
  {
    title: "Certifications",
    id: "certifications",
    content: (
      <ul className="list-disc pl-2">
        <li>
          IBM Full Stack Software Developer (7 of 14 courses)</li>
        <li>
          IBM Full Stack Software Developer (6 of 12 courses)</li>
      </ul>
    ),
  },
];

const AboutSection = () => {
  const [tab, setTab] = useState("skills");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };

  return (
    <section className="text-white" id="about">
      <div className="md:grid md:grid-cols-2 gap-8 items-center py-8 px-4 xl:gap-16 sm:py-16 xl:px-16">
        <Image src="/images/profile-pic.png" width={500} height={500} alt="haru sakai profile" />
        <div className="mt-4 md:mt-0 text-left flex flex-col h-full">
          <h2 className="text-4xl font-bold text-white mb-4">About Me</h2>
          <p className="text-base lg:text-lg">
            I am a full stack .NET developer at The Genesis Group, working on eBONDS, a paperless bail bond platform for jails and bond agents, with C#, ASP.NET Core and TypeScript. Before that, I built mobile apps with Flutter and Firebase, including an app for a UT Tyler research study, and web apps with React, Next.js and AI features. I love learning and collaborating to build reliable, user-friendly software.
          </p>
          <div className="flex flex-row justify-start mt-8">
            <TabButton
              selectTab={() => handleTabChange("skills")}
              active={tab === "skills"}
            >
              {" "}
              Skills{" "}
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("education")}
              active={tab === "education"}
            >
              {" "}
              Education{" "}
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("experiences")}
              active={tab === "experiences"}
            >
              {" "}
              Experiences{" "}
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("certifications")}
              active={tab === "certifications"}
            >
              {" "}
              Certs.{" "}
            </TabButton>
          </div>
          <div className="mt-8">
            {TAB_DATA.find((t) => t.id === tab).content}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
