import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import defaultConfig from './config/defaultConfig'
import Header from './components/Header'
import MainPage from './pages/MainPage'
import LoginPage from "./pages/LoginPage"
import RegisterPage from './pages/RegisterPage'
import AboutPage from './pages/AboutPage'


export default function App(){
const [config] = useState(defaultConfig)


return (
<div className="flex flex-col min-h-screen" style={{ fontFamily: config.font_family }}>
<Header config={config} />
<main className="flex-1">
<Routes>
<Route path="/" element={<MainPage config={config} />} />
<Route path="/login" element={<LoginPage config={config} />} />
<Route path="/register" element={<RegisterPage config={config} />} />
<Route path="/about" element={<AboutPage config={config} />} />
</Routes>
</main>
</div>
)
}