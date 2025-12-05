import React, { useState } from 'react'


export default function LoginPage({ config }){
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')


const handleSubmit = (e)=>{
e.preventDefault()
// placeholder only
alert('This is a placeholder login — no authentication implemented.')
}


return (
<div style={{ backgroundColor: config.background_color }} className="min-h-[calc(100vh-72px)] flex items-center justify-center p-6">
<div style={{ backgroundColor: config.card_background }} className="max-w-md w-full p-6 rounded shadow">
<h2 className="text-center font-bold mb-6" style={{ color: config.text_color }}>{config.login_heading}</h2>
<form onSubmit={handleSubmit}>
<label className="block mb-2" style={{ color: config.text_color }}>Email</label>
<input className="w-full px-4 py-2 rounded mb-4 border-2" style={{ borderColor: config.accent_color }} value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Enter your email" />
<label className="block mb-2" style={{ color: config.text_color }}>Password</label>
<input type="password" className="w-full px-4 py-2 rounded mb-6 border-2" style={{ borderColor: config.accent_color }} value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Enter your password" />
<button type="submit" className="w-full py-3 rounded font-semibold" style={{ backgroundColor: config.accent_color, color: config.card_background }}>{config.login_button}</button>
</form>
<p className="text-center mt-3" style={{ color: config.text_color, opacity: 0.7 }}>(This is a placeholder form - non-functional)</p>
</div>
</div>
)
}