import React from 'react'
import Header from '../Components/Header'
import Contact from '../Components/Contact'
import Footer from '../Components/Footer'
import { APIProvider, Map } from "@vis.gl/react-google-maps";



export default function ContactPage() {
 
  const initialCenter = { lat: 6.5244, lng: -5.2860 }; // exemple: Abidjan

  return (
    <div>
      <Header/>
      <Contact/>
      <div className="w-full h-64 rounded overflow-hidden shadow-md">
      <p className='bg-cyan-100 text-center text-gray-400'>Google map</p>
      <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
        <Map
          defaultCenter={initialCenter}
          defaultZoom={13}
          style={{ width: "100%", height: "100%" }}
        />
      </APIProvider>
    </div>
      <Footer/>
    </div>
  )
}
