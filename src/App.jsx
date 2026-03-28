
import { Suspense } from 'react'
import './App.css'
import NavBar from './NavBar/NavBar'
import SubscriptionOptions from './Subscription/SubscriptionOptions'


 const subscriptionPromise = fetch('subscriptionData.json').then( res => res.json())


function App() {
  // const [count, setCount] = useState(0)


  return (
    <>
      <div className='min-h-screen w-full bg-[#a9b0e8] bg-gradient-to-b from-[#b2e1c6] via-[#5ccf97] to-white font-sans'>

        <header>
         <NavBar></NavBar>
        </header>
       
       <main>

        <Suspense fallback = {"Loading..."}>

          <SubscriptionOptions subscriptionPromise ={subscriptionPromise}></SubscriptionOptions>

        </Suspense>

       </main>
      </div>

      


    </>
  )
}

export default App
