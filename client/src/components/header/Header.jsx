import React from 'react'
import './Header.css'

import header_img from '../../assets/header_img.png'
import header_img2 from '../../assets/header_img2.png'
import header_img3 from '../../assets/header_img3.png'


const backgrounds = [header_img, header_img2, header_img3]
const SLIDE_DURATION = 24 

const Header = () => {
  return (
    <div className="header">

    <div className="header-bg" aria-hidden="true">
        {backgrounds.map((src, i) => (
          <div
            key={i}
            className="bg-slide"
            style={{
              backgroundImage: `url(${src})`,
              animationDuration: `${SLIDE_DURATION}s`,
              animationDelay: `${(i * SLIDE_DURATION) / backgrounds.length}s`,
            }}
          />
        ))}
      </div>

      <div className="header-contents">
        <h2>好きな料理を、今すぐお届け。</h2>
        <p>料理の手間を省き、外に出ずに、お気に入りの食事をお楽しみください。私たちは、単に料理をお届けするだけでなく、毎回素晴らしい食事体験をご提供することに専念しています。</p>
        <button className="order-now-button">今すぐ注文</button>
      </div>
    </div>
  )
}

export default Header
