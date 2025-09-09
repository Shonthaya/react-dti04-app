import React from 'react'
import NavBar from '../components/NavBar'
import HeaderCal from '../components/HeaderCal'
import car2 from '../assets/car2.png'
import FooterCal from '../components/FooterCal'

export default function CarCal() {
  return (
    <>
       <NavBar/>
       <HeaderCal 
        titleName="CarCal"
        titlecolor="#e20b64ff"
        imgName={car2}/>
       <FooterCal emoji="😈"/>
      CarCal Page</>
  )
}
