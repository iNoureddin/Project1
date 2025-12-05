import React from 'react'
import { NavLink } from 'react-router-dom'


export default function Header({ config }) {
const bg = config.header_background
const text = config.card_background
const accent = config.accent_color


return (
<header style={{ backgroundColor: bg, color: text }} className="w-full py-4 px-6 shadow-lg">
<div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
<h1 style={{ fontWeight: 'bold', fontSize: `${config.font_size * 1.25}px` }}>{config.site_title}</h1>
<nav className="flex gap-6">
<NavLink to="/" end className={({isActive}) => `nav-link px-3 py-2 ${isActive? 'active':''}`} style={{ color: text }}>{config.nav_home}</NavLink>
<NavLink to="/login" className={({isActive}) => `nav-link px-3 py-2 ${isActive? 'active':''}`} style={{ color: text }}>{config.nav_login}</NavLink>
<NavLink to="/register" className={({isActive}) => `nav-link px-3 py-2 ${isActive? 'active':''}`} style={{ color: text }}>{config.nav_register}</NavLink>
<NavLink to="/about" className={({isActive}) => `nav-link px-3 py-2 ${isActive? 'active':''}`} style={{ color: text }}>{config.nav_about}</NavLink>
</nav>
</div>
</header>
)
}
