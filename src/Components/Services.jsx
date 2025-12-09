import { FaStethoscope, FaHeartbeat, FaFileMedical, FaEye } from 'react-icons/fa';

const features = [
  {
    name: 'Gynécologie',
    description:
      'Notre équipe de gynécologues expérimentés et de sages-femmes passionnées offre des soins complets et personnalisés.',
    icon: FaStethoscope,
  },
  {
    name: 'Cardiologie',
    description:
      'Notre service de cardiologie met à votre disposition une équipe d’experts cardiologues,  infirmiers spécialisés  qui allient savoir-faire médical et technologies de pointe.',
    icon: FaHeartbeat,
  },
  {
    name: 'Ophtamologie ',
    description:
      'Notre service d’ophtalmologie combine une expertise médicale reconnue et des technologies de pointe.',
    icon: FaEye,
  },
  {
    name: 'Médecin Générale',
    description:
      'Notre service de médecine générale vous offre un point de contact fiable pour tous vos besoins de santé.',
    icon: FaFileMedical,
  },
]

export default function Services() {
  return (
    <div>
          <div className="bg-cyan-100 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <p className="mt-2 text-pretty text-4xl font-semibold tracking-tight text-blue-400 sm:text-5xl lg:text-balance">
            Nos services Principaux
          </p>
          <p className="mt-6 text-lg/8 text-gray-800">
                Nous proposons une gamme complète de services médicaux pour répondre à tous vos besoins de santé.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
            {features.map((feature) => (
              <div key={feature.name} className="relative pl-16">
                <dt className="text-base/7 font-semibold text-teal-400">
                  <div className="absolute left-0 top-0 flex size-10 items-center justify-center rounded-lg bg-indigo-500">
                    <feature.icon aria-hidden="true" className="size-6 text-white" />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-2 text-base/7 text-gray-500">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
    </div>
  )
}
