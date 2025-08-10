
import React from 'react';

const Follow = () => {
  return (
    <>
    <br />
<div className="min-h-[2vh] bg-[#4783c9] px-20 py-8">

     {/* para 1*/}
  <p className="text-lg text-white mb-4">
    Envie de vous lancer ?
  </p>
  {/* Titre principal */}
  <h1 className="text-5xl font-bold text-white mb-10">
    Pret a nous rejoindre ? </h1>
    {/* para2 */}
    <p className="text-lg text-white ">
   creez un compte pour vous lancer immédiatement, ou contactez-nous afin de concevoir une solution personalisée.
   <br />Commencez des maintenant avec l'SeraNet en vous inscrivant.
  </p>
 

  {/* Bouton CTA */}
  <div className=" m-20 ml-200">
  {/* Bouton */}
  <button className="inline-flex items-center bg-green-600 hover:bg-green-800 transition-colors text-[#4783c9] px-10 py-3 rounded-lg  text-3xl cursor-pointer">
    <a href="">
   Commencez
    <span className="ml-2 font-medium text-4xl relative -top-1">→</span>
    </a>
  </button>
</div>

</div>
</>
  );
};

export default Follow;