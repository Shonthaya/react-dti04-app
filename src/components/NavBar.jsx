import React from 'react'
import { Link } from 'react-router-dom'

export default function NavBar() {
    const container = {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 24px",           // ลด padding ให้ชิดบนมากขึ้น
        backgroundColor: "#e6dedeff",
        fontFamily: "Mitr",
        marginTop: "0",
        position: "sticky",
        top: "0px",                    // ชิดบนสุด
        zIndex: 1000,
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
    }

    const menu = {
        listStyleType: "none",
        display: "flex",
        gap: "32px",
        fontFamily: "Mitr",
        margin: 0,
        padding: 0,
        fontSize: "20px"
    }

    const menuAction = {
        color : "#1890ff",
        fontWeight: "bold",
        textDecoration: "none"
    }

    //const linkAction {
      //  textDecoration: "none",
        //color: "#1890ff"

   // }

    return (
        <div style={container}>
            <div style={{fontWeight: "bold", fontSize: "24px", color:"#1890ff"}}>DTI Calculator</div>
            <ul style={menu}>
                <li><Link to="/" style={menuAction}>Home</Link></li>
                <li><Link to="/calculator/moneyCal" style={menuAction}>MoneyCal</Link></li>
                <li><Link to="/calculator/square" style={menuAction}>Square</Link></li>
                <li><Link to="/calculator/CarCal" style={menuAction}>CarCal</Link></li>
                <li><Link to="/calculator/BmrCal" style={menuAction}>BmrCal</Link></li>
            </ul>
        </div>
    )
}