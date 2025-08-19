import Globe from "react-globe.gl";
import Button from "../components/Button";
import { useState } from "react";

function About() {

    const [copy , setCopy] = useState(false)

    function handleCopy(){
        navigator.clipboard.writeText(
            'avishka.madushanka123@gmail.com'
        )
        setCopy(true);
        setTimeout(()=>{
            setCopy(false)
        }, 2000)
    }

  return (
    <section className="c-space my-20">
      <div className="grid xl:grid-cols-3 xl:grid-rows-2 md:grid-cols-2 grid-cols-1 gap-5 h-full">
        <div className="col-span-1 xl:row-span-2">
          <div className="grid-container">
            <img
              src="/assets/grid1.png"
              className="w-full sm:h-[276px] h-fir object-contain"
              alt="grid1"
            />
            <div>
              <p className="grid-headtext">Hi im Avishka</p>
              <p className="grid-subtext">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book. It has
                survived not only five centuries
              </p>
            </div>
          </div>
        </div>
        <div className="col-span-1 xl:row-span-2">
          <div className="grid-container">
            <img
              src="/assets/grid2.png"
              alt="grid2"
              className="w-full sm:h-[276px] h-fir object-contain"
            />
            <div className="grid-headtext">Tech Stack</div>
            <div className="grid-subtext">
              I specialized in javascript with a focus on React
            </div>
          </div>
        </div>
        <div className="col-span-1 xl:row-span-2">
          <div className="grid-container">
            <div className="rounded-3xl w-full sm:h-[326px] h-fit flex justify-center items-center">
              <Globe
                height={326}
                width={326}
                backgroundColor="rgba(0,0,0,0)"
                backgroundImageOpacity={0.5}
                showAtmosphere
                showGraticules
                globeImageUrl="//unpkg.com/three-globe@2.44.0/example/img/earth-night.jpg"
                bumpImageUrl="//app.unpkg.com/three-globe@2.44.0/files/example/img/earth-topology.png"
                labelsData={[
                  {
                    lat: 7,
                    lang: 80,
                    color: "white",
                    text: "Im here",
                    size: 50,
                  },
                ]}
              />
            </div>
            <div>
              <p className="grid-headtext">Test words</p>
              <Button name="Contact Me" containerClass="btn w-full" />
            </div>
          </div>
        </div>
        <div className="xl:col-span-2 xl:row-span-2">
          <div className="grid-container">
            <img
              src="/assets/grid3.png"
              alt="grid3"
              className="w-full sm:h-[266px] h-fit object-contain"
            />
            <div>
              <p className="grid-headtext">What i do</p>
              <p className="grid-subtext">
                Coding isnt just my profession - it is my passion
              </p>
            </div>
          </div>
        </div>
        <div className="xl:col-span-1 xl:row-span-2">
            <div className="grid-container">
                <img src="/assets/grid4.png" alt="grid4" className="w-full h-fit object-cover sm:object-top" />
                <div className="space-y-2">
                    <p className="grid-subtext text-center">Contact Me</p>
                    <div className="copy-container" onClick={handleCopy} >
                        <img src={copy ? "/assets/tick.svg" : "/assets/copy.svg" } alt="contact" />
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}

export default About;
