import React from "react";
import "./App.css";

function App() {
  return (
    <div className="bg-white m-0 p-0 App">
      <footer className="bg-white shadow-inner m-0 p-6 sm:p-8 w-full font-bold text-black">
      
             <div className="sm:text-left text-center">
          <h1 className="font-extrabold text-lg sm:text-2xl">
            Get The Education Academy app
          </h1>
          <p className="my-2 font-normal text-slate-600 text-sm sm:text-base">
            We will send you a link, open it on your phone to download the app.
          </p>

                   <div className="flex sm:flex-row flex-col justify-center sm:justify-start items-center gap-3 mt-4 mb-6">
            <input
              placeholder="Email"
              type="email"
              className="flex-1 p-2 border border-gray-400 rounded-md outline-blue-400 w-full sm:w-72"
            />
            <button className="bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded-lg w-full sm:w-auto text-white transition">
              Share App Link
            </button>
          </div>
        </div>

       
        <div className="flex flex-col gap-6 sm:gap-8 mt-4 pt-5 border-gray-300 border-t">
          
        
          <div className="flex sm:flex-row flex-col justify-center sm:justify-start items-center gap-3 sm:gap-6">
            <span className="font-medium text-sm md:text-lg">
              Payment Partners
            </span>
            <div className="flex flex-wrap justify-center items-center gap-4">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
                alt="Amazon Pay"
                className="w-16 h-auto object-contain"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
                alt="MasterCard"
                className="w-12 h-auto object-contain"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"
                alt="PayPal"
                className="w-16 h-auto object-contain"
              />
            </div>
          </div>
                   <div className="flex sm:flex-row flex-col justify-center sm:justify-between items-center gap-3 sm:gap-6">
            <div className="flex sm:flex-row flex-col items-center gap-3 sm:gap-5">
              <span className="font-medium text-sm md:text-lg sm:text-left text-center">
                Get the app with Education Academy
              </span>
              <div className="flex flex-wrap justify-center items-center gap-3">
                <img
                  src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                  alt="Apple Store"
                  className="w-32 h-auto object-contain"
                />
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Google Play"
                  className="w-32 h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
ؤ