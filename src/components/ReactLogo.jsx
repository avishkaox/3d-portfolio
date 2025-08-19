import { useGLTF } from "@react-three/drei";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

function ReactLogo(props) {
  const reactLogoRef = useRef();
  const { nodes, materials } = useGLTF("/models/react_logo.glb");

  useGSAP(() => {
    gsap.to(reactLogoRef.current.rotation, {
        z:reactLogoRef.current.rotation.z + 0.5,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
    })
  });

  return (
    <group {...props} dispose={null}>
      <group scale={0.01}>
        <mesh
          ref={reactLogoRef}
          castShadow
          receiveShadow
          geometry={nodes["React-Logo_Material002_0"].geometry}
          material={materials["Material.002"]}
          position={[0, 7.935, 18.102]}
          rotation={[0, 0, -Math.PI / 2]}
          scale={[39.166, 39.166, 52.734]}
        />
      </group>
    </group>
  );
}

useGLTF.preload("/react_logo.glb");

export default ReactLogo;
