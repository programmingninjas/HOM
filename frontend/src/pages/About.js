import React from 'react';

function About() {
  return (
    <div className='container'>
      <div className="d-flex my-5 pt-5 justify-content-evenly">
        <div style={{ width: '25%' }}>
          <img src="/image.jpeg" style={{ borderRadius: '10%' }} className="img-fluid" alt='brand'/>
        </div>
        <div style={{ width: '45%' }}>
        <h1>Who we are?</h1>
          <p>
            At House of Memories, we are passionate about preserving legacies and honoring the stories of those who came before us.
            Our mission is to provide a unique platform for families to share the memories, accomplishments, and photographs of their ancestors.
            Through our House of Memories Medallions, each engraved with a QR code, we offer a timeless link to personalized profile pages.
            We believe in the power of memories to connect generations, and we are dedicated to creating a space where the past lives on, inspiring and enriching the lives of the present and future.
          </p>
        </div>
      </div>

      <div className="d-flex justify-content-evenly my-5">
      <div style={{ width: '45%' }}><h1>What we do?</h1> <p>
          At House of Memories, we specialize in creating lasting connections to the past.
          Through our innovative House of Memories Medallions, we provide a meaningful platform for individuals and families to preserve the legacies of their ancestors.
          We engrave QR codes onto these unique medallions, each serving as a direct link to a personalized profile page on our platform.
          Here, you can share the rich tapestry of memories, achievements, and cherished photographs, ensuring that the stories of your loved ones endure through time.
          Our commitment is to facilitate the creation of a digital archive that transcends generations, fostering a sense of continuity and appreciation for the lives that have shaped our collective history.
        </p>
        </div>
        <div style={{ width: '25%' }}><img style={{ borderRadius: '10%' }} src="/demo.jpg" className="img-fluid" alt='brand'/></div>
      </div>

      <div className="d-flex justify-content-evenly my-5">
      <div style={{ width: '25%' }}><img src="/image.jpeg" style={{ borderRadius: '10%' }} className="img-fluid mb-3" alt='brand'/></div>
      <div style={{ width: '45%' }}><h1>Why we do it?</h1> <p>
          At House of Memories, we believe in the enduring power of personal narratives. Our mission is to preserve the legacies of loved ones, fostering connections across generations. By engraving QR codes onto our innovative medallions, we embrace technology to create a seamless link between the physical and digital realms. Our commitment is to honor individual stories, celebrate cultural heritage, and create a lasting digital legacy that transcends time. At the heart of it all, we are dedicated to ensuring that every life's unique thread contributes to the rich tapestry of our shared human history.
        </p>
        </div>
      </div>
    </div>
  );
}

export default About;