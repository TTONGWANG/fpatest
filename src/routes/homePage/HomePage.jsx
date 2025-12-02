import React, { useEffect, useState, useRef } from "react";
import "./homepage.scss";
import RevealOnScroll from "../../components/IntersectionObserver/IntersectionObserver";
import InfiniteSlider from "../../components/infiniteSlider/InfiniteSlider";

function HomePage() {
  const [imageIndex, setImageIndex] = useState(0);
  const images = [
    "/src/assets/img/s1.jpg",
    "/src/assets/img/s2.jpg",
    "/src/assets/img/s3.jpg",
    "/src/assets/img/s4.jpg",
    "/src/assets/img/s5.jpg",
  ];
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const timerRef = useRef(null);
  const arr = [
    "/src/assets/img/1.jpg",
    "/src/assets/img/2.jpg",
    "/src/assets/img/3.jpg",
    "/src/assets/img/4.jpg",
    "/src/assets/img/5.jpg",
    "/src/assets/img/6.jpg",
    "/src/assets/img/7.jpg",
    "/src/assets/img/8.jpg",
  ];
  useEffect(() => {
    if (!isAutoPlay) return;
    timerRef.current = setInterval(() => {
      setImageIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => {
      clearInterval(timerRef.current);
    };
  }, [isAutoPlay, images.length]);

  const changeSlide = (direction) => {
    clearInterval(timerRef.current);
    setIsAutoPlay(false);
    if (direction === "left") {
      if (imageIndex === 0) {
        setImageIndex(images.length - 1);
      } else {
        setImageIndex(imageIndex - 1);
      }
    } else {
      if (imageIndex === images.length - 1) {
        setImageIndex(0);
      } else {
        setImageIndex(imageIndex + 1);
      }
    }
    setTimeout(() => setIsAutoPlay(true), 5000);
  };
  const bottomLine = (index) => {
    clearInterval(timerRef.current);
    setIsAutoPlay(false);
    setImageIndex(index);
    setTimeout(() => setIsAutoPlay(true), 5000);
  };
  // const [timeLeft, setTimeLeft] = useState(60);

  // useEffect(() => {
  //   const endTime = Date.now() + 60 * 1000;
  //   const timer = setInterval(() => {
  //     const remaining = Math.max(0, endTime - Date.now());
  //     setTimeLeft(Math.floor(remaining / 1000));
  //     if (remaining <= 0) clearInterval(timer);
  //   }, 100);

  //   return () => clearInterval(timer);
  // }, []);
  return (
    <div className="home-page">
      {/* <div>{timeLeft}</div> */}
      <div className="home-page__slide">
        <div className="arrow-left" onClick={() => changeSlide("left")}>
          <img src="/src/assets/img/arrow.png" alt="" />
        </div>
        <div className="imgContainer">
          <img src={images[imageIndex]} alt="" />
        </div>
        <div className="arrow-right" onClick={() => changeSlide("right")}>
          <img src="/src/assets/img/arrow.png" className="right" alt="" />
        </div>
        <div className="bottom-line">
          <ul>
            {images.map((item, index) => (
              <li
                key={index}
                className={` ${index === imageIndex ? "active" : ""}`}
                onClick={() => {
                  bottomLine(index);
                }}
              ></li>
            ))}
          </ul>
        </div>
      </div>
      <RevealOnScroll direction="up">
        <div className="home-page__describe">
          <h1 className="home-page__describe--header">WHAT WE ARE</h1>
          <p>
            Proudly Australian and operating since 2008 at site of Chester Hill
            NSW in Sydney, FPA was established 1996 to supply high-quality
            Australian made complementary medicines and health food products to
            local and international markets. All manufacturing takes place
            according to the strict rules of the Australian Government’s "Good
            Manufacturing Practice" (GMP) standards.
          </p>
        </div>
      </RevealOnScroll>
      <div className="home-page__number">
        <div className="home-page__number--item">
          <p>1996</p>
          <p>Year Established</p>
        </div>
        <div className="home-page__number--item">
          <p>5000</p>
          <p>Formulations</p>
        </div>
        <div className="home-page__number--item">
          <p>260+</p>
          <p>Clients</p>
        </div>
        <div className="home-page__number--item">
          <p>280</p>
          <p>Employees</p>
        </div>
      </div>
      <InfiniteSlider imgs={arr}/>
      <div className="home-page__quality">
        <RevealOnScroll direction="left">
          <div className="home-page__quality--item">
            <div className="home-page__quality--item-img"></div>
            <div>
              <h1>quality management</h1>
              <p>
                Our quality program begins with a comprehensive quality system
                that covers all aspects of everything we do – from sourcing and
                testing of raw materials, through all stages of manufacturing,
                analysis of manufactured products, "Release for Sale" (by the
                TGA Authorized Person), warehousing and storage and all
                associated systems and process.
              </p>
            </div>
          </div>
        </RevealOnScroll>
        <RevealOnScroll direction="right">
          <div className="home-page__quality--item">
            <div className="home-page__quality--item-img"></div>
            <div>
              <h1>service & production</h1>
              <p>
                We offer our clients a world class manufacturing facility with a
                huge range of the latest pharmaceutical manufacturing equipment.
                We pride ourselves on always having the best & latest equipment
                available – all fully tested and validated.
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}

export default HomePage;
