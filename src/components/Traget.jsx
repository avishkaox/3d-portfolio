import { useGLTF } from "@react-three/drei";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

function Traget(props) {
  const targRef = useRef();
  const { scene } = useGLTF(
    "https://vazxmixjsiawhamofees.supabase.co/storage/v1/object/public/models/target-stand/model.gltf"
  );
  useGSAP(() => {
    gsap.to(targRef.current.position, {
      y: targRef.current.position.y + 0.5,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
    });
  });
  return (
    <mesh {...props} ref={targRef}>
      <primitive object={scene} />
    </mesh>
  );
}

export default Traget;
