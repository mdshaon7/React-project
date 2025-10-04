import { useState } from 'react'
import Header from './components/Header'
import BanaearPart from './components/ui/banaearPart'
import ItemCategories from './components/ui/ItemCategories'
import Popular from './components/ui/Popular'

function App() {
  const [count, setCount] = useState(0)

  return (
    <><Header />
    <BanaearPart/>
    <ItemCategories />
    <Popular />
     
    </>
  )
}

export default App
