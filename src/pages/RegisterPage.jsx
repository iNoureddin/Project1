import React, { useState } from 'react'


export default function RegisterPage({ config }){
const [form, setForm] = useState({ name:'', email:'', password:'', confirmPassword:'' })
const handleChange = (e)=> setForm({...form, [e.target.name]: e.target.value})
const handleSubmit = (e)=>{ e.preventDefault(); alert('Placeholder register — not implemented') }


return (
<div style={{ backgroundColor: config.background_color }} className="min-h-[calc(100vh-72px)] flex items-center justify-center p-6">
<div style={{ backgroundColor: config.card_background }} className="max-w-md w-full p-6 rounded shadow">
<h2 className="text-center font-bold mb-6" style={{ color: config.text_color }}>{config.register_heading}</h2>
<form onSubmit={handleSubmit}>
<label className="block mb-2" style={{ color: config.text_color }}>Full Name</label>
<input name="name" value={form.name} onChange={handleChange} className="w-full px-4 py-2 rounded mb-4 border-2" style={{ borderColor: config.accent_color }} placeholder="Enter your full name" />
<label className="block mb-2" style={{ color: config.text_color }}>Email</label>
<input name="email" value={form.email} onChange={handleChange} className="w-full px-4 py-2 rounded mb-4 border-2" style={{ borderColor: config.accent_color }} placeholder="Enter your email" />
<label className="block mb-2" style={{ color: config.text_color }}>Password</label>
<input name="password" type="password" value={form.password} onChange={handleChange} className="w-full px-4 py-2 rounded mb-4 border-2" style={{ borderColor: config.accent_color }} placeholder="Create a password" />
<label className="block mb-2" style={{ color: config.text_color }}>Confirm Password</label>
<input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} className="w-full px-4 py-2 rounded mb-6 border-2" style={{ borderColor: config.accent_color }} placeholder="Confirm your password" />
<button type="submit" className="w-full py-3 rounded font-semibold" style={{ backgroundColor: config.accent_color, color: config.card_background }}>{config.register_button}</button>
</form>
<p className="text-center mt-3" style={{ color: config.text_color, opacity: 0.7 }}>(This is a placeholder form - non-functional)</p>
</div>
</div>
)
}