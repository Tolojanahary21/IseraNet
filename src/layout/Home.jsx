import { useNavigate } from 'react-router-dom';
import frenchFlag from './frenchFlag.svg';

const Home = ({ scrollToExplore }) => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/login'); // redirection vers Log.jsx
  };

  return (
    <>
      <nav className="bg-white shadow-md pb-3">
        <div className="max-w-10xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center ml-30 ">
              <span className="text-3xl font-bold text-[#7c0063] pt-2">
                <a href="#">I’SeraNet</a>
              </span>
            </div>
            <div className="flex items-center space-x-4 mr-10">
              <a href="#" className="text-gray-700 text-lg hover:text-gray-900">
                Comment ça marche ?
              </a>
              <button
                onClick={handleLogin}
                className="text-[#7c0063] text-xl hover:text-gray-900 hover:underline">
                Se connecter
              </button>
              <a href="#"
               className="bg-[#7c0063] text-white text-xl px-4 py-2 rounded-lg hover:bg-pink-900 transition duration-300">
                S’inscrire →
              </a>
              <img src={frenchFlag} alt="Drapeau français" className="w-9 ml-2  " />
            </div>
          </div>
        </div>
      </nav>

      {/* Reste du code inchangé */}
      <div className="min-h-[92vh] bg-[#7c0063] flex items-center justify-center">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Partagez l’abonnement premium <br /> avec un prix intérieur sur <span className="text-[#4e70c9]">l'SeraNet</span>
          </h1>
          <p className="text-lg text-white mb-8">
            Économisez sur vos abonnements en rejoignant la plus grande communauté <br /> de co-abonnement.
          </p>
          <div className="flex items-center justify-center space-x-6">
            <button
              onClick={scrollToExplore}
              className="inline-flex items-center bg-green-600 hover:bg-green-800 transition-colors text-white px-10 py-3 rounded-lg font-medium text-lg cursor-pointer"
            >
              Démarrez
              <span className="ml-2 font-medium text-4xl relative -top-1">→</span>
            </button>

            <button className="inline-flex items-center border-1 border-white hover:bg-white transition-colors text-white hover:text-black px-7 py-4 rounded-lg text-lg cursor-pointer">
              <a href="#" className="hover:text-white-500 text-xl font-medium transition-colors text-sm">
                Vous avez une question ?
              </a>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
