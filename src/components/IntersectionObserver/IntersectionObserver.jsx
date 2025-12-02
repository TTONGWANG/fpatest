import React from 'react'
import { useRef, useState, useEffect} from "react"
import './intersectionObserver.scss'
export default function RevealOnScroll ({children, direction = "up"}) {
  const [isVisible, setIsVisible] = useState();
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      {threshold: 0.2}
    )
    if(ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  },[])
  const directionClass = {
    up: "fade-in-up",
    left: "fade-in-left",
    right: "fade-in-right"
  }[direction] || "fade-in-up"
  return (
    <div ref={ref} className={`fade-base ${directionClass} ${isVisible ? "visible":""}`}>{children}</div>
  )
}
