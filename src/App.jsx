// Suresh_Portfolio_3D.jsx
// React single-file portfolio component with 3D visuals using react-three-fiber + drei + Tailwind

import React, { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Html, Float, Text } from '@react-three/drei'

// ---------- Resume data ----------
const resume = {
  name: 'Suresh Badavath',
  title: 'Software Engineer @ Optum - UHG',
  location: 'Hyderabad, Telangana, India',
  phone: '+91 91605 02507',
  email: 'sureshnayakbadavath2000@gmail.com',
  linkedin: 'https://www.linkedin.com/in/suresh-badavath-89834b19b/',

  summary:
    "I am a Software Engineer with 3.5 years of experience specializing in Java development and Mainframe technologies. My background includes extensive work in the healthcare and insurance sectors, where I’ve contributed to modernizing legacy applications and improving system performance. I work across both traditional and modern stacks — from COBOL, CICS, JCL, VSAM, and DB2 on the mainframe side to Java, REST/SOAP APIs, JSON, and MySQL on the application side. I also have strong exposure to Kafka data flow, CI/CD pipelines, and Agile/SCRUM practices. My goal is to build robust solutions that seamlessly integrate legacy systems with modern architectures.",

  skills: [
    'Java', 'Python', 'COBOL', 'CICS', 'JCL', 'VSAM', 'DB2', 'REST APIs', 'SOAP APIs',
    'JSON', 'MySQL', 'Kafka', 'CI/CD', 'Microservices (basic)', 'Agile/Scrum', 'Azure (fundamentals)'
  ],

  experience: [
    {
      role: 'Software Engineer',
      company: 'Optum – UnitedHealth Group',
      period: 'Feb 2025 – Present',
      bullets: [
        'Leading development and modernization efforts for healthcare backend systems.',
        'Implemented REST/SOAP integrations between mainframe services and Java microservices.',
        'Optimized batch and transaction processing reducing runtime and improving reliability.'
      ],
    },
    {
      role: 'Associate Software Engineer',
      company: 'Optum – UnitedHealth Group',
      period: 'Sep 2023 – Feb 2025',
      bullets: [
        'Developed and tested APIs (SOAP & REST) using industry tools and practices.',
        'Provided production support and resolved high-priority incidents using ServiceNow.',
        'Contributed to CI/CD pipelines and automated testing workflows.'
      ],
    },
    {
      role: 'Technical Development Program (TDP)',
      company: 'Optum – UnitedHealth Group',
      period: 'Sep 2022 – Sep 2023',
      bullets: [
        'Rotational training across mainframe, Java, cloud basics, and DevOps fundamentals.',
        'Delivered L2/L3 application support and collaborated with cross-functional teams.',
        'Completed program projects focused on system modernization and integration.'
      ],
    },
  ],

  education: [
    { degree: 'B.Tech — Computer Science and Engineering', institute: 'JNTUH College of Engineering Hyderabad', year: '2018 – 2022' },
  ],

  certifications: [
    { name: 'Generative AI Certification (AI Dojo)', org: 'Optum Tech University', id: '', date: '2025',
      url: 'https://www.linkedin.com/posts/suresh-badavath-89834b19b_generativeai-agenticai-healthcareinnovation-activity-7394714687910633472-ecLO',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8f/Optum_logo_2021.svg',
      desc: 'Completed Generative AI certification through Optum Tech University (AI Dojo). Delivered an Excellent-graded capstone project: Clinical Intelligence RAG System.'
    },

    { name: 'Microsoft Certified: Azure Fundamentals', org: 'Microsoft', id: 'DA87E30DB2A6DAD2', date: 'May 2025',
      url: '',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
      desc: 'Successfully completed Microsoft Azure Fundamentals, demonstrating strong foundational knowledge of Azure cloud concepts, core services, security, governance, and cost management.'
    },

    { name: 'Microsoft Azure for Data Engineering', org: 'Microsoft', id: 'MYW2VV5HX78Z', date: 'Jun 2024',
      url: '',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg'
    },

    { name: 'Python for Data Science, AI & Development', org: 'IBM', id: 'WZ4D7LEHBFZJ', date: 'Feb 2024',
      url: '',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg'
    },

    { name: 'Introduction to Data Engineering', org: 'IBM', date: 'Oct 2023',
      url: '',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg'
    },

    { name: 'ChatGPT & Its Practical Use Cases', org: 'Skillsoft', id: '78446241', date: 'Jul 2023',
      url: '',
      logo: 'https://seeklogo.com/images/S/skillsoft-logo-7006A3F3F7-seeklogo.com.png'
    },
  ],

  achievements: [
    {
      title: 'Bravo Recognition — Immediate Production Issue Resolution',
      date: '2025',
      desc: 'Received Bravo recognition from business leadership for quick analysis and immediate resolution of a critical production issue, preventing customer impact and restoring system stability.',
      url: ''
    },
    {
      title: 'Microsoft Azure Fundamentals — Certification Achievement (LinkedIn Post)',
      date: '2024',
      desc: 'Shared professional milestone on LinkedIn announcing successful completion of Microsoft Azure Fundamentals certification as part of continuous cloud upskilling at Optum.',
      url: 'https://www.linkedin.com/posts/suresh-badavath-89834b19b_optum-uhg-otu-activity-7332665423764619265-nhVE'
    },
    {
      title: 'Generative AI — Clinical Intelligence RAG System (AI Dojo Capstone)',
      date: '2025',
      desc: 'Completed AI Dojo capstone with Excellent grade. Built a Retrieval-Augmented Generation system for clinical intelligence.',
      url: 'https://www.linkedin.com/posts/suresh-badavath-89834b19b_generativeai-agenticai-healthcareinnovation-activity-7394714687910633472-ecLO'
    }
  ],

  projects: [
    {
      title: 'Online routing system / Claims processing system & Insurance',
      desc: 'Working on Java–Mainframe integration for backend modernization. Experience specializing in Java development and Mainframe technologies across healthcare and insurance domains. Contributed to modernizing legacy systems, improving performance, and enhancing claims processing workflows.'
    },
    {
      title: 'Generative AI — Clinical Intelligence RAG System (AI Dojo Capstone)',
      desc: 'Capstone project built during Optum Tech University AI Dojo focusing on Retrieval-Augmented Generation for clinical intelligence.'
    },
    {
      title: 'Object Detection using YOLO',
      desc: 'Real-time object detection using YOLO (CNN based).'
    },
  ],
}

