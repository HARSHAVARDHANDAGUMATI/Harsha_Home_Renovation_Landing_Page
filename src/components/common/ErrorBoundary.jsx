import { Component } from 'react'
import Button from './Button'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('Landing page render error:', error, info)
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <main className="app-shell error-screen">
        <div className="container error-card">
          <span className="section-eyebrow">Something needs a refresh</span>
          <h1>We caught a display issue before it turned into a blank screen.</h1>
          <p>Please reload the page. If it happens again, the console will keep the exact error for debugging.</p>
          <Button type="button" onClick={() => window.location.reload()}>
            Reload Page
          </Button>
        </div>
      </main>
    )
  }
}
