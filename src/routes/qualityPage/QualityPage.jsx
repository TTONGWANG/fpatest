import React, { useState, useEffect } from "react";
import "./qualityPage.scss";
export const QualityPage = () => {
  const [brightness, setBrightness] = useState(1);
  const [bar, setBar] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setBar((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return prev;
        }
        return prev + 20;
      });
    }, 1000);
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      const max = 1000;
      const dim = Math.min(max, window.scrollY / max, 1);
      setBrightness(1 - dim);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div className="quality_container">
      <div
        className="quality_container_upImg"
        style={{ filter: `brightness(${brightness})` }}
      ></div>
      <div className="line">
        <div className="line-inter"></div>
      </div>
      <p>
        Proudly Australian and operating since 2008 at site of Chester Hill NSW
        in Sydney, FPA was established 1996 to supply high-quality Australian
        made complementary medicines and health food products to local and
        international markets. All manufacturing takes place according to the
        strict rules of the Australian Government’s "Good Manufacturing
        Practice" (GMP) standards.
      </p>
      <p>
        Proudly Australian and operating since 2008 at site of Chester Hill NSW
        in Sydney, FPA was established 1996 to supply high-quality Australian
        made complementary medicines and health food products to local and
        international markets. All manufacturing takes place according to the
        strict rules of the Australian Government’s "Good Manufacturing
        Practice" (GMP) standards.
      </p>
      <p>
        Proudly Australian and operating since 2008 at site of Chester Hill NSW
        in Sydney, FPA was established 1996 to supply high-quality Australian
        made complementary medicines and health food products to local and
        international markets. All manufacturing takes place according to the
        strict rules of the Australian Government’s "Good Manufacturing
        Practice" (GMP) standards.
      </p>
      <p>
        Proudly Australian and operating since 2008 at site of Chester Hill NSW
        in Sydney, FPA was established 1996 to supply high-quality Australian
        made complementary medicines and health food products to local and
        international markets. All manufacturing takes place according to the
        strict rules of the Australian Government’s "Good Manufacturing
        Practice" (GMP) standards.
      </p>
      <p>
        Proudly Australian and operating since 2008 at site of Chester Hill NSW
        in Sydney, FPA was established 1996 to supply high-quality Australian
        made complementary medicines and health food products to local and
        international markets. All manufacturing takes place according to the
        strict rules of the Australian Government’s "Good Manufacturing
        Practice" (GMP) standards.
      </p>
      <p>
        Proudly Australian and operating since 2008 at site of Chester Hill NSW
        in Sydney, FPA was established 1996 to supply high-quality Australian
        made complementary medicines and health food products to local and
        international markets. All manufacturing takes place according to the
        strict rules of the Australian Government’s "Good Manufacturing
        Practice" (GMP) standards.
      </p>
      <p>
        Proudly Australian and operating since 2008 at site of Chester Hill NSW
        in Sydney, FPA was established 1996 to supply high-quality Australian
        made complementary medicines and health food products to local and
        international markets. All manufacturing takes place according to the
        strict rules of the Australian Government’s "Good Manufacturing
        Practice" (GMP) standards.
      </p>
      <p>
        Proudly Australian and operating since 2008 at site of Chester Hill NSW
        in Sydney, FPA was established 1996 to supply high-quality Australian
        made complementary medicines and health food products to local and
        international markets. All manufacturing takes place according to the
        strict rules of the Australian Government’s "Good Manufacturing
        Practice" (GMP) standards.
      </p>
      <p>
        Proudly Australian and operating since 2008 at site of Chester Hill NSW
        in Sydney, FPA was established 1996 to supply high-quality Australian
        made complementary medicines and health food products to local and
        international markets. All manufacturing takes place according to the
        strict rules of the Australian Government’s "Good Manufacturing
        Practice" (GMP) standards.
      </p>
      <p>
        Proudly Australian and operating since 2008 at site of Chester Hill NSW
        in Sydney, FPA was established 1996 to supply high-quality Australian
        made complementary medicines and health food products to local and
        international markets. All manufacturing takes place according to the
        strict rules of the Australian Government’s "Good Manufacturing
        Practice" (GMP) standards.
      </p>
      <p>
        Proudly Australian and operating since 2008 at site of Chester Hill NSW
        in Sydney, FPA was established 1996 to supply high-quality Australian
        made complementary medicines and health food products to local and
        international markets. All manufacturing takes place according to the
        strict rules of the Australian Government’s "Good Manufacturing
        Practice" (GMP) standards.
      </p>
      <p>
        Proudly Australian and operating since 2008 at site of Chester Hill NSW
        in Sydney, FPA was established 1996 to supply high-quality Australian
        made complementary medicines and health food products to local and
        international markets. All manufacturing takes place according to the
        strict rules of the Australian Government’s "Good Manufacturing
        Practice" (GMP) standards.
      </p>
    </div>
  );
};
