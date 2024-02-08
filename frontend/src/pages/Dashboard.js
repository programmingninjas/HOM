import React, { useRef, useState} from 'react';
import { Canvas, useFrame } from 'react-three-fiber';
import {useSelector} from 'react-redux'
import {useNavigate} from 'react-router-dom'
import { useTexture } from "@react-three/drei"
import { toast } from 'react-toastify';

const RotatingBox = () => {
  const boxRef = useRef();
  const texture = useTexture("/homqr.jpeg")

  const [rotationComplete, setRotationComplete] = useState(false);

  // Use the useFrame hook to rotate the box
  useFrame(() => {
    if (!rotationComplete) {
      boxRef.current.rotation.y += 0.005;

      // Check if the rotation is complete (adjust the threshold as needed)
      if (boxRef.current.rotation.y >= Math.PI) {
        setRotationComplete(true);
      }
    }
  });

  return (
    <mesh ref={boxRef}>
      <boxGeometry args={[4, 4, 0.5]} />
      <meshStandardMaterial map={texture} />
    </mesh>
  );
};

function Dashboard() {
  const navigate = useNavigate()
  const {user} = useSelector((state)=>state.auth)
  const onClick = ()=>{
    if (user){
      navigate('/createprofile')  
    }
    else{
      navigate('/login')
      toast.info("First you have to login then you can create a profile.")
    }
  }
  return (<div className="container">
  <div className="d-flex my-5 pt-5 justify-content-evenly flex-wrap"> {/* Added flex-wrap */}
    <div style={{ width: '100%', maxWidth: '400px' }}> {/* Updated width to 100% and added maxWidth */}
      <h1>What is House of Memories?</h1>
      <p>
        Introducing the House of Memories Medallion—a meaningful way for you and your family to immortalize the stories and legacies of your ancestors. Our distinctive House of Memories Medallions feature engraved QR codes, creating an enduring connection to their dedicated profile page on our platform. This ensures that the rich tapestry of their memories, achievements, and cherished photographs remains easily accessible to future generations. Join us in preserving the heritage of your loved ones at the House of Memories.</p>
    </div>
    <div style={{ width: '100%', maxWidth: '400px',height:'50vh' }}> {/* Updated width to 100% and added maxWidth */}
      <Canvas style={{ width: '100%' }}> {/* Added inline style to ensure canvas fills its container */}
        <ambientLight intensity={3} />
        <RotatingBox />
      </Canvas>
    </div>
  </div>
  <div className="d-flex justify-content-center">
    <button className="btn btn-warning btn-lg mb-3" onClick={onClick}>Create Profile</button>
  </div>
</div>

  )
}

export default Dashboard