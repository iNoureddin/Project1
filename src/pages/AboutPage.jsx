import React from 'react'


export default function AboutPage({ config }){
return (
<div style={{ backgroundColor: config.background_color }} className="py-12 px-6">
<div className="max-w-4xl mx-auto p-8 rounded shadow" style={{ backgroundColor: config.card_background }}>
<h2 className="text-center font-bold mb-4" style={{ color: config.accent_color }}>{config.about_heading}</h2>
<p style={{ color: config.text_color }}>{config.about_content}</p>


<div className="mt-6 border-t pt-4" style={{ borderColor: config.accent_color }}>
<h3 style={{ color: config.text_color }} className="font-semibold mb-2">Features</h3>
<ul className="list-disc pl-6" style={{ color: config.text_color }}>
<li>Client-side routing for seamless navigation</li>
<li>Dynamic search and sorting functionality</li>
<li>Responsive design for mobile and desktop</li>
<li>12+ books with detailed information</li>
<li>Modern React.js architecture with hooks</li>
</ul>
</div>


<div className="mt-6 border-t pt-4" style={{ borderColor: config.accent_color }}>
<h3 style={{ color: config.text_color }} className="font-semibold mb-2">Technologies Used</h3>
<div className="grid grid-cols-2 gap-2">
{['React.js','JavaScript ES6+','Tailwind CSS','Responsive Design'].map(t=> (
<div key={t} className="p-2 rounded" style={{ backgroundColor: config.accent_color, color: config.card_background, textAlign: 'center' }}>{t}</div>
))}
</div>
</div>
</div>
</div>
)
}
