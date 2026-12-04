
import { useState } from 'react'

export default function About() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const totalSlides = 3

  function changeSlide(direction: number) {
    setCurrentSlide(previous =>
      (previous + direction + totalSlides) % totalSlides
    )
  }

  return (
    <div className="slideshow-container">

      {/* Slide 1 */}
      <div className={`slide ${currentSlide === 0 ? 'active' : ''}`}>
        <img src="/assets/plane1.png" alt="Plane illustration" />

        <div className="slide-text1">
          <p>Hey, I'm Wendy!</p>

          <p>
            I used to study finance/accounting at USYD before
            changing to finance/compsci at UNSW. I'm 2nd yr
            compsci and 4th yr overall
          </p>
        </div>
      </div>

      {/* Slide 2 */}
      <div className={`slide ${currentSlide === 1 ? 'active' : ''}`}>
        <img src="/assets/plane2.png" alt="Plane illustration" />

        <div className="slide-text2">
          <p>
            I'm speed running my compsci course since I picked
            up the compsci degree in my third year.
            So far, I've done:
          </p>

          <ul className="classList">
            <li>Comp1511 - intro</li>
            <li>Comp1521 - computer systems</li>
            <li>Comp1531 - seng project</li>
            <li>
              Comp2521 (did it over the summer it was brutal)
            </li>
          </ul>

          <p>This sem, I'll be completing:</p>

          <ul className="classList">
            <li>Comp6080 - frontend</li>
            <li>Comp3311 - databases</li>
          </ul>
        </div>
      </div>

      {/* Slide 3 */}
      <div className={`slide ${currentSlide === 2 ? 'active' : ''}`}>
        <img src="/assets/plane3.png" alt="Plane illustration" />

        <div className="slide-text3">
          <p>
            On top of learning new things and building cool
            stuff, I hope to meet like-minded people and
            make lasting friendships
          </p>

          <div className="smileyFace">
            <img src="/assets/happy.png" alt="Happy face" />
          </div>
        </div>
      </div>

      {/* Navigation buttons */}
      <button
        className="prev"
        aria-label="Previous slide"
        onClick={() => changeSlide(-1)}
      >
        &#10094;
      </button>

      <button
        className="next"
        aria-label="Next slide"
        onClick={() => changeSlide(1)}
      >
        &#10095;
      </button>

    </div>
  )
}
