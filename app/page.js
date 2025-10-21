export default function Home() {
  return (
    <>
      <header className="antialiased">
        <div className="bg-[#2A2929] text-center font-bold text-[1.5rem] py-2 px-2 text-white">
          Nothing But The Truth®
        </div>
        <div className="bg-[#F3F3F3] flex justify-end gap-5 py-1 px-5">
          <div className="text-[#0C6FC1] font-bold">Search Expertise</div>
          <a className="text-[#0C6FC1] font-bold" href="#">
            (800) 555-5422
          </a>
        </div>

        <div className="flex justify-between gap-5 py-8 px-5 items-center">
          <div className="max-w-[262px]">
            <img className="w-full" src="/forensis-logo.png" alt="1" />
          </div>

          <nav>
            <ul className="flex justify-between gap-2 text">
              <li>
                <a href="#">Browse Discipline</a>
              </li>
              <li>
                <a href="#">How It Works</a>
              </li>
              <li>
                <a href="#">Resources</a>
              </li>
              <li>
                <a href="#">About Us</a>
              </li>
            </ul>
          </nav>

          <button className="bg-[#0C6FC1] text-white py-2 px-4 rounded uppercase font-semibold py-2.5 px-7">
            Request an Expert
          </button>
        </div>
      </header>

      <main>
        {/** BreadCrumbs */}
        <div></div>
        {/** Hero Header */}

        {/** Basic Content */}

        {/** Expertise Grid */}
      </main>
    </>
  );
}
