import React, { useState, useEffect } from 'react'

const BannerCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const banners = [
    {
      image: 'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=1200&h=400&fit=crop&crop=center',
      title: 'Diwali Special Collection',
      subtitle: 'Light up your celebrations'
    },
    {
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=1200&h=400&fit=crop&crop=center',
      title: 'Premium Fireworks',
      subtitle: 'Safe & Spectacular'
    },
    {
      image: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=1200&h=400&fit=crop&crop=center',
      title: 'Festival Offers',
      subtitle: 'Up to 30% Off'
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="banner-container">
      <div className="banner-carousel">
        <div className="carousel-container">
          {banners.map((banner, index) => (
            <div 
              key={index}
              className={`slide ${index === currentSlide ? 'active' : ''}`}
            >
              <img src={banner.image} alt={banner.title} />
              <div className="slide-content">
                <h2>{banner.title}</h2>
                <p>{banner.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="carousel-dots">
          {banners.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default BannerCarousel