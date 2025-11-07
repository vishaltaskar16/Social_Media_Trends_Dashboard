import React from 'react'
import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <div className="min-vh-100" style={{ 
      background: 'linear-gradient(135deg, #4361ee 0%, #3a0ca3 100%)' 
    }}>
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container">
          <span className="navbar-brand fw-bold">
            <i className="fas fa-chart-line me-2"></i>
            TrendPulse Pro
          </span>
          <div className="navbar-nav ms-auto">
            <Link to="/login" className="btn btn-light btn-sm">
              Admin Login
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container py-5">
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-6 text-white">
            <h1 className="display-4 fw-bold mb-4">
              Real-time Social Media Trend Analytics
            </h1>
            <p className="lead mb-4">
              Monitor trends across all major platforms with AI-powered insights. 
              Track performance, analyze engagement, and stay ahead of the curve.
            </p>
            <div className="d-flex gap-3">
              <Link to="/login" className="btn btn-light btn-lg px-4">
                Get Started
              </Link>
              <button className="btn btn-outline-light btn-lg px-4">
                Learn More
              </button>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="card shadow-lg border-0">
              <div className="card-body p-4">
                <div className="row text-center">
                  <div className="col-md-4 mb-3">
                    <div className="stats-card" style={{ background: 'linear-gradient(135deg, var(--instagram), #C13584)' }}>
                      <i className="fab fa-instagram"></i>
                      <h3>245K</h3>
                      <p>Engagements</p>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div className="stats-card" style={{ background: 'linear-gradient(135deg, var(--twitter), #1A91DA)' }}>
                      <i className="fab fa-twitter"></i>
                      <h3>189K</h3>
                      <p>Mentions</p>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div className="stats-card" style={{ background: 'linear-gradient(135deg, var(--youtube), #CC0000)' }}>
                      <i className="fab fa-youtube"></i>
                      <h3>3.2M</h3>
                      <p>Views</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-5">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="fw-bold mb-3">Powerful Features</h2>
              <p className="text-muted">Everything you need to track social media trends</p>
            </div>
          </div>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <i className="fas fa-robot fa-3x text-primary mb-3"></i>
                  <h5>AI-Powered Insights</h5>
                  <p className="text-muted">
                    Get intelligent trend predictions and analysis powered by advanced AI algorithms.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <i className="fas fa-chart-line fa-3x text-success mb-3"></i>
                  <h5>Real-time Analytics</h5>
                  <p className="text-muted">
                    Monitor trends as they happen with live data from all major social platforms.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <i className="fas fa-bell fa-3x text-warning mb-3"></i>
                  <h5>Smart Alerts</h5>
                  <p className="text-muted">
                    Get notified about trending topics and sudden changes in engagement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-light py-4">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h5>TrendPulse Pro</h5>
              <p>Real-time social media trend monitoring dashboard</p>
              <p>All rights reserved © 2025</p>
            </div>
            <div className="col-md-6 text-md-end">
              <p className="mb-0">Data updated: Just now</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage