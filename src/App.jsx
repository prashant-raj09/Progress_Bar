import React, { useEffect, useState } from 'react'


const ProgressBar = ({ progress }) => {
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedProgress(progress), 100);
    return () => clearTimeout(timer)
  }, [progress])
  return (
    <div className='outer'>
      <div className='inner' style={{
        //width: `${animatedProgress}%`,
        transform: `translateX(${animatedProgress - 100}%)`,
        color: animatedProgress >= 5 ? "white" : "black"
      }}
        role='progressBar'
        aria-valuenow={animatedProgress}
        aria-valuemax={100}
        aria-valuemin={0}
      >
        {animatedProgress}%
      </div>
    </div>
  )
}

const App = () => {
  const bars = [0, 10, 25, 50, 70, 100];
  return (
    <div className='App'>
      <h1>Progress Bar</h1>
      {
        bars.map((value, index) =>
          <ProgressBar key={index} progress={value} />)
      }
    </div>
  )
}

export default App
