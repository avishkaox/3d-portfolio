import { Canvas } from "@react-three/fiber";
import { HackerRoom } from "../components/HackerRoom";
import { Suspense } from "react";
import CanvasLoader from "../components/CanvasLoader";
import { Leva, useControls } from "leva";
import Traget from "../components/Traget";
import ReactLogo from "../components/ReactLogo";
import Cube from "../components/Cube";
import Rings from "../components/Rings";
import HeroCamera from "../components/HeroCamera";
import Button from "../components/Button";

function Hero() {
  const x = useControls("HackerRoom", {
    rotationX: {
      value: 0.0,
      min: -20,
      max: 10,
    },
    rotationY: {
      value: -3.1,
      min: -20,
      max: 10,
    },
    rotationZ: {
      value: 0.0,
      min: -20,
      max: 10,
    },
    positionX: {
      value: 0.1,
      min: -20,
      max: 10,
    },
    positionY: {
      value: -2.7,
      min: -20,
      max: 10,
    },
    positionZ: {
      value: -4.5,
      min: -20,
      max: 10,
    },
  });
  return (
    <section className="min-h-screen w-full flex flex-col relative">
      <div className="w-full mx-auto flex-col sm:mt-36 mt-20 c-space gap-3">
        <p className="sm:text-3xl text-2xl font-medium text-white text-center font-generalsans">
          Hi, I am Avishka <span className="waving-hand">🫡</span>
        </p>
        <p className="hero_tag text-gray_gradient">
          Building Web Applications
        </p>
      </div>

      <div className="w-full h-full absolute inset-0">
        <Leva />
        <Canvas className="w-full h-full">
          <Suspense fallback={<CanvasLoader />}>
            <perspectiveCamera makeDefault position={[0, 0, 30]} />
            <HeroCamera>
              <HackerRoom
                scale={0.049}
                position={[0.1, -2.7, -4.5]}
                rotation={[0, -3.1, 0]}
                // position={[x.positionX, x.positionY, x.positionZ]}
                // rotation={[x.rotationX, x.rotationY, x.rotationZ]}
              />
            </HeroCamera>
            <group>
              <Traget
                position={[7.9, 2.7, -4.3]}
                rotation={[0.2, -0.7, 0.2]}
                // position={[x.positionX, x.positionY, x.positionZ]}
                // rotation={[x.rotationX, x.rotationY, x.rotationZ]}
              />
              <ReactLogo
                position={[-8.1, 4.1, -4.5]}
                rotation={[0, -3.1, 0]}
                // position={[x.positionX, x.positionY, x.positionZ]}
                // rotation={[x.rotationX, x.rotationY, x.rotationZ]}
                scale={0.9}
              />
              <Cube position={[5.3, -2.1, -4.5]} rotation={[-5.4, -1.7, 1.4]} />
              <Rings
              //  rotation={[x.rotationX, x.rotationY, x.rotationZ]} 
              position={[x.positionX, x.positionY, x.positionZ]}
              // position={[-20.0, -10.2, -15.6]}
               />
            </group>
            <ambientLight intensity={1} />
          </Suspense>
        </Canvas>
      </div>
      <div className="absolute bottom-7 left-0 right-0 w-full z-10 c-space">
        <a href="#contact" className="w-fit">
          <Button name="Lets work together" containerClass="btn sm:w-fit w-full sm:min-w-96" />
        </a>
      </div>
    </section>
  );
}

export default Hero;
