"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import HomeComponentStyle from "./HomeSection.module.css";
import NavBar from "@/components/NavBar/NavBar";
import AboutSection from "@/components/sections/AboutSection/AboutSection";

export default function HomeSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pikachuRef = useRef<HTMLImageElement>(null);
  const frontBar = useRef<HTMLSpanElement>(null);
  const frontText = useRef<HTMLHeadingElement>(null);
  const frontEnd = useRef<HTMLHeadingElement>(null);
  const prevRef = useRef(0);
  const developerRef = useRef<HTMLHeadingElement>(null);
  const text = "DEVELOPER";

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const totalScroll = rect.height - window.innerHeight;

      let progress = -rect.top / totalScroll;

      progress = Math.max(0, Math.min(1, progress));

      const height = window.innerHeight;
      const width = window.innerWidth;

      const x = progress * width;
      const y = progress * height;

      let percent = (((y / height) + (x / width)) / 2) * 100;
      const front = (y / height) * 100;

      if (y !== 0) percent += 5;

      const current = 5 + (x / width) * 83;

      if (containerRef.current) {
        containerRef.current.style.setProperty("--value", `${percent}%`);
        containerRef.current.style.setProperty("--pika", `${current}%`);
      }

      if (pikachuRef.current) {
        pikachuRef.current.style.transform = current < prevRef.current ? "scaleX(-1)" : "scaleX(1)";
      }
      prevRef.current = current;

      if (frontBar.current) {
        if (front < 2) {
          frontBar.current.style.width = `${front + 1000}px`;
        } else {
          frontBar.current.style.width = `${front * 100}px`;
        }
      }

      if (developerRef.current) {
        const chars = developerRef.current.querySelectorAll<HTMLElement>(`.${HomeComponentStyle.char}`);
        chars.forEach((char, i) => {
          let angle = i % 2 === 0 ? -percent / 10 : percent / 10;
          const scale = 1 + (percent / 1000);
          if (percent == 0) angle = 0;
          char.style.transform = `rotate(${angle}deg) scale(${scale})`;
        });
      }

      if (frontText.current) {
        frontText.current.style.transform = `scale(1,${1 + (percent / 500)})`;
        frontText.current.style.letterSpacing = `-${percent / 2}px`;
      }

      if (frontEnd.current) {
        frontEnd.current.style.letterSpacing = `-${percent / 2}px`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className={HomeComponentStyle.Home}>
      <NavBar />
      <div ref={containerRef} className={HomeComponentStyle.HomeContainer}>
        <div className={HomeComponentStyle.HeroContainer}>
          <div className={HomeComponentStyle.FrontEndContainer}>
            <div className={HomeComponentStyle.frontContainer}>
              <h1 className={HomeComponentStyle.frontText} ref={frontText}>FRoNT</h1>
              <span className={HomeComponentStyle.frontBar} ref={frontBar}></span>
              <h1 className={HomeComponentStyle.frontTextEnd} ref={frontEnd}>End</h1>
            </div>
            <h1 className={HomeComponentStyle.devText} ref={developerRef}>
              {text.split("").map((c, i) => (
                <span key={i} className={HomeComponentStyle.char}>{c}</span>
              ))}
            </h1>
            <div className={HomeComponentStyle.devContainer}>
              <p className={HomeComponentStyle.devTextEnd}>
                coMpuTer sciEnce & enGineeRing stuDent buiLdinG faSt, scaLabLe, inTeracTive web exPerienCes—reAct, next.js, spriNg boOt & meRn—foCused on perFormanCe, cLean archiTecTure & soLvinG comPlex proBlems.
              </p>
            </div>
          </div>
          <div className={HomeComponentStyle.HomeFooterContainer}>
            <Image
              src="/images/pika.gif"
              alt="PiKaCHu"
              width={705}
              height={368}
              unoptimized
              ref={pikachuRef}
              className={HomeComponentStyle.PiKaCHu}
            />
            <div className={HomeComponentStyle.InfiniteScrollConainer}>
              <div className={HomeComponentStyle.InfiniteScrollAnime}>
                <ul className={HomeComponentStyle.InfiniteScrollContent}>
                  <li>Html</li>
                  <li>Css</li>
                  <li>MERN</li>
                  <li>Next</li>
                  <li>Angular</li>
                  <li>Nest</li>
                  <li>SpringBoot</li>
                  <li>Vue</li>
                </ul>
                <ul className={HomeComponentStyle.InfiniteScrollContent} aria-hidden>
                  <li>Html</li>
                  <li>Css</li>
                  <li>MERN</li>
                  <li>Next</li>
                  <li>Angular</li>
                  <li>Nest</li>
                  <li>SpringBoot</li>
                  <li>Vue</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <AboutSection />
    </div>
  );
}
