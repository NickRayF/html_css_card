function App() {
  return (
    <div className="flex bg-[#f2f2f2]">
      <div className="items-center  m-auto w-[90vw] max-w-96 p-6">
        <img
          className="w-full overflow-hidden rounded-xl"
          src="/src/assets/images/drawers.jpg"
          alt=""
        />

        <p className="text-[14px] leading-[150%]">Learning </p>

        <p className="text-[14px] leading-[150%]">XPublished 21 Dec 2023 </p>

        <p className="text-[24px] leading-[150%]">HTML & CSS foundations </p>

        <p className="text-[16px] leading-[150%]">
          These languages are the backbone of every website, defining structure,
          content, and presentation.
        </p>
        <div className="flex items-center gap-4">
          <img src="/src/assets/images/image-avatar.webp" alt="" className="w-8 rounded-4xl" /> />
          <p className="text-[14px] leading-[150%]">Greg Hooper</p>
        </div>
        <div className="attribution">
          Challenge by{" "}
          <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">
            Frontend Mentor
          </a>
          . Coded by <a href="#">Your Name Here</a>.
        </div>
      </div>
    </div>
  );
}

export default App;
