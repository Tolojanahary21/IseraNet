import React from 'react';
import frenchFlag from './frenchFlag.svg';

const Footer = () => {
  return (
    <>
    <div className="bg-gray-800 text-white p-8">
      <div className="container mx-auto">
        <h1 className="text-2xl font-bold mb-4">I’SeraNet</h1>
         <img src={frenchFlag} alt="Drapeau français" className="w-9 ml-2  " />
        <div className=" ml-50 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <ul className="space-y-2">
              <li>A PROPOS</li>
              <li>Centre d’aide</li>
              <li>Blog</li>
              <li>Espace presse</li>
              <li>Facturation</li>
              <li>Paiement en ligne</li>
            </ul>
          </div>
          <div>
            <h2 className="font-bold mb-2">LEGAL</h2>
            <ul className="space-y-2">
              <li>Nos conditions générales</li>
              <li>Politique de confidentialité</li>
              <li>Mentions légales</li>
              <li>Politique de cookies</li>
            </ul>
          </div>
          <div>
            <h2 className="font-bold mb-2">SERVICE CLIENT</h2>
            <ul className="space-y-2">
              <li>Du lundi au vendredi de 8h à 18h</li>
              <li>Nous contacter</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="text-White text-sm p-4">
      <hr className="border-gray-300 my-5" /> {/* Ligne horizontale */}
      © 2024 Tsaroslav, Tous droits réservés.
    </div>
    </div>

   
    </>
  );
};

export default Footer;