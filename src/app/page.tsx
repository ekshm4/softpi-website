'use client';

import Image from 'next/image';
import imglogo from '../../public/softpilogo.png';
import imglogosvg from '../../public/softpilogoTRANSPAREwhite.png';
import mainImg from '../../public/zhiqiang-wang-tMgP-wH4ux0-unsplash.jpg';

import React, { useState } from 'react';
export default function Home() {
  const [activeNav, setActiveNav] = useState('home');

  return (
    <div className="flex min-h-screen bg-white">
      {/* Sidebar Navigation */}
      <aside className="w-48 fixed bg-white">
        <div className="">
          {/* Logo */}
          <div className=" flex flex-row justify-start items-center border w-full">
            <div className="w-[50px]">
              <Image src={imglogo} alt="" />
            </div>

            <h1 className="text-[black] text-[20px] h-full">SoftPi</h1>
          </div>

          {/* Navigation Menu */}
          <nav className=" flex flex-col gap-2 py-6 text-[14px]">
            <button
              onClick={() => setActiveNav('home')}
              className={`w-full text-left px-4  text-sm ${
                activeNav === 'home'
                  ? 'text-gray-900 font-medium'
                  : 'text-gray-600'
              } hover:text-gray-900`}
            >
              Home<sup className="text-xs">01</sup>
            </button>
            <button
              onClick={() => setActiveNav('about')}
              className={`w-full text-left px-4 text-sm ${
                activeNav === 'about'
                  ? 'text-gray-900 font-medium'
                  : 'text-gray-600'
              } hover:text-gray-900`}
            >
              About<sup className="text-xs">02</sup>
            </button>
            <button
              onClick={() => setActiveNav('services')}
              className={`w-full text-left px-4 text-sm ${
                activeNav === 'services'
                  ? 'text-gray-900 font-medium'
                  : 'text-gray-600'
              } hover:text-gray-900`}
            >
              Services<sup className="text-xs">03</sup>
            </button>
            <button
              onClick={() => setActiveNav('product')}
              className={`w-full text-left px-4 text-sm ${
                activeNav === 'product'
                  ? 'text-gray-900 font-medium'
                  : 'text-gray-600'
              } hover:text-gray-900`}
            >
              Product services<sup className="text-xs">04</sup>
            </button>
          </nav>

          {/* Contact Link */}
          <div className="py-4  border-t items-start flex flex-col border-gray-200">
            <button className="text-sm px-4 text-gray-600 hover:text-gray-900">
              Get demo
            </button>
            <button className="text-sm text-gray-600 hover:text-gray-900 px-4">
              Contact Us
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-48  flex-1 ">
        {/* Hero Image */}
        <div className="relative h-96 overflow-hidden">
          <div className="absolute ">
            <Image src={mainImg} alt="" />
          </div>
        </div>

        {/* About Section */}
        <div className="px-16 py-16 border-r border-l border-b flex flex-row w-full justify-between border-gray-200">
          <div className=" flex flex-row gap-[50px] justify-start w-full/50 ">
            <h1 className="text-6xl font-light text-gray-900">About SoftPi</h1>
          </div>

          <div className="w-[50%]">
            <p className="text-gray-700 text-[14px] font-medium justify-end py-[4px]  w-[100%]">
              Soft Pi is a leading software development company based in Rwanda.
              We specialize in delivering innovative and reliable software
              solutions to help businesses solve complex challenges and achieve
              their goals. With a passionate team of skilled developers,
              analysts, and project managers, we are committed to excellence in
              every line of code.
            </p>
          </div>
        </div>

        <div className="px-16 py-16 border-r border-l border-b flex flex-row w-full justify-between border-gray-200">
          <div className=" flex flex-row gap-[50px] justify-start w-full/50 ">
            <h1 className="text-6xl font-light text-gray-900">
              01.{' '}
              <span
                id="main"
                className="text-stroke text-stroke-2 text-stroke-black text-transparent"
              >
                Our Vision
              </span>
            </h1>
          </div>

          <div className="w-[50%]">
            <p className="text-gray-700 text-[14px] font-medium justify-end py-[4px]  w-[100%]">
              To become a leading software development company that empowers
              businesses with advanced technology, fosters continuous
              innovation, and drives sustainable digital transformation across
              Africa and beyond.
            </p>
          </div>
        </div>

        <div className="px-16 py-16 border-r border-l border-b flex flex-row w-full justify-between border-gray-200">
          <div className=" flex flex-row gap-[50px] justify-start w-full/50 ">
            <h1 className="text-6xl font-light text-gray-900">
              02.{' '}
              <span
                id="main"
                className="text-stroke text-stroke-2 text-stroke-black text-transparent"
              >
                Our Mission
              </span>
            </h1>
          </div>

          <div className="w-[50%]">
            <p className="text-gray-700 text-[14px] font-medium justify-end py-[4px]  w-[100%]">
              To deliver scalable, high-quality, and innovative software
              solutions that solve real-world challenges, exceed client
              expectations, and contribute to the growth and success of
              businesses and communities.
            </p>
          </div>
        </div>

        <div className="px-16 py-16 border-r border-l border-b flex flex-row w-full justify-between border-gray-200">
          <div className=" flex flex-row gap-[50px] justify-start w-[50%] ">
            <h1 className="text-6xl font-light text-gray-900">
              03.{' '}
              <span
                id="main"
                className=" text-stroke text-stroke-2 text-stroke-black text-transparent"
              >
                Our Core Values
              </span>
            </h1>
          </div>

          <div className="w-[50%]">
            <p className="text-gray-700 text-[14px] font-medium justify-end py-[4px]  w-[100%]">
              We are driven by Innovation to continuously improve through
              technology. We act with Integrity, upholding transparency and
              trust. We pursue Excellence in every solution we build. We
              value Client Satisfaction by creating lasting partnerships. And we
              thrive on Collaboration, fostering teamwork and shared success.
            </p>
          </div>
        </div>

        <div className="px-16 py-16 border-r border-l flex flex-row w-full justify-between border-gray-200">
          <div className=" flex flex-col  gap-[50px] justify-start w-[50%] h-full">
            <h1 className="text-black">The Meaning Behind “Soft Pi”</h1>
            <p className="text-gray-700  text-[14px] font-medium justify-end py-[10px] w-[90%]">
              “Soft” represents our passion and expertise in software
              development—designing elegant, efficient, and user-friendly
              solutions that transform challenges into achievements. “Pi”
              symbolizes our commitment to infinite innovation and endless
              possibilities. Inspired by mathematics and the elegance of
              algorithms, Soft Pi is more than a name—it’s a reflection of our
              mission to use the transformative power of technology to make a
              lasting impact. We believe that every challenge holds an
              opportunity and every idea can be shaped into reality.
            </p>
          </div>

          <div className="w-[50%] flex flex-row justify-center items-center bg-black">
            <Image src={imglogosvg} className="w-full" alt="" />
          </div>
        </div>

        <div className="px-16 py-16 border-r border-l border-b bg-black flex flex-row w-full justify-between border-gray-200">
          <div className=" flex flex-row gap-[50px] justify-start w-[50%] ">
            <h1 className="text-6xl font-light text-gray-100">
              Empowering Your Digital Future
            </h1>
          </div>

          <div className="w-[50%] flex flex-col gap-[10px]">
            <p className="text-gray-200 text-[16px] font-medium justify-end py-[10px]  w-[100%]">
              At Soft Pi, we believe technology should unlock limitless
              possibilities. With our expert team and innovative approach, we
              deliver reliable software solutions tailored to your unique
              business challenges, helping you grow, adapt, and thrive in an
              ever-evolving digital landscape. Partner with us to transform
              ideas into impactful realities.
            </p>
            <button className="w-[200px] h-[50px] font-medium bg-white text-black">
              <span>Get-Started</span>
            </button>
          </div>
        </div>

        {/*our services */}
        <div className="px-16 py-16 border-r border-l border-b flex flex-col gap-[20px] w-full justify-between border-gray-200">
          <div className=" flex flex-row gap-[50px] justify-start w-[70%] ">
            <h1 className="text-6xl font-light text-gray-900">Our Services</h1>
          </div>

          <div className="w-[80%]">
            <p className="text-gray-700 text-[14px] font-medium justify-end py-[4px]  w-full">
              We are driven by Innovation to continuously improve through
              technology. We act with Integrity, upholding transparency and
              trust. We pursue Excellence in every solution we build. We
              value Client Satisfaction by creating lasting partnerships. And we
              thrive on Collaboration, fostering teamwork and shared success.
            </p>
          </div>

          <div>
            <div className="py-16 border-b flex flex-row w-full justify-between border-gray-200">
              <div className=" flex flex-row gap-[50px] justify-start w-[50%] ">
                <h1 className="text-xl font-light text-gray-900">
                  Custom Software <br /> Development
                </h1>
              </div>

              <div className="w-[50%]">
                <p className="text-gray-700 text-[14px] font-medium justify-end  w-[100%]">
                  We design and develop scalable, user-friendly applications
                  tailored to your business needs, from web to enterprise
                  systems.
                </p>
              </div>
            </div>

            <div className="py-16 border-b flex flex-row w-full justify-between border-gray-200">
              <div className=" flex flex-row gap-[50px] justify-start w-[50%] ">
                <h1 className="text-xl font-light text-gray-900">
                  Cybersecurity & <br /> Data Protection
                </h1>
              </div>

              <div className="w-[50%]">
                <p className="text-gray-700 text-[14px] font-medium justify-end  w-[100%]">
                  Our security experts ensure your systems and data are
                  protected with the latest cybersecurity best practices and
                  tools..
                </p>
              </div>
            </div>

            <div className="py-16 border-b flex flex-row w-full justify-between border-gray-200">
              <div className=" flex flex-row gap-[50px] justify-start w-[50%] ">
                <h1 className="text-xl font-light text-gray-900">
                  System Architecture & <br /> Integration
                </h1>
              </div>

              <div className="w-[50%]">
                <p className="text-gray-700 text-[14px] font-medium justify-end  w-[100%]">
                  We create robust system designs and integrate existing
                  technologies to build efficient, high-performing platforms.
                </p>
              </div>
            </div>

            <div className="py-16 flex flex-row w-full justify-between">
              <div className=" flex flex-row gap-[50px] justify-start w-[50%] ">
                <h1 className="text-xl font-light text-gray-900">
                  IT Consulting & <br /> Business Analysis
                </h1>
              </div>

              <div className="w-[50%]">
                <p className="text-gray-700 text-[14px] font-medium justify-end  w-[100%]">
                  Our analysts and consultants work with you to understand your
                  needs and deliver strategic, future-proof technology
                  solutions.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/*our solutions and services */}
        <div className="px-16 py-16 border-r border-l border-b flex flex-col gap-[20px] w-full justify-between border-gray-200">

          <div className=" flex flex-row gap-[50px] justify-start w-[50%] ">
            <h1 className="text-6xl font-light text-gray-900">
              Our Solutions & Services
            </h1>
          </div>

          <div className="w-[30%]">
            <p className="text-gray-700 text-[14px] font-medium justify-end py-[4px]  w-[100%]">
              We build innovative digital platforms that meet real-world needs
              across sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Grid Item 2: Cloud Infrastructure (Icon: Cloud) */}
            <div className="pr-2 bg-white transition duration-300 cursor-pointer">
              <div className="mb-3">
                <Image src={mainImg} alt=""/>
              </div>
              <h3 className="text-[15px] font-medium text-gray-900 mb-2">
                Cloud Infrastructure
              </h3>
            </div>


            <div className="pr-2 bg-white transition duration-300 cursor-pointer">
              <div className="mb-3">
                <Image src={mainImg} alt=""/>
              </div>
              <h3 className="text-[15px] font-medium text-gray-900 mb-2">
                Cloud Infrastructure
              </h3>
            </div>


            <div className="pr-2 bg-white transition duration-300 cursor-pointer">
              <div className="mb-3">
                <Image src={mainImg} alt=""/>
              </div>
              <h3 className="text-[15px] font-medium text-gray-900 mb-2">
                Cloud Infrastructure
              </h3>
            </div>


            <div className="pr-2 bg-white transition duration-300 cursor-pointer">
              <div className="mb-3">
                <Image src={mainImg} alt=""/>
              </div>
              <h3 className="text-[15px] font-medium text-gray-900 mb-2">
                Cloud Infrastructure
              </h3>
            </div>


            <div className="pr-2 bg-white transition duration-300 cursor-pointer">
              <div className="mb-3">
                <Image src={mainImg} alt=""/>
              </div>
              <h3 className="text-[15px] font-medium text-gray-900 mb-2">
                Cloud Infrastructure
              </h3>
            </div>


            <div className="pr-2 bg-white transition duration-300 cursor-pointer">
              <div className="mb-3">
                <Image src={mainImg} alt=""/>
              </div>
              <h3 className="text-[15px] font-medium text-gray-900 mb-2">
                Cloud Infrastructure
              </h3>
            </div>
          </div>

        </div>


        {/*contact us */}
        <div className="px-16 py-16 border-r border-l border-b bg-black flex flex-col w-full justify-between border-gray-200">
          <div className=" flex flex-row gap-[50px] justify-start w-[50%] ">
            <h1 className="text-6xl font-light text-gray-100">
              Contact
            </h1>
          </div>

          <div className="w-[50%] flex flex-col gap-[30px]">
            <p className="text-gray-200 text-[16px] font-medium justify-end py-[10px]  w-[100%]">
              Reach out to Soft Pi – we’d love to hear from you!
            </p>
          
          <div>
            <div className=" flex flex-row w-full justify-between border-gray-200">
              <div className=" flex flex-row gap-[50px] justify-start w-[50%] ">
                <h1 className="text-[16px] font-light text-gray-300">
                  Location: 
                </h1>
              </div>

              <div className="w-[100%]">
                <p className="text-white text-[16px] font-medium justify-end  w-[100%]">
                  KN 52 street 19, Kigali, Rwanda
                </p>
              </div>
            </div>

            <div className=" flex flex-row w-full justify-between border-gray-200">
              <div className=" flex flex-row gap-[50px] justify-start w-[50%] ">
                <h1 className="text-[16px] font-light text-gray-300">
                  Email:
                </h1>
              </div>

              <div className="w-[100%]">
                <p className="text-white text-[16px] font-medium justify-end  w-[100%]">
                  info@softpi-group.rw
                </p>
              </div>
            </div>

            <div className=" flex flex-row w-full justify-between border-gray-200">
              <div className=" flex flex-row gap-[50px] justify-start w-[50%] ">
                <h1 className="text-[16px] font-light text-gray-300">
                  Phone number:
                </h1>
              </div>

              <div className="w-[100%]">
                <p className="text-white text-[16px] font-medium justify-end  w-[100%]">
                  +250 788 338 777
                </p>
              </div>
            </div>
          </div>
            <button className="w-[200px] h-[50px] font-medium bg-white text-black">
              <span>Get-Started</span>
            </button>
          </div>
        </div>

      </main>
    </div>
  );
}
