import React, { useEffect, useState, useRef } from "react";
import "./InfiniteSLider.scss";
export default function InfiniteSlider({ imgs }) {
  const total = imgs.length;
  const newArr = [...imgs, ...imgs];
  const [index, setIndex] = useState(0);
  const sliderRef = useRef(null);
  const shouldResetRef = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    function handleVisibilityChange() {
      if (document.hidden) {
        setPaused(true);
      } else {
        setPaused(false);
      }
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 2000);
    return () => clearInterval(id);
  }, [paused]);

  useEffect(() => {
    const slider = sliderRef.current;
    const slideWidth = sliderRef.current
      ? sliderRef.current.offsetWidth / 4 + 10 // 每张图片宽度 + 10px gap
      : 0;

    if (!slider) return;
    slider.style.transition = "transform 0.6s ease";
    slider.style.transform = `translate3d(-${index * slideWidth}px, 0, 0)`;
    if (index === total) {
      shouldResetRef.current = true;
    }
  }, [index, total]);
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    function handleTransitionEnd() {
      if (shouldResetRef.current) {
        slider.style.transition = "none";
        slider.style.transform = "translate3d(0, 0, 0)";
        shouldResetRef.current = false;
        setIndex(0);
      }
    }

    slider.addEventListener("transitionend", handleTransitionEnd);
    return () =>
      slider.removeEventListener("transitionend", handleTransitionEnd);
  }, []);

  return (
    <div
      className="home-page__infinite-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="home-page__infinite-slider__container" ref={sliderRef}>
        {newArr.map((src, i) => (
          <div className="home-page__infinite-slider__container-img" key={i}>
            <img src={src} alt="" />
          </div>
        ))}
      </div>
    </div>
  );
}
