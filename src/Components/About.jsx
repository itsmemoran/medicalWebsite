import React from 'react'
import { CloudArrowUpIcon, LockClosedIcon, ServerIcon } from '@heroicons/react/20/solid'

export default function About() {
  return (

    <div className="relative isolate overflow-hidden bg-cyan-100 px-6 py-24 sm:py-32 lg:overflow-visible lg:px-0">
      <div className="absolute inset-0 -z-10 overflow-hidden">
          <defs>
            <pattern
              x="50%"
              y={-1}
              id="e813992c-7d03-4cc4-a2bd-151760b470a0"
              width={200}
              height={200}
              patternUnits="userSpaceOnUse"
            >
              <path d="M100 200V.5M.5 .5H200" fill="none" />
            </pattern>
          </defs>
          <rect fill="url(#e813992c-7d03-4cc4-a2bd-151760b470a0)" width="100%" height="100%" strokeWidth={0} />
      </div>
      <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-start lg:gap-y-10">
        <div className="lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
          <div className="lg:pr-4">
            <div className="lg:max-w-lg">
              <h1 className="mt-2 text-pretty text-4xl font-semibold tracking-tight text-blue-400 sm:text-5xl">
              À propos de nous
              </h1>
              <p className="mt-6 text-xl/8 text-gray-500">
Fondé en 2008, le Centre Medical Namaby est né d'une vision simple mais puissante : offrir des soins médicaux accessibles et de qualité à tous les membres de notre communauté.

Au fil des années, nous avons développé nos services et élargi notre équipe pour devenir un centre médical complet, offrant une gamme étendue de spécialités médicales.
Aujourd'hui, nous sommes fiers de servir plus de 5000 patients et de maintenir notre engagement envers l'excellence médicale et les soins compassionnels
              </p>
            </div>
          </div>
        </div>
        <div className="-ml-12 -mt-12 p-12 lg:sticky lg:top-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:overflow-hidden">
          <img
            alt=""
            src="/public/img/docteur-ethnique-gai-avec-les-bras-croises.jpg"
            className="w-[48rem] max-w-none rounded-xl bg-gray-800 shadow-xl ring-1 ring-white/10 sm:w-[57rem]"
          />
        </div>
        <div className="lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
          <div className="lg:pr-4">
            <div className="max-w-xl text-base/7 text-gray-800 lg:max-w-lg">
              <h2 className="mt-16 text-2xl font-bold tracking-tight text-blue-400">Notre Vision</h2>
              <p className="mt-6">
                Être le centre médical de référence dans la région, reconnu pour l'excellence de nos soins, notre approche humaine et notre contribution à l'amélioration de la santé communautaire.
              </p>
              <h2 className="mt-16 text-2xl font-bold tracking-tight text-blue-400">Nos Valeurs</h2>
              <ul role="list" className="mt-8 space-y-8 text-gray-500">
                <li className="flex gap-x-3">
                  <span>
                    <strong className="font-semibold text-teal-400">Compassion</strong> Nous traitons chaque patient avec empathie et respect
                  </span>
                </li>
                <li className="flex gap-x-3">
                  <span>
                    <strong className="font-semibold text-teal-400">Excellence</strong> Nous visons l'excellence dans tous nos services
                  </span>
                </li>
                <li className="flex gap-x-3">
                  <span>
                    <strong className="font-semibold text-teal-400">Intégrité</strong> Nous agissons avec honnêteté et transparence
                  </span>
                </li>
              </ul>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