// ---------- 3D Card ----------
function ResumeCard({ activeSection }) {
  const ref = useRef()
  useFrame((state, delta) => {
    ref.current.rotation.y += (Math.sin(state.clock.elapsedTime * 0.3) * 0.001)
  })

  return (
    <Float floatIntensity={0.8} rotationIntensity={0.4}>
      <group ref={ref}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[6.6, 4.2, 0.08]} />
          <meshStandardMaterial color={'#0f172a'} metalness={0.2} roughness={0.3} />
        </mesh>

        <Html transform occlude position={[-3.1, 1.8, 0.06]} style={{ width: 620 }}>
          <div className="max-w-[620px] bg-gradient-to-b from-slate-900/60 to-slate-900/40 p-6 rounded-2xl text-slate-100 shadow-xl border border-slate-700">

            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">{resume.name}</h1>
                <p className="text-sm text-slate-300">{resume.title} — {resume.location}</p>
              </div>
              <div className="text-right text-xs text-slate-300">
                <div>{resume.phone}</div>
                <div>{resume.email}</div>
                <a className="underline text-sky-400" href={resume.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              </div>
            </div>

            <hr className="my-3 border-slate-700" />

            <section>
              <h2 className="font-semibold">Professional Summary</h2>
              <p className="text-slate-300 text-sm">{resume.summary}</p>
            </section>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <h3 className="font-semibold">Skills</h3>
                <ul className="text-slate-300 text-sm list-disc ml-4">
                  {resume.skills.slice(0, 6).map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold">Education</h3>
                <p className="text-slate-300 text-sm">{resume.education[0].degree} — {resume.education[0].institute} ({resume.education[0].year})</p>
              </div>
            </div>

            <div className="mt-4">
              <h3 className="font-semibold">
                {activeSection === 'experience' ? 'Experience' :
                 activeSection === 'projects' ? 'Projects' :
                 activeSection === 'certifications' ? 'Certifications' :
                 activeSection === 'achievements' ? 'Achievements' :
                 'More'}
              </h3>

              {/* EXPERIENCE */}
              {activeSection === 'experience' && (
                <div className="text-slate-300 text-sm">
                  {resume.experience.map((e) => (
                    <div key={e.role} className="mt-2">
                      <div className="font-medium">{e.role} — <span className="font-normal">{e.company}</span></div>
                      <div className="text-xs text-slate-400">{e.period}</div>
                      <ul className="list-disc ml-5 mt-1">
                        {e.bullets.map((b, i) => (
                          <li key={i} className="text-xs text-slate-300">{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {/* PROJECTS */}
              {activeSection === 'projects' && (
                <div className="text-slate-300 text-sm">
                  {resume.projects.map((p) => (
                    <div key={p.title} className="mt-2">
                      <div className="font-medium">{p.title}</div>
                      <div className="text-xs text-slate-400">{p.desc}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* CERTIFICATIONS */}
              {activeSection === 'certifications' && (
                <div className="text-slate-300 text-sm">
                  <div className="grid grid-cols-1 gap-2 max-h-40 overflow-y-auto pr-2">
                    {resume.certifications.map((c, idx) => (
                      <div key={idx} className="flex items-center gap-3 bg-slate-800/30 p-2 rounded">
                        <div className="w-10 h-10 flex items-center justify-center rounded bg-slate-700 text-xs font-semibold">
                          {c.logo ? <img src={c.logo} alt={c.org} className="w-8 h-8 object-contain" /> :
                            (c.org ? c.org.split(' ')[0].charAt(0) : 'C')}
                        </div>

                        <div className="flex-1">
                          <div className="font-medium text-slate-100">{c.name}</div>
                          <div className="text-xs text-slate-400">{c.org} • {c.date} {c.id ? `• ${c.id}` : ''}</div>
                          {c.desc && <div className="text-xs text-slate-300 mt-1">{c.desc}</div>}
                        </div>

                        {c.url && (
                          <a href={c.url} target="_blank" rel="noreferrer" className="text-xs underline text-sky-400">
                            Show credential
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ACHIEVEMENTS */}
              {activeSection === 'achievements' && (
                <div className="text-slate-300 text-sm">
                  <div className="grid grid-cols-1 gap-3">
                    {resume.achievements.map((a, i) => (
                      <div key={i} className="p-3 bg-slate-800/30 rounded">
                        <div className="font-medium">{a.title}</div>
                        <div className="text-xs text-slate-400">{a.date}</div>
                        <div className="text-xs text-slate-300 mt-1">{a.desc}</div>
                        {a.url && (
                          <a href={a.url} target="_blank" rel="noreferrer" className="text-xs underline text-sky-400 mt-2 inline-block">
                            View post
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CONTACT */}
              {activeSection === 'contact' && (
                <div className="text-slate-300 text-sm">
                  <p>Reach me at:</p>
                  <p className="mt-1">{resume.email} • {resume.phone}</p>
                  <a href={resume.linkedin} className="underline text-sky-400" target="_blank" rel="noreferrer">LinkedIn profile</a>
                </div>
              )}
            </div>

            <div className="mt-4 text-center text-xs text-slate-400">
              Interactive 3D resume — rotate, zoom, and switch sections
            </div>
          </div>
        </Html>

        <Text position={[0, -2.1, 0.15]} fontSize={0.28} maxWidth={6} anchorX="center" anchorY="middle">
          <meshBasicMaterial attach="material" toneMapped={false} color="#60a5fa" />
          Suresh Badavath — Software Engineer
        </Text>
      </group>
    </Float>
  )
}

// ---------- Main Layout ----------
export default function SureshPortfolio3D() {
  const [active, setActive] = useState('experience')

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 text-white flex flex-col lg:flex-row">

      {/* LEFT SIDEBAR */}
      <div className="w-full lg:w-1/3 p-6 flex flex-col gap-4">
        <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-700 shadow">
          <h1 className="text-3xl font-bold">{resume.name}</h1>
          <p className="text-slate-300 mt-1">{resume.title}</p>

          <p className="mt-4 text-slate-300 text-sm">{resume.summary}</p>

          <div className="mt-4 flex gap-2 flex-wrap">
            <button onClick={() => setActive('experience')} className={`px-3 py-1 rounded ${active === 'experience' ? 'bg-sky-500/80' : 'bg-slate-800/40'}`}>Experience</button>
            <button onClick={() => setActive('projects')} className={`px-3 py-1 rounded ${active === 'projects' ? 'bg-sky-500/80' : 'bg-slate-800/40'}`}>Projects</button>
            <button onClick={() => setActive('achievements')} className={`px-3 py-1 rounded ${active === 'achievements' ? 'bg-amber-500/80' : 'bg-slate-800/40'}`}>Achievements</button>
            <button onClick={() => setActive('certifications')} className={`px-3 py-1 rounded ${active === 'certifications' ? 'bg-sky-500/80' : 'bg-slate-800/40'}`}>Certifications</button>
            <button onClick={() => setActive('contact')} className={`px-3 py-1 rounded ${active === 'contact' ? 'bg-sky-500/80' : 'bg-slate-800/40'}`}>Contact</button>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2">
            <a href={`mailto:${resume.email}`} className="text-xs text-center p-2 rounded bg-emerald-600/80">
              Email
            </a>
            <a href={resume.linkedin} target="_blank" rel="noreferrer" className="text-xs text-center p-2 rounded bg-sky-600/80">
              LinkedIn
            </a>
          </div>
        </div>

        <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-700 shadow text-slate-300 text-sm">
          <h3 className="font-semibold">Key Skills</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {resume.skills.map((s) => (
              <span key={s} className="text-xs px-2 py-1 bg-slate-800/40 rounded">{s}</span>
            ))}
          </div>
        </div>

        <div className="mt-auto text-xs text-slate-400">
          Built with Three.js + React. Resume content extracted from uploaded PDF / LinkedIn.
        </div>
      </div>

      {/* RIGHT 3D SECTION */}
      <div className="w-full lg:w-2/3 h-[calc(100vh-48px)]">
        <Canvas camera={{ position: [0, 0, 9], fov: 50 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={0.6} />

          <ResumeCard activeSection={active} />

          <OrbitControls enablePan={false} enableZoom={true} maxPolarAngle={Math.PI / 2} />
        </Canvas>
      </div>
    </div>
  )
}
