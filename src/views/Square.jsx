import React from 'react'
import NavBar from '../components/NavBar'
import HeaderCal from '../components/HeaderCal'
import square from '../assets/square.png'
import FooterCal from '../components/FooterCal'

export default function Square() {
  return (
    <>
       <NavBar/>
       <HeaderCal 
        titleName="Square"
        titlecolor="#f214faff"
        imgName={square}/>
       <FooterCal emoji="😀"/>
      Square Page</>
  )
}
