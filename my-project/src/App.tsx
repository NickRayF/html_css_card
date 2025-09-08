import pict from "./assets/images/pict.svg";

function App() {
  return (
    <div className="flex bg-[#F4D04E] w-full h-screen items-center justify-center">
      <div className="border-black solid border-[1.5px] rounded-2xl shadow-[8px_8px_0_0_rgb(0,0,0)] w-[90vw] max-w-96 p-6 bg-white">
        <img className="w-full rounded-xl" src={pict} alt="" />
        <div className="mt-6 spa text-gray-950">
          <div className="font-[800] w-20.5 h-7.25 bg-[#F4D04E] flex items-center justify-center rounded-md">
            <p className=" text-[14px] leading-[150%]">Learning </p>
          </div>
          <div className="mt-3">
            <p className="font-[500] text-[14px] leading-[150%]">
              XPublished 21 Dec 2023{" "}
            </p>
          </div>
          <div className="mt-3">
            <p className="sm:text-[24px] hover:text-[#F4D04E] font-[800] text-[20px] leading-[150%]">
              HTML & CSS foundations
            </p>
          </div>
          <div className="mt-3">
            <p className="sm:text-[16px] text-gray-500 font-[500] text-[14px] leading-[150%]">
              These languages are the backbone of every website, defining
              structure, content, and presentation.
            </p>
          </div>
          <div className="flex items-center gap-3 mt-6">
            <img
              src="/src/assets/images/image-avatar.webp"
              alt=""
              className="w-8 rounded-4xl"
            />
            <p className="font-[800] text-[14px] leading-[150%]">Greg Hooper</p>
          </div>
        </div>
        <div className="attribution absolute bottom-10 left-1/2 -translate-x-1/2">
          Challenge by{" "}
          <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">
            Frontend Mentor
          </a>
          . Coded by <a href="https://github.com/NickRayF/html_css_card">NickRayF</a>.
        </div>
      </div>
    </div>
  );
}

export default App;
