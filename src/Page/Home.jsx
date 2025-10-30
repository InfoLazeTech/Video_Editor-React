import React, { useEffect, useRef } from 'react'
import One from '../Components/one'
import Two from '../Components/Two'
import Three from '../Components/Three'
import Four from '../Components/Four'
import Five from '../Components/Five'
import Navbar from '../Components/Navbar'
import Six from '../Components/Six'
import Seven from '../Components/Seven'


const Home = () => {
const scrollRef = useRef(null)

const scrollDown = () => {
  if(scrollRef.current) {
    scrollRef.current.scrollBy({
      top: window.innerHeight,
      behavior: 'smooth',
    })
  }
}

const scrollUp = () => {
  if(scrollRef.current) {
     scrollRef.current.scrollBy({
      top: -window.innerHeight,
      behavior: 'smooth',
     })
  }
}

useEffect(() => {
  const handleKeyDown = (e) => {
    if(e.key === 'ArrowDown' || e.key === ''){
      e.preventDefault()
      scrollDown()
    } else if(e.key === 'ArrowUp') {
      e.preventDefault()
      scrollUp()
    }
  }

  window.addEventListener('keydown',handleKeyDown)
  return () => window.removeEventListener('keydown',handleKeyDown)
},[])

useEffect(() => {
  const videos = document.querySelectorAll('video')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target
          if(entry.isIntersecting) {
            video.currentTime = 0
            video.muted = false
            video.play().catch(() => {})
          } else{
            video.pause()
            video.muted = true
            video.currentTime = 0
          }
        })
      },
      { threshold: 0.6 } 
    )

    videos.forEach((v) => observer.observe(v))
   return () => observer.disconnect()
},[])

  return (
    <div className='bg-white p-2 h-screen'>
      <div
      ref={scrollRef}
      className='bg-black h-full text-white rounded-md overflow-y-scroll scroll-smooth'>      
 <Navbar />
      
      <div className='snap-start'>
     <One />
     <Two />
     <Three />
     <Four />
     <Five />
     <Six/>
     <Seven />
     </div>
     </div>
    </div>
  )
}

export default Home


// import React from 'react'
// import One from '../Components/one'
// import Two from '../Components/Two'
// import Three from '../Components/Three'
// import Four from '../Components/Four'
// import Five from '../Components/Five'
// import Navbar from '../Components/Navbar'
// import Six from '../Components/Six'
// import Seven from '../Components/Seven'


// const Home = () => {
//   return (
//     <div className='bg-white p-2 h-screen'>
//       <div className='bg-black min-h-screen text-white rounded-md'>      
//  <Navbar />
      
//       <div className=''>
//      <One />
//      <Two />
//      <Three />
//      <Four />
//      <Five />
//      <Six/>
//      <Seven />
//      </div>
//      </div>
//     </div>
//   )
// }

// export default Home

