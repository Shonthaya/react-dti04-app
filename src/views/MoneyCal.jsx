import React from 'react'
import NavBar from '../components/NavBar'
import HeaderCal from '../components/HeaderCal'
import money2 from '../assets/money2.png'
import FooterCal from '../components/FooterCal'

export default function MoneyCal() {
  return (
    <>
     <NavBar/>
     <HeaderCal 
      titleName="MoneyCalculator"
      titlecolor="#9718ffff"
      imgName={money2} />
     <FooterCal emoji="😙"/>
    MoneyCal Page</>
  )
}
