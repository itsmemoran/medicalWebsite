import React from 'react'

export default function Footer() {
  return (
    <>
    <footer className="footer bg-cyan-900 text-base-content p-10">
  <aside>
    <img src="/public/img/logo/CMNanmabyLogo-removebg-preview.png" alt="Centre Medical Namaby Logo" className="w-32 mb-4"  />
    <p className="text-gray-200">
      Centre Médicale Namaby 
      <br />
      Votre partenaire santé de confiance pour des soins médicaux de qualité.
    </p>
  </aside>
  <nav className='text-gray-200'>
    <h6 className="footer-title">Liens Rapides</h6>
    <a className="link link-hover"> Accueil</a>
    <a className="link link-hover">Services</a>
    <a className="link link-hover">A propos</a>
    <a className="link link-hover">Contact</a>
  </nav>
   <div>
     <div>
     <h6 className="footer-title text-gray-200">Contacts</h6>
          <ul className="space-y-2 text-gray-200">
            <li>Yopougon, Abidjan</li>
            <li>+225 XXX XXX XXX</li>
            <li>contact@centremedicalnamaby.gn</li>
          </ul>
        </div>
    </div>
        <div className="border-t border-gray-600 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Centre Medical Namaby. Tous droits réservés.</p>
        </div>
</footer>

    </>
  )
}
