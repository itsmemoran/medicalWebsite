import Header from '../Components/Header';
import React, { useState } from "react";

export default function AppointmentPage() {

  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    date: "",
    time: "",
    persons: 1,
    name: "",
    phone: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const nextStep = (e) => {
    e.preventDefault();
    setStep(step + 1);
  };

  const prevStep = (e) => {
    e.preventDefault();
    setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(form);
    } else {
      console.log("Booking data:", form);
    }
    // reset or maybe close widget
  };

  return (
    <>

    <div className="max-w-md mt-52 mx-auto bg-inherit shadow-md rounded p-10">
      {step === 1 && (
        <form onSubmit={nextStep} className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-1">Date</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Heure</label>
            <input
              type="time"
              name="time"
              value={form.time}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Nombre de personnes</label>
            <input
              type="number"
              name="persons"
              min="1"
              value={form.persons}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white rounded py-2 hover:bg-blue-700"
          >
            Suivant
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-1">Nom complet</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Téléphone</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div className="flex justify-between">
            <button
              onClick={prevStep}
              className="px-4 py-2 border rounded hover:bg-gray-100"
            >
              Retour
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Réserver
            </button>
          </div>
        </form>
      )}
    </div>
    </>
)}
