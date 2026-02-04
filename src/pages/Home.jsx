import React from 'react'
import Counter from '../components/Counter'
import Posts from '../components/Posts'

function Home() {
  return (
    <div>
      <h1 style={{ textAlign: 'center', marginTop: '20px' }}>Home Page</h1>
      <Counter />
      <hr style={{ margin: '30px 0' }} />
      <Posts />
    </div>
  )
}

export default Home