import { useState, useEffect } from 'react'
import moment from 'moment'
import './App.css'

interface TimeRemaining {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function App() {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const now = moment()
      let christmas = moment(`${now.year()}-12-25 00:00:00`)
      
      // If Christmas has already passed this year, target next year's Christmas
      if (christmas.isBefore(now)) {
        christmas = moment(`${now.year() + 1}-12-25 00:00:00`)
      }
      
      const duration = moment.duration(christmas.diff(now))

      if (duration.asSeconds() <= 0) {
        setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      } else {
        setTimeRemaining({
          days: Math.floor(duration.asDays()),
          hours: duration.hours(),
          minutes: duration.minutes(),
          seconds: duration.seconds(),
        })
      }
    }

    calculateTimeRemaining()
    const interval = setInterval(calculateTimeRemaining, 1000)

    return () => clearInterval(interval)
  }, [])

  const isChristmas = timeRemaining.days === 0 && timeRemaining.hours === 0 && timeRemaining.minutes === 0 && timeRemaining.seconds === 0

  return (
    <>
      <div className="christmas-timer">
        <h1>🎄 Christmas Countdown 🎄</h1>
        {isChristmas ? (
          <div className="merry-christmas">
            <h2>🎉 Merry Christmas! 🎉</h2>
            <p>The most wonderful day has arrived!</p>
          </div>
        ) : (
          <div className="timer-display">
            <div className="timer-unit">
              <span className="timer-value">{String(timeRemaining.days).padStart(2, '0')}</span>
              <span className="timer-label">Days</span>
            </div>
            <span className="timer-separator">:</span>
            <div className="timer-unit">
              <span className="timer-value">{String(timeRemaining.hours).padStart(2, '0')}</span>
              <span className="timer-label">Hours</span>
            </div>
            <span className="timer-separator">:</span>
            <div className="timer-unit">
              <span className="timer-value">{String(timeRemaining.minutes).padStart(2, '0')}</span>
              <span className="timer-label">Minutes</span>
            </div>
            <span className="timer-separator">:</span>
            <div className="timer-unit">
              <span className="timer-value">{String(timeRemaining.seconds).padStart(2, '0')}</span>
              <span className="timer-label">Seconds</span>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default App
