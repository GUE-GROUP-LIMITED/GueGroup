import React from 'react'

const Banner = ({ title, subtitle, image }) => {
  const style = image
    ? { backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : { background: 'linear-gradient(135deg,#0d3d3d 0%,#1a5555 100%)' }

  return (
    <section className="banner-section" style={{ ...style, padding: '48px 20px', color: '#fff' }}>
      <div className="container" style={{ maxWidth: 1200, margin: '0 auto' }}>
        <h1 style={{ margin: 0, fontSize: '2rem', fontWeight: 700 }}>{title}</h1>
        {subtitle && <p style={{ marginTop: 8, opacity: 0.9 }}>{subtitle}</p>}
      </div>
    </section>
  )
}

export default Banner
