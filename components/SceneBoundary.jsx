'use client'
import { Component } from 'react'

// Catches anything that fails while the 3D scene loads or renders (a missing or
// blocked model file, a lost WebGL context) and shows `fallback` instead of crashing
// the whole case page. Bug (e): the game must not hard-fail when 3D fails.
export default class SceneBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    // Developer note only; the learner sees the fallback text.
    if (typeof console !== 'undefined') console.warn('3D view unavailable, using the flat view:', error && error.message)
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
