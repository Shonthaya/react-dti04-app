import React from 'react'
import NavBar from '../components/NavBar'
import HeaderCal from '../components/HeaderCal'
import bmr2 from '../assets/bmr2.png'
import FooterCal from '../components/FooterCal'

export default function BmrCal() {
  return (
    <>
      <NavBar/>
      <HeaderCal 
        titleName="BmrCal"
        titlecolor="#ff0040ff"
        imgName={bmr2}
      />
      <FooterCal emoji="😃"/>
      BmrCal Page
    </>
  )
}
