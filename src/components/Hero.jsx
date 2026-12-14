import { Canvas, useFrame } from '@react-three/fiber'
import { Float, RoundedBox, Text, Html } from '@react-three/drei'
import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Download, Rocket } from 'lucide-react'
import { profile } from '../data'

function Laptop() {
  const g = useRef()
  useFrame((s) => {
    g.current.rotation.y += (s.pointer.x * 0.6 - g.current.rotation.y) * 0.06
    g.current.rotation.x += (-s.pointer.y * 0.25 - g.current.rotation.x) * 0.06
  })
  return (
    <group ref={g} position={[0, -0.3, 0]}>
      <RoundedBox args={[3, 0.12, 2]} radius={0.05} position={[0, -0.06, 0]}><meshStandardMaterial color="#2a1f5c" metalness={0.8} roughness={0.3} /></RoundedBox>
      <group position={[0, 0, -1]} rotation={[-0.2, 0, 0]}>
        <RoundedBox args={[3, 1.9, 0.08]} radius={0.05} position={[0, 0.95, 0]}><meshStandardMaterial color="#1a1442" metalness={0.8} roughness={0.3} /></RoundedBox>
        <mesh position={[0, 0.95, 0.05]}><planeGeometry args={[2.78, 1.7]} /><meshStandardMaterial color="#0d0a2a" emissive="#5b3df5" emissiveIntensity={0.35} /></mesh>
        <Text position={[-1.2, 1.45, 0.07]} fontSize={0.12} anchorX="left" color="#c4b5fd">{'const dev = {'}</Text>
        <Text position={[-1.0, 1.2, 0.07]} fontSize={0.12} anchorX="left" color="#a78bfa">{"name: 'Vanthana',"}</Text>
        <Text position={[-1.0, 0.95, 0.07]} fontSize={0.12} anchorX="left" color="#a78bfa">{"stack: ['React','Java'],"}</Text>
        <Text position={[-1.0, 0.7, 0.07]} fontSize={0.12} anchorX="left" color="#a78bfa">{'learning: true'}</Text>
        <Text position={[-1.2, 0.45, 0.07]} fontSize={0.12} anchorX="left" color="#c4b5fd">{'}'}</Text>
      </group>
    </group>
  )
}
function Sym({ t, p, c }) {
  return <Float speed={2} floatIntensity={1.4}><Text position={p} fontSize={0.38} color={c}>{t}</Text></Float>
}
export default function Hero({ light }) {
  const small = typeof window !== 'undefined' && window.innerWidth < 700
  return (
    <section id="home" className="hero">
      <div>
        <motion.p className="role" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>SOFTWARE DEVELOPER</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .2 }}>
          Hello, I'm <span className="grad">Vanthana</span>
        </motion.h1>
        <motion.p className="tag" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .7 }}>“{profile.tagline}”</motion.p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>{profile.heroText}</motion.p>
        <div className="btns">
          <a className="btn primary" href="#projects"><Rocket size={18} />Explore My Work</a>
          <a className="btn" href="/Vanthana_R_Resume.pdf" download><Download size={18} />Download Resume</a>
        </div>
      </div>
      <div className="hero-canvas" aria-label="Interactive 3D laptop illustration" role="img">
        <Canvas dpr={small ? 1 : [1, 1.75]} camera={{ position: [0, 1, 5.2], fov: 45 }}>
          <ambientLight intensity={0.7} /><pointLight position={[3, 4, 4]} intensity={60} color="#a78bfa" />
          <Laptop />
          <Sym t="Java" p={[-2.2, 1.8, 0]} c="#f59e0b" /><Sym t="Py" p={[2.3, 1.6, 0]} c="#60a5fa" />
          <Sym t="JS" p={[2.1, -1.1, 0.5]} c="#facc15" /><Sym t="</>" p={[-2.3, -0.8, 0.5]} c="#c4b5fd" />
          <Sym t="SQL" p={[0, 2.3, -0.5]} c="#34d399" />
        </Canvas>
      </div>
    </section>
  )
}
