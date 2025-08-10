import React from 'react';
import ServiceLegal from '../icon/ServiceLegal.png';
import Confiance from '../icon/Confiance.png';
import Paiement from '../icon/Paiement.png';
import Securite from '../icon/Securite.png';



const Fonctionalities = ()=>{
    return(
        <>
        <div className="flex items-center justify-center py-10">
        <h1 className="font-bold text-4xl text-[#890062]">LES FONCTIONALITES DU SERVICE</h1>
        </div>
        {/*Serv legal*/}
    <div className=" flex items-center justify-center bg-[#ffffff] py-3 ">
      <div className="flex space-x-60 p-10 mr-10">
        <div className="bg-white p-10 rounded-lg shadow-lg text-white w-85">
        <img src={ServiceLegal}  className="w-20 rounded-lg shadow-lg" /><br />
          <h2 className="text-2xl font-bold mb-4 text-[#890062]">Service légal</h2>
          <p className="text-[#4783c9] text-lg">Lorem ipsum dolor, sit amet</p> <br />
          <a href="#" className="text-gray-300 text-xl font-bold hover:text-gray-400">En savoir plus &gt;&gt;</a>
        </div>
        {/* Confiance */}
        <div className="bg-white p-10 rounded-lg shadow-lg text-white w-85">
        <img src={Confiance}  className="w-20 rounded-lg shadow-lg" /><br />
          <h2 className="text-2xl font-bold mb-4 text-[#890062]">Confiance</h2>
          <p className="text-[#4783c9] text-lg">Lorem ipsum dolor, sit amet</p> <br />
          <a href="#" className="text-gray-300 text-xl font-bold hover:text-gray-400">En savoir plus &gt;&gt;</a>
        </div>
      </div>
      </div>
{/*Paiement */}
      <div className=" flex items-center justify-center bg-[#ffffff] py-3 ">
      <div className="flex space-x-60 p-10 mr-10">
        <div className="bg-white p-10 rounded-lg shadow-lg text-white w-85">
        <img src={Paiement}  className="w-20 rounded-lg shadow-lg" /><br />
          <h2 className="text-2xl font-bold mb-4 text-[#890062]"> Paiement</h2>
          <p className="text-[#4783c9] text-lg">Lorem ipsum dolor, sit amet</p> <br />
          <a href="#" className="text-gray-300 text-xl font-bold hover:text-gray-400">En savoir plus &gt;&gt;</a>
        </div>
{/* Securite */}
        <div className="bg-white p-10 rounded-lg shadow-lg text-white w-85">
        <img src={Securite}  className="w-20 rounded-lg shadow-lg" /><br />
          <h2 className="text-2xl font-bold mb-4 text-[#890062]">Securité</h2>
          <p className="text-[#4783c9] text-lg">Lorem ipsum dolor, sit amet</p> <br />
          <a href="#" className="text-gray-300 text-xl font-bold hover:text-gray-400">En savoir plus &gt;&gt;</a>
        </div>
      </div>
      </div>
      <div className="flex items-center justify-center p-3">
        <p className="text-lg font-bold text-[#4b85ca]">Des solutions permanentes !</p>
      </div>
   
   

        </>
    )

}
export default Fonctionalities;