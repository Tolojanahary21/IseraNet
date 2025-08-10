import React, { useState } from 'react';
import bgImage from '../icon/bgImage.png'
const Log= () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);



  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Gérer la soumission du formulaire ici
    console.log('Email:', email);
    console.log('Password:', password);
    console.log('Remember Me:', rememberMe);
  };

  return (
    <div
    className="min-h-screen flex flex-col items-center justify-center bg-cover bg-center"
    style={{ backgroundImage: `url(${bgImage})` }}
  >
      {/* Titre en haut de la page*/}
      <div className="text-center mb-15">
  <h1 class="text-6xl font-bold text-[#8b0064] cursor-default">I’SeraNet</h1>
  <h2 className="text-3xl mt-4 font-semibold text-gray-800 cursor-default">Connexion</h2>
</div>

      {/* Formulaire pour le login */}
      <div className="bg-white p-15 rounded-lg border border-[rgba(255, 234, 234, 0.96)] shadow-[0_0_0_7px_rgba(255, 234, 234, 0.96)] w-full max-w-md">
                <div class="text-center">
                   <h2 class="text-xl font-medium text-gray-800">Connectez-vous à votre compte</h2>
              </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4 mt-3" >
            <label className="block text-sm font-medium mb-2" htmlFor="email">
              Adresse e-mail
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-1 py-1 border rounded-lg"
              placeholder="Entrez votre adresse e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-6">
      <label className="block text-sm font-medium mb-2" htmlFor="password">
        Mot de passe
      </label>
      <div className="relative">
        <input
          type={showPassword ? 'text' : 'password'}
          id="password"
          className="w-full px-3 py-2 border rounded-lg pr-10" // Ajoutez `pr-10` pour éviter que le texte ne chevauche l'icône
          placeholder="Entrez votre mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button
          type="button"
          className="absolute inset-y-0 right-0 px-3 flex items-center text-sm leading-5 focus:outline-none cursor-pointer"
          onClick={togglePasswordVisibility}
        >
          {showPassword ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-gray-500"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
              <path
                fillRule="evenodd"
                d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                clipRule="evenodd"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-gray-500"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z"
                clipRule="evenodd"
              />
              <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.064 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
            </svg>
          )}
        </button>
      </div>
    </div>

          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="rememberMe"
                className="h-4 w-4 text-black-600 border-gray-300 rounded cursor-pointer"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <label htmlFor="rememberMe" className="ml-2 text-sm hover:text-black-500 cursor-pointer">
                Se souvenir de moi 
              </label>
            </div>
            <a href="#" className="font-bold text-[#7c0063] hover:underline">
              Mot de passe oublié ?
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-[#7c0063] text-white py-2 rounded-lg hover:bg-pink-900 cursor-pointer"
        
          >
           Connexion
            
          </button>
        </form>

        <p className="text-left mt-4">
          Vous découvrez l’SeraNet ?{' '}
          <a href="#" className="text-[#7c0063] font-bold hover:underline">
            Créer un compte
          </a>
        </p>

        <p className="text-center mt-4 text-sm text-gray-600">Besoin d’aide ?</p>
      </div>
    </div>
  );
};

export default Log;