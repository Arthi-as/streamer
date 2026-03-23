import { useState, useEffect } from 'react'
import './Home.css'

function Home() {
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchTestApi()
  }, [])

  const fetchTestApi = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/test')
      const data = await response.json()
      setMessage(data.message)
    } catch (error) {
      console.error('Error fetching from API:', error)
      setMessage('Error connecting to server')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="home">
      <h1>Welcome to MyTube</h1>
      <p className="subtitle">Your video sharing platform</p>
      
      <div className="test-section">
        <h2>API Connection Test</h2>
        {loading ? (
          <p className="loading">Loading...</p>
        ) : (
          <p className="api-response">{message || 'Click refresh to test API'}</p>
        )}
        <button onClick={fetchTestApi} className="refresh-btn">
          Test API Connection
        </button>
      </div>

      <div className="videos-grid">
        <h2>Videos</h2>
        <div className="grid">
          <div className="video-card">
            <div className="placeholder">Placeholder 1</div>
            <h3>Sample Video 1</h3>
            <p>Channel Name</p>
          </div>
          <div className="video-card">
            <div className="placeholder">Placeholder 2</div>
            <h3>Sample Video 2</h3>
            <p>Channel Name</p>
          </div>
          <div className="video-card">
            <div className="placeholder">Placeholder 3</div>
            <h3>Sample Video 3</h3>
            <p>Channel Name</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
