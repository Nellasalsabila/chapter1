import Image from "next/image";

export default function Home() {
  return (
    <div>
      {/* header */}
      <div className="hidden md:block font-size-2xl text-center">
        <nav className="w-full px-7 py-5 flex justify-between">
          <h1 className="text-lg font-semibold text-white-900">BAALE </h1>
          <h1 className="flex space-x-6 text-sm text-black-700">
            <a href="#" className="hover:text-gray-900 transition">
              Home
            </a>
            <a href="#" className="hover:text-gray-900 transition">
              About
            </a>
            <a href="#" className="hover:text-gray-900 transition">
              Services
            </a>
            <a href="#" className="hover:text-gray-900 transition">
              Portofolio
            </a>
            <a href="#" className="hover:text-gray-900 transition">
              Contact
            </a>
          </h1>
        </nav>
      </div>
      {/* end header */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-20">
        <div className="max-w-lg">
          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            <span className="text-black">Iqbaal Ramadhan</span>
          </h1>
          <p className="text-black-400 text-2xl mb-5">Web |</p>
          <p className="text-black-300 mb-5">
            Iqbaal Dhiafakhri Ramadhan, juga dikenal dengan mononim sebagai
            BAALE lahir 28 Desember 1999 adalah seorang pemeran, penyanyi, dan
            produser film berkebangsaan Indonesia. Iqbaal mulai berkarier
            sebagai aktor dengan berperan sebagai Trapani di drama musikal
            Laskar Pelangi pada tahun 2010 hingga 2011.
          </p>
          <button className=" border-red-400 text-orange-400 px-5 py-2 rounded hover:bg-orange-300 hover:text-red-900 transition-colors">
            <a href="#" className="hover:text-gray-900 transition">
              Contact Us
            </a>
          </button>
        </div>
        <div className="md:w-1/3 flex justify-between px-10 py-2">
          <img
            src="iqbaal.png"
            alt="iqbaal"
            className="w-75 h-75 rounded-full object-cover border-3 border-black-500"
          />
        </div>
      </section>
      {/* About */}
      <section className="px-10 py-20 bg-#ffdfb7 flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center space-x-4 mt-5 ml-30">
          <Image
            src="/iqbaal.png"
            alt="profile"
            width={400}
            height={400}
            className="rounded-full border-2 border-black"
          />
        </div>
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold mb-4">
            Iqbaal Dhiafakhri Ramadhan ? yes I am{" "}
          </h2>
          <p className="text-black-300 mb-6">
            Iqbaal mengawali kariernya dengan berperan sebagai Trapani dalam
            drama musikal Musikal Laskar Pelangi yang dipentaskan pada tahun
            2010 hingga 2011. Setelah itu, ia menerima tawaran untuk menjadi
            model dalam video klip singel grup musik The Rain yang berjudul
            "Bermain dengan Hatiku" dan mendapat peran sebagai Rusdi dalam film
            layar lebar perdananya, 5 Elang pada tahun 2011.
          </p>
          <ul className="space-y-2 mb-6">
            <li>✔ Manis</li>
            <li>✔ Ganteng</li>
            <li>✔ Kaya</li>
            <li>✔ Multitalent</li>
          </ul>
          <button className=" border-red-400 text-orange-400 px-5 py-2 rounded hover:bg-orange-300 hover:text-red-900  transition-colors">
            <a href="#" className="hover:text-gray-900 transition">
              Cv Download
            </a>
          </button>
        </div>
      </section>
      {/* Footer */}
      <footer className=" container bg-#ffdfb7 border-3 order-black-300 px-10 py-12 grid md:grid-cols-3 gap-8 text-black-300 justify-center items-center mx-auto">
        <div>
          <h3 className="text-lg font-semibold mb-3 text-black">CONTACT NOW</h3>
          <p className="hover:text-yellow-400 transition">Baale@gmail.com</p>
          <p className="hover:text-yellow-400 transition">+123456789</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-3 text-black">ADDRESS</h3>
          <p>Hati akuww</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-3 text-black">
            SOCIAL MEDIA
          </h3>
          <div className="flex space-x-4">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="https://x.com/iqbaaler"
              aria-label="Twitter"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-blue-400 hover:text-blue-600 transition"
              >
                <path d="M22.46 6c-.77.35-1.6.59-2.47.7a4.3 4.3 0 0 0 1.88-2.37 8.59 8.59 0 0 1-2.72 1.04A4.28 4.28 0 0 0 12 9.75c0 .34.04.67.1.98A12.13 12.13 0 0 1 3.15 5.6a4.28 4.28 0 0 0 1.32 5.71c-.7-.02-1.36-.21-1.93-.53v.05a4.28 4.28 0 0 0 3.43 4.19c-.33.09-.68.14-1.04.14-.25 0-.49-.02-.72-.07a4.29 4.29 0 0 0 4 2.97A8.6 8.6 0 0 1 2 19.54a12.13 12.13 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.39-.01-.58A8.72 8.72 0 0 0 24 4.59a8.5 8.5 0 0 1-2.54.7z" />
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-blue-600 hover:text-blue-800 transition"
              >
                <path d="M22.675 0h-21.35C.6 0 0 .6 0 1.326v21.348C0 23.4.6 24 1.326 24h11.495v-9.294H9.692v-3.622h3.129V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.4 24 24 23.4 24 22.674V1.326C24 .6 23.4 0 22.675 0" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="https://www.instagram.com/iqbaal.e/?hl=en"
              aria-label="Instagram"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-pink-500 hover:text-pink-700 transition"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.975.975 1.246 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.975.975-2.242 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.975-.975-1.246-2.242-1.308-3.608C2.175 15.797 2.163 15.417 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.975-.975 2.242-1.246 3.608-1.308C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.771.131 4.659.392 3.678 1.373c-.981.981-1.242 2.093-1.301 3.374C2.013 5.668 2 6.077 2 9.335v5.33c0 3.258.013 3.667.072 4.947.059 1.281.32 2.393 1.301 3.374.981.981 2.093 1.242 3.374 1.301 1.28.059 1.689.072 4.947.072s3.667-.013 4.947-.072c1.281-.059 2.393-.32 3.374-1.301.981-.981 1.242-2.093 1.301-3.374.059-1.28.072-1.689.072-4.947v-5.33c0-3.258-.013-3.667-.072-4.947-.059-1.281-.32-2.393-1.301-3.374-.981-.981-2.093-1.242-3.374-1.301C15.668.013 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
      {/* our */}
      <section className="flex flex-col md:flex-row items-center justify-center px-10 py-10">
        <div className="max-w-lg">
          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            <span className="text-black">Our Service</span>
          </h1>
        </div>
      </section>
      <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <div className="bg-#e8e5e1 p-6 rounded-lg shadow-lg flex flex-col justify-center items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="60"
            height="60"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="mx-auto mb-4 text-gray-700"
          >
            <rect x="3" y="5" width="18" height="12" rx="2" />
            <rect x="8" y="19" width="8" height="2" rx="1" />
            <rect x="11" y="17" width="2" height="2" rx="1" />
          </svg>
          <h2 className="text-xl font-semibold mb-3 ">Web & Mobile Apps</h2>
          <p className="text-black-300 mb-4 flex flex-col justify-center items-center text-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit
            quidem, magni pariatur nostrum libero veniam repellat aspernatur
          </p>
        </div>
        <div className="bg-#e8e5e1 p-6 rounded-lg shadow-lg flex flex-col justify-center items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="60"
            height="60"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="mx-auto mb-4 text-gray-700"
          >
            <path d="M4 4h16v2H4V4zm2 4h12v2H6V8zm-2 4h16v2H4v-2zm2 4h12v2H6v-2zm-2 4h16v2H4v-2z" />
          </svg>
          <h2 className="text-xl font-semibold mb-3">Web & Mobile Apps</h2>
          <p className="text-black-300 mb-4 flex flex-col justify-center items-center text-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur
            nostrum error illo quas tempore, quo quis id, temporibus maiores!
          </p>
        </div>
        <div className="bg-#e8e5e1 p-6 rounded-lg shadow-lg flex flex-col justify-center items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="60"
            height="60"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="mx-auto mb-4 text-gray-700"
          >
            <rect x="3" y="13" width="3" height="8" rx="1" />
            <rect x="8" y="9" width="3" height="12" rx="1" />
            <rect x="13" y="5" width="3" height="16" rx="1" />
            <rect x="18" y="17" width="3" height="4" rx="1" />
          </svg>
          <h2 className="text-xl font-semibold mb-3">SEO Marketing</h2>
          <p className="text-black-300 mb-4 flex flex-col justify-center items-center text-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam labore
            ut eos omnis, quae vitae architecto magni sit ea rem
          </p>
        </div>
      </div>
      {/* our store */}
      <section className="flex flex-col md:flex-row items-start justify-between px-10 py-20 bg-#ffdfb7 text-black rounded-xl">
        {/* Left content */}
        <div className="max-w-lg mb-10 md:mb-0">
          <h1 className="text-sm md:text-md mb-3 uppercase text-orange-400 font-semibold">
            OUR STORY
          </h1>
          <p className="text-3xl md:text-4xl mb-2 font-extrabold">
            Some History of My Life,
          </p>
          <p className="text-3xl md:text-4xl mb-5 font-extrabold">
            1980 - 2019
          </p>
          <p className="text-black-300 mb-5">
            Iqbaal Dhiafakhri Ramadhan, juga dikenal dengan mononim sebagai
            BAALE
          </p>

          <div className="flex items-center space-x-4 mt-6">
            <Image
              src="/iqbaal.png"
              alt="profile"
              width={70}
              height={70}
              className="rounded-full border-2 border-black"
            />
            <div>
              <h4 className="text-orange-400 font-bold">Date Of Birth</h4>
              <p className="text-black">28 Desember 1999</p>
            </div>
          </div>
        </div>

        {/* content */}
        <div className="md:w-1/2 space-y-6">
          <div>
            <h3 className="text-lg font-bold">1980</h3>
            <p className="text-black text-sm">Lorem ipsum dolor sit amet.</p>
          </div>
          <div>
            <h3 className="text-lg font-bold">2000</h3>
            <p className="text-black text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold">2010</h3>
            <p className="text-black text-sm">
              Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold">2015</h3>
            <p className="text-blacktext-sm">
              Elusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold">2019</h3>
            <p className="text-black text-sm">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco.
            </p>
          </div>

          <button className="mt-8 border-red-400 text-orange-400 px-5 py-2 rounded hover:bg-orange-300 hover:text-red-900  transition">
            <a href="#" className="hover:text-gray-900 transition">
              Cv Download
            </a>
          </button>
        </div>
      </section>
      {/* Newsletter */}
      <section className="bg-pink-100 py-10 px-6 flex justify-center items-center ml-40 mr-40 rounded-xl ">
        <div className="max-w-3xl w-full flex flex-col md:flex-row items-center justify-between space-y-10 md:space-y-0 md:space-x-10">
          <h2 className="text-2xl font-bold text-black">Newsletter</h2>
          <div className="flex w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full md:w-80 px-4 py-2 rounded-l-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400 text-black"
            />
            <button className="bg--400 hover:bg-pink-500 text-black font-semibold px-6 py-2 rounded-r-md transition">
              <a href="#" className="hover:text-gray-900 transition">
                Subscribe
              </a>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
