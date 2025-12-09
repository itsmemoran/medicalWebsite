import React from 'react'
import Header from '../Components/Header';
import Services from '../Components/Services';
import Footer from '../Components/Footer'
import Appointment from '../Components/Appointment';
import { Link } from 'react-router';

export default function ServicePage() {
  return (
    <div>
      <Header/>
      <Services/>
      <div className=" bg-cyan-100">
        
        <div className="p-5 text-center bg-cyan-100 rounded-3">
          
          <div className="container py-5">
            
            <h1 className="text-body-emphasis mb-5 text-red-500">Service d'Urgence</h1>
            <p className="col-lg-8 mx-auto lead text-gray-600">
              En cas d'urgence médicale, notre équipe est disponible pour vous fournir des soins immédiats. N'hésitez pas à nous contacter.
            </p>
            <a href="/contacts">
            <button className="btn btn-error btn-md mt-5" type="button">
                Appeler en Urgence
              </button>
              </a>
              <a href="/contacts">
              <button className="btn btn-outline btn-error btn-md mt-5 ml-5" type="button">
                Nous Localiser
              </button>
              </a>
          </div>
        </div>
      </div>
      

        <div className=" py-4 bg-teal-400 width-full">

          <div className="p-5 mb-4 text-center width-full">
            
            <div className="container-fluid py-5">
              
              <h1 className="display-5 fw-bold mb-5 text-white">Besoin d'une Consultation?</h1>
              <p className="col-md-8 fs-4 text-white">
              Prenez rendez-vous avec nos spécialistes dès aujourd'hui.
              </p>
              <a href="/rendez-vous">
              <button className="btn bg-indigo-400 hover:bg-indigo-800 text-white border-indigo-400 btn-lg mt-5" type="link" href="/rendez-vous">
                Prendre rendez-vous
              </button>
              </a>
            </div>
          </div>
        </div>
      <Footer/>
    </div>
  )
}
