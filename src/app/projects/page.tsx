"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import './projects.css';

export default function ProjectsPage() {
  const [mounted, setMounted] = useState(false);
  const [isDecrypting, setIsDecrypting] = useState(true);

  useEffect(() => {
    setMounted(true);
    // Simulate system decryption sequence
    const timer = setTimeout(() => {
      setIsDecrypting(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const projectData = [
    { 
      id: "LOG_001", 
      title: "VIRTUAL_TRY_ON_SYSTEM", 
      desc: "An advanced integration for WooCommerce that allows users to simulate clothing fits in real-time.", 
      tags: ["TYPESCRIPT", "WOOCOMMERCE", "OPENCV"], 
      progress: 85 
    },
    { 
      id: "LOG_002", 
      title: "NEURAL_NET_PREDICTOR", 
      desc: "Data Science research project focused on building predictive models for classification datasets.", 
      tags: ["PYTHON", "TENSORFLOW", "SQL"], 
      progress: 60 
    }
  ];

  return (
    <div className="vault-container">
      {/* DECRYPTION OVERLAY */}
      {isDecrypting && (
        <div className="decrypt-screen">
          <div className="scan-line"></div>
          <p className="decrypt-text">INITIALIZING_SECURE_UPLINK...</p>
          <p className="decrypt-subtext">DECRYPTING_PROJECT_LOGS_0.8.2</p>
        </div>
      )}

      <Link href="/" className="hub-return">
        [←_RETURN_TO_HUB]
      </Link>
      
      <div className="vault-header">
        <p className="sector-label">DATABASE_SECTOR_02</p>
        <h1 className="vault-title">ARCHIVE_VAULT</h1>
      </div>

      <div className="nodes-wrapper">
        {projectData.map((project, index) => (
          <div key={project.id} className="project-node" style={{ animationDelay: `${index * 0.2}s` }}>
            <div className="node-id">{project.id} // SYSTEM_LOG</div>
            <h2 className="node-title">{project.title}</h2>
            <p className="node-desc">{project.desc}</p>
            <div className="tags-container">
              {project.tags.map(tag => <span key={tag} className="tech-tag">{tag}</span>)}
            </div>
            <div className="integrity-track">
              <div className="integrity-bar" style={{ width: mounted && !isDecrypting ? `${project.progress}%` : '0%' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}