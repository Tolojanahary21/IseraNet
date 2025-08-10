import React from 'react';
import Container from '../icon/Container.png';
import Group from '../icon/Group.png';

const ModePaiement = () =>{
    return(
        <>
        <div className="flex items-center justify-center px-5">
        <h1 className="text-4xl font-bold" style={{wordSpacing:'0.2rem'}} >Accepter les modes de <span className="text-[#7c0063]">paiement</span> locaux et internationaux</h1>
        </div>

        <div className="flex items-center justify-center p-10">
             <p className="text-gray-700 max-w-3xl mx-auto  text-center" >Offrez a vos client la possibilite de regler leurs paiements en ligne, 
            d'envoyer des demandes de paiement et d'enregistrer les paiements recus en dehors de l'SeraNet.
            </p>
        </div>

                {/*Serv legal*/}
                <div className="flex items-center justify-center bg-[#ffffff] py-10">
                <div className="flex space-x-60 p-2">
                     <div className="bg-[#e0dcfa] rounded-lg shadow-lg text-white flex items-start"> {/* Utilisation de items-start */}
                        <div className="flex-1">
                          <h2 className="text-2xl font-bold  text-black p-10 ">Acceptez les paiements <br /> en ligne</h2>
                            <p className="text-black max-w-lg ml-10">Augmentez vos ventes et votre chiffre <br /> d'affaire avec des paiements <br />
                                 simples,flexibles et diversifiés. <br />Augmentez vos ventes et votre chiffre</p> <br />
     <button className="bg-white text-black hover:bg-black hover:text-white  font-bold py-3 px-1 ml-7
      rounded transition duration-300 ease-in-out transform hover:scale-105 cursor-pointer ">
      Decouvrez nos moyens de paiements
      </button>
                     </div> <img src={Container} className="" /> </div> 

                     <div className="bg-[#e0dcfa] rounded-lg shadow-lg text-white flex items-start px-4 relative overflow-hidden"> {/* Ajout de relative et overflow-hidden */}
                        <div className="flex-1 p-5">
                             <h2 className="text-2xl font-bold text-black">Lien de paiement</h2>
             <p className="text-black max-w-lg mt-2">Créez et partagez des liens pour des paiements rapides et sécurisés.</p>
                     </div>
                             <img src={Group} className="absolute bottom-0 ml-40 h-60" /> {/* Positionnement absolu de l'image */}
                      </div>
                   </div>
              </div>    


              <div className="bg-[#890062]  m-15 rounded-lg shadow-lg flex items-center justify-between">
      {/* Titre et texte */}
      <div className="p-15 m-2">
        <h1 className="text-4xl font-bold max-w-3xl text-white">Pour plus d’informations sur nos offres,
        Veuillez contacter notre service commercial.</h1>
      </div>

      {/* Bouton */}
      <a
        href="#"
        className="bg-white mr-30 px-8 py-4 text-xl text-black rounded-lg font-semibold hover:bg-black hover:text-white transition-colors"
      >
        Contacter l’équipe commerciale
      </a>
    </div>
    <div className="flex items-center justify-center py-10">
        <h1 className="font-bold text-4xl text-[#890062]">FOIRE AUX <span className="text-[#4783c9]">QUESTIONS</span></h1>
        </div>
        </>
    )
}
export default ModePaiement;