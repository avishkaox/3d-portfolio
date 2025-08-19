import { myProjects } from "../constants";

function Projects() {

    const currentProject = myProjects[0]


  return (
    <section className="c-space my-20">
      <p className="head-text">My Work</p>
      <div className="grid lg:grid-cols-2 grid-cols-1 mt-12 gap-5 w-full">
        <div className="flex flex-col gap-5 relative sm:p-10 py-10 shadow-2xl shadow-black-200">
          <div className="absolute top-0 right-0">
            <img
              src={currentProject.spotlight}
              className="w-full h-96 object-cover rounded-xl"
              alt="asd"
            />
          </div>
          <div
            className="p-3 backdrop-filter backdrop-blur-3xl w-fit rounded-lg"
            style={currentProject.logoStyle}
          >
            <img src={currentProject.logo} className="w-10 h-10 shadow-sm" alt="logo" />
          </div>
          <div className="flex flex-col gap-5 text-white-600 my-5">
            <p className="text-white text-2xl font-semibold animatedText">{currentProject.title}</p>
            <p className="animatedText">{currentProject.desc}</p>
            <p className="animatedText">{currentProject.subdesc}</p>
          </div>
          <div className="flex items-center justify-between flex-wrap gap-5">
            <div className="flex items-center gap-3">
                {currentProject.tags.map((item , index)=>(
                    <div className="tech-logo" key={index}>
                        <img src={item.path} alt={item.name} />
                    </div>
                ))}
            </div>
            <a className="flex items-center gap-2 cursor-pointer text-white-600" target="_blank" href={currentProject.href}>
                <p>Check Live Site</p>
                <img alt="arrow" src="/assets/arrow-up.png" className="w-3 h-3" />
            </a>
          </div>
          <div className="flex items-center justify-between mt-7">

          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
