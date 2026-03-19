"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [uptime, setUptime] = useState(0);
  const [active, setActive] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [count, setCount] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDecoding, setIsDecoding] = useState(false);
  const [isDecoded, setIsDecoded] = useState(false);
  const [isTransmitting, setIsTransmitting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setUptime(prev => prev + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      document.documentElement.style.setProperty('--scroll-rot', `${15 + scrolled * 0.04}deg`);
      document.documentElement.style.setProperty('--scroll-z', `${scrolled * 0.02}deg`);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let timer: any;
    if (isHovered) {
      let start = 0;
      timer = setInterval(() => {
        start += 2;
        if (start > 50) { setCount(50); clearInterval(timer); } 
        else { setCount(start); }
      }, 30);
    } else { setCount(0); }
    return () => clearInterval(timer);
  }, [isHovered]);

  const handleDecode = () => {
    if (isDecoded) { setIsDecoded(false); return; }
    setIsDecoding(true);
    document.documentElement.style.setProperty('--scroll-rot', `45deg`);
    setTimeout(() => {
      setIsDecoding(false);
      setIsDecoded(true);
      const scrolled = window.scrollY;
      document.documentElement.style.setProperty('--scroll-rot', `${15 + scrolled * 0.04}deg`);
    }, 1200);
  };

  return (
    <div className="dashboard-wrapper">
      <div className={`bg-grid-layer ${isDecoding ? 'alert-mode' : ''}`}></div>

      <div style={{ position: 'fixed', top: '20px', right: '40px', textAlign: 'right', zIndex: 100 }}>
        <p style={{ fontSize: '10px', color: '#3b82f6', fontWeight: '900', letterSpacing: '2px' }}>Uptime_Log</p>
        <p style={{ fontSize: '18px', fontWeight: '900' }}>{uptime}s</p>
      </div>

      <div className="bento-grid">
        <div className="card profile-span floating" onMouseMove={(e) => { const rect = e.currentTarget.getBoundingClientRect(); setCursor({ x: e.clientX - rect.left, y: e.clientY - rect.top }); }} onMouseEnter={() => setActive(true)} onMouseLeave={() => setActive(false)} style={{ flexDirection: 'column', justifyContent: 'flex-end', transform: active ? 'translateY(-25px) translateZ(50px) rotateX(10deg) rotateY(-5deg)' : 'translateZ(0px)', boxShadow: active ? '0 50px 100px rgba(0, 0, 0, 0.9), 0 0 50px rgba(59, 130, 246, 0.25)' : 'none', zIndex: active ? 100 : 1 }}>
          <div style={{ position: 'absolute', inset: 0, opacity: active ? 1 : 0, transition: 'opacity 0.6s', background: `radial-gradient(600px circle at ${cursor.x}px ${cursor.y}px, rgba(59, 130, 246, 0.2), transparent 75%)` }} />
          <div style={{ position: 'relative', zIndex: 10, transform: active ? 'translateZ(60px)' : 'none', transition: 'transform 0.5s' }}>
            <h1 style={{ fontSize: '90px', fontWeight: '900', letterSpacing: '-6px', lineHeight: '0.8' }}>Saketh<span style={{ color: '#3b82f6' }}>.</span></h1>
            <p style={{ color: '#444', fontSize: '18px', fontWeight: 'bold', marginTop: '20px' }}>DATA SCIENCE ENGINEER // BIHER</p>
          </div>
        </div>

        <div className="card academic-span floating" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
            <div className="gauge-container">
              <svg width="80" height="80" style={{transform:'rotate(-90deg)'}}><circle cx="40" cy="40" r="35" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" /><circle cx="40" cy="40" r="35" className="gauge-fill" style={{ strokeDashoffset: 283 - (283 * count) / 100, transition: 'stroke-dashoffset 0.5s ease-out' }} /></svg>
              <span style={{ position: 'absolute', fontSize: '18px', fontWeight: '900' }}>{count}%</span>
            </div>
            <div><p style={{ fontSize: '8px', color: '#3b82f6', fontWeight: '900', letterSpacing: '2px' }}>// SYSTEM_LOAD</p><h2 style={{ fontSize: '20px', fontWeight: '900' }}>B.TECH DATA SCI.</h2></div>
          </div>
        </div>

        <Link href="/projects" className="card projects-span floating" style={{ textDecoration: 'none', color: 'white', justifyContent: 'center', alignItems: 'center' }}>
           <div className="core-ring"><span style={{ fontSize: '35px' }}>📂</span></div>
           <p style={{ position: 'absolute', bottom: '25px', fontSize: '9px', color: '#555', fontWeight: '900', letterSpacing: '2px' }}>SYSTEM_VAULT_ACCESS</p>
        </Link>

        <div className="card chennai-span floating" onClick={handleDecode}>
          <div style={{ textAlign: 'left' }}>
            <p style={{ fontSize: '9px', color: '#3b82f6', fontWeight: '900', letterSpacing: '3px' }}>LOCATION_NODE</p>
            {isDecoded ? <div style={{fontFamily:'monospace', fontSize:'10px', color:'#3b82f6'}}>BIHER_CAMPUS<br/>173, AGARAM RD.<br/>SELAIYUR, CH-73</div> : <h3 style={{ fontSize: '22px', fontWeight: '900' }}>CHENNAI</h3>}
          </div>
          <div style={{position:'relative', width:'60px', height:'60px', display:'flex', justifyContent:'center', alignItems:'center'}}><div className="radar-pulse" /><span style={{ fontSize: '10px', color: '#3b82f6', fontWeight: '900' }}>{isDecoded ? "LOK" : "GPS"}</span></div>
        </div>

        <div className="card socials-span floating">
          <a href="https://github.com/White-Death09" target="_blank" rel="noopener noreferrer" className="social-node"><span style={{ fontSize: '10px', fontWeight: '900' }}>GITHUB</span><span style={{ fontSize: '8px', color: '#3b82f6' }}>[ACTIVE]</span></a>
          <a href="https://www.instagram.com/sakethreddy_2006/" target="_blank" rel="noopener noreferrer" className="social-node"><span style={{ fontSize: '10px', fontWeight: '900' }}>INSTAGRAM</span><span style={{ fontSize: '8px', color: '#3b82f6' }}>[LINKED]</span></a>
          <a href="https://www.linkedin.com/in/saketh-reddy-93117133a/" target="_blank" rel="noopener noreferrer" className="social-node"><span style={{ fontSize: '10px', fontWeight: '900' }}>LINKEDIN</span><span style={{ fontSize: '8px', color: '#3b82f6' }}>[SECURE]</span></a>
        </div>

        <div className="card connect-span">
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div className="waveform">{[...Array(5)].map((_, i) => (<div key={i} className="wave-bar" style={{ animationDelay: `${i * 0.15}s` }}></div>))}</div>
            <div>
              <p style={{ fontSize: '10px', fontWeight: '900', letterSpacing: '4px', color: '#3b82f6' }}>UPLINK: ACTIVE</p>
              <p style={{ fontSize: '8px', color: '#555', fontWeight: 'bold' }}>SAKETH9REDDY@GMAIL.COM</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=saketh9reddy@gmail.com&su=PORTFOLIO_INQUIRY" target="_blank" rel="noopener noreferrer" className="transmit-btn" onMouseEnter={() => setIsTransmitting(true)} onMouseLeave={() => setIsTransmitting(false)}>SEND_TRANSMISSION</a>
            <a href="/resume.pdf" download className={`transmit-btn ${isTransmitting ? 'dossier-standby' : ''}`}>PULL_DOSSIER</a>
          </div>
        </div>
      </div>
    </div>
  );
}
