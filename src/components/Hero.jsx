import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const message = [
    { label: 'Customer Satisfaction', value: '98%' },
    { label: 'Projects', value: '250+' },
    { label: 'Awards', value: '15+' },
    { label: 'Users', value: '10M+' }
]

const content = "WELCOMEITZFIZZ"

const Hero = () => {

    const boxRef = useRef(null)
    const headlineRef = useRef(null)
    const galssRef = useRef(null)
    const messageRef = useRef(null)

    useEffect(()=>{
        const ctx = gsap.context(()=>{
            const t1 = gsap.t1 = gsap.timeline()
            gsap.set('.letter',{opacity:0, y:30})

            t1.to('.letter',{
                opacity: 0.3,
                y: 0,
                stagger: 0.02,
                duration: 1,
                ease: 'expo.out'
            })
            .from('.mess-item',{
                opacity: 0,
                y: 40,
                stagger: 0.15,
                duration: 1,
                ease: 'power4.out'
            },'-=0.5')

            const scrollTri = gsap.timeline({
                scrollTrigger: {
                    trigger: boxRef.current,
                    start: 'top top',
                    end: '+=100%',
                    scrub: 0.5,
                    pin: true,
                    anticipatePin: 1,
                }
            })

            scrollTri.to(galssRef.current,{
                yPercent: -100,
                ease: 'power2.inOut'
            },0)

            const letters = gsap.utils.toArray('.letter')
            letters.forEach((word,i)=>{
                const startAt = i / letters.length
                scrollTri.to(word,{
                    opacity: 1,
                    y: -15,
                    scale: 1.1,
                    color: '#ffffff',
                    textShadow: '0 0 40px rgba(255,255,255,0.5)',
                    duration: 0.2,
                    ease: 'power2.out'
                },startAt*0.8)
            })

            scrollTri.to('.mess-item',{
                y: -50,
                opacity: 0.3,
                stagger: 2,
                ease: 'none'
            },0.5)

        },boxRef)

        return () => ctx.revert()

    },[])

    return (
        <div ref={boxRef} className='relative h-screen w-full flex flex-col items-center justify-center bg-black overflow-hidden'>
            <div ref={galssRef} className='absolute inset-0 z-20 bg-zinc-900 pointer-events-none origin-top will-change-transform' style={{background:'linear-gradient(180deg, #18181b 0%, #09090b 100%)'}}>
            <div className='absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.05),transparent_70%]' />

            </div>

            <div className='relative z-10 text-center px-4 w-full'>
                <h1 ref={headlineRef} className='text-5xl md:text-7xl lg:text-9xl font-bold tracking-[0.2em] md:tracking-[0.5em] text-white/10 select-none font-display mb-16 will-change-[transform,opacity]'>
                    {content.split('').map((char,i)=>(
                        <span key={i} className='letter inline-block will-change-[transform,opacity]'>{char}</span>
                    ))}
                </h1>
                <div ref={messageRef} className='grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-6xl mx-auto w-full'>
                    {message.map((start,i)=>(
                        <div key={i} className='mess-item glass p-4 md:p-8 rounded-3xl text-center flex flex-col justify-center min-h1-[140px]'>
                            <div className='text-2xl md:text-5xl font-bold text-white mb-2 font-display'>{start.value}</div>
                            <div className='text-[10px]md:text-xs uppercase tracking-[0.2em] text-white/40 leading-relaxed'>{start.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            <div className='absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none'>
                <div className='absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full'></div>
                <div className='absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full'></div>
            </div>


        </div>
    )
}

export default Hero