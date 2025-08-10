import React from 'react';


const Explore = () => {
    return(
        <>
    <div className="p-3 pt-10 min-h-full">
       <h1 className="text-xl font-bold mb-4 text-center text-blue-500">Une diversité d’abonnements pour tous vos besoins</h1>
       <p className="text-4xl font-bold mb-6 text-center">Explorez les <span className="text-[#7c0063]"> abonnements </span>  à partager</p>

       <div className="mb-6 text-center">
         <input
          type="text" 
          placeholder="Rechercher..."
          className=" w-140  p-2 border border-gray-400 rounded-lg"
         />
      </div>

  <div className=" flex justify-center items-center p-4">
      <button className="bg-blue-500 hover:bg-blue-700 text-white 
      font-bold py-3 px-7 rounded transition duration-300 ease-in-out transform hover:scale-105 cursor-pointer">
      TOUTES LES CATÉGORIES
    </button>
    <button className="bg-gray-200 hover:bg-blue-700 hover:text-white text-[#9eb6e4] ml-10
      font-bold py-3 px-7 rounded transition duration-300 ease-in-out transform hover:scale-105 cursor-pointer">
      SVOD
    </button>
    <button className="bg-gray-200 hover:bg-blue-700 hover:text-white text-[#9eb6e4] ml-10
      font-bold py-3 px-7 rounded transition duration-300 ease-in-out transform hover:scale-105 cursor-pointer">
      MUSIC
    </button>
    <button className="bg-gray-200 hover:bg-blue-700 hover:text-white text-[#9eb6e4] ml-10
      font-bold py-3 px-7 rounded transition duration-300 ease-in-out transform hover:scale-105 cursor-pointer">
      PROXY
    </button>
    <button className="bg-gray-200 hover:bg-blue-700 hover:text-white text-[#9eb6e4] ml-10
      font-bold py-3 px-7 rounded transition duration-300 ease-in-out transform hover:scale-105 cursor-pointer">
      SECURITE
    </button> 
    <button className="bg-gray-200 hover:bg-blue-700 hover:text-white text-[#9eb6e4] ml-10
      font-bold py-3 px-7 rounded transition duration-300 ease-in-out transform hover:scale-105 cursor-pointer">
      EDUCATION 
    </button> 
    <button className="bg-gray-200 hover:bg-blue-700 hover:text-white text-[#9eb6e4] ml-10
      font-bold py-3 px-7 rounded transition duration-300 ease-in-out transform hover:scale-105 cursor-pointer">
      LOGICIEL
    </button> 
  </div>
{/*premier section*/}
  <div className="flex space-x-8 p-29">
      {/* SVOD Section */}
      <div className="bg-gray-100 px-8 py-10 rounded-lg shadow-md flex-1 ">
        <h1 className="text-6xl font-bold text-[#890062] mb-4  "> <a href="">SVOD</a></h1>
        <p className="text-[#5d96ff] mb-4  max-w-md">
        Accédez aux meilleures plateformes de streaming vidéo et profitez d’un large choix de films et séries en illimité.
        </p>
        <ul className="list-disc list-inside space-y-2">
          <li className="text-blue-500 font-bold">Disney+</li>
          <li className="text-blue-500 font-bold">Crunchyroll</li>
          <li className="text-blue-500 font-bold">Canals+</li>
          <li className="text-blue-500 font-bold">Netflix</li>
          <li className="text-blue-500 font-bold">Anime Sama</li>
          <li className="text-blue-500 font-bold">....</li>
        </ul>
      </div>
       {/* MUSIC Section */}
       <div className="bg-gray-100 px-8 py-10  rounded-lg shadow-md flex-1 ">
        <h1 className="text-6xl font-bold text-[#890062] mb-4 ">MUSIC</h1>
        <p className="text-[#5d96ff] mb-2">
        Écoutez vos artistes préférés sans interruption avec
         des abonnements à des services de streaming musical de qualité.
        </p>
        <ul className="list-disc list-inside space-y-2">
          <li className="text-blue-500 font-bold">Spotify</li>
          <li className="text-blue-500 font-bold">Deezer</li>
          <li className="text-blue-500 font-bold">Youtube Premium</li>
          <li className="text-blue-500 font-bold">Moozik</li>
          <li className="text-blue-500 font-bold">....</li>
        </ul>
      </div>
       {/* EDUCATION Section */}
       <div className="bg-gray-100 px-8 py-10  rounded-lg shadow-md flex-1 ">
        <h1 className="text-6xl font-bold text-[#890062] mb-4 ">EDUCATION</h1>
        <p className="text-[#5d96ff] mb-2">
        Apprenez et développez vos compétences grâce à des plateformes 
          éducatives offrant des cours en ligne variés.
        </p>
        <ul className="list-disc list-inside space-y-2">
          <li className="text-blue-500 font-bold">Duolingo</li>
          <li className="text-blue-500 font-bold">Simply</li>
          <li className="text-blue-500 font-bold">ElephorM</li>
          <li className="text-blue-500 font-bold">Coursera</li>
          <li className="text-blue-500 font-bold">Udemy</li>
        </ul>
      </div>
    </div>
    {/*second section*/}
  <div className="flex space-x-10  p-30 pt-2">
      {/* SECURITE Section */}
      <div className="bg-gray-100 px-8 py-10  rounded-lg shadow-md flex-1 ">
        <h1 className="text-6xl font-bold text-[#890062] mb-4 ">SECURITE</h1>
        <p className="text-[#5d96ff] mb-2 max-w-md">
        Accédez aux meilleures plateformes de streaming vidéo et profitez d’un large choix de films et séries en illimité.
        </p>
        <ul className="list-disc list-inside space-y-2">
          <li className="text-blue-500 font-bold">NordVPN</li>
          <li className="text-blue-500 font-bold">CyberGHOST</li>
          <li className="text-blue-500 font-bold">ProtonVPN</li>
          <li className="text-blue-500 font-bold">BitDefender</li>
          <li className="text-blue-500 font-bold">Avast</li>
          <li className="text-blue-500 font-bold">Kaspersky....</li>
        </ul>
      </div>
       {/* LOGICIEL Section */}
       <div className="bg-gray-100 px-8 py-10  rounded-lg shadow-md flex-1 ">
        <h1 className="text-6xl font-bold text-[#890062] mb-4 ">LOGICIEL</h1>
        <p className="text-[#5d96ff] mb-2">
        Bénéficiez d'outils professionnels et créatifs à des prix réactifs à des prix réduits,
        avec des abonnements pour vos logiciels préférés.
           </p>
        <ul className="list-disc list-inside space-y-2">
          <li className="text-blue-500 font-bold">Microsoft 365</li>
          <li className="text-blue-500 font-bold">Canva</li>
          <li className="text-blue-500 font-bold">Antidote</li>
          <li className="text-blue-500 font-bold">Gemini</li>
          <li className="text-blue-500 font-bold">ChatGPT</li>
          <li className="text-blue-500 font-bold">....</li>
        </ul>
      </div>
       {/* PROXY Section */}
       <div className="bg-gray-100 px-8 py-10  rounded-lg shadow-md flex-1 ">
        <h1 className="text-6xl font-bold text-[#890062] mb-4 ">PROXY</h1>
        <p className="text-[#5d96ff] mb-2">
        Apprenez et développez vos compétences grâce à des plateformes 
          éducatives offrant des cours en ligne variés.
        </p>
        <ul className="list-disc list-inside space-y-2">
          <li className="text-blue-500 font-bold">Duolingo</li>
          <li className="text-blue-500 font-bold">Simply</li>
          <li className="text-blue-500 font-bold">ElephorM</li>
          <li className="text-blue-500 font-bold">Coursera</li>
          <li className="text-blue-500 font-bold">Udemy</li>
        </ul>
      </div>
    </div>
    <div className="flex items-center justify-center py-4">
    <button className="bg-[#890062] hover:bg-blue-700 text-white 
      font-bold py-3 px-7 rounded transition duration-300 ease-in-out transform hover:scale-105 cursor-pointer ">
      Voir plus de catégorie
    </button>
    
    </div>

</div>
  

     
        </>
    )
}
export default Explore;