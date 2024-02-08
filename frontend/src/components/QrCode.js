import { useRef } from 'react'
import QRCode from 'react-qr-code';
import html2canvas from 'html2canvas';

function QrCode({ id,isSmallScreen }) {
  const containerRef = useRef(null);

  const downloadImage = () => {
    const container = containerRef.current;

    html2canvas(container).then((canvas) => {
      const link = document.createElement('a');
      link.href = canvas.toDataURL();
      link.download = 'hom-qr-code.png';
      link.click();
    });
  }

  return (
    <div className='container' style={{ width: `${isSmallScreen?'150px':'200px'}`, aspectRatio:'1/1' }}>
      <div className='d-flex justify-content-end' >
        <div style={{ position: 'relative',height:'100%',width:'100%' }} ref={containerRef}>
          <div className='d-flex justify-content-center align-items-center' style={{width:'100%',height:'90%',position:'absolute',bottom:'0',left:'0'}}>
          <QRCode value={id} bgColor='black' fgColor='white' size={`${isSmallScreen?63:90}`} />
          </div>
          <div style={{zIndex: 1,height:'100%',width:'100%' }}>
            <img style={{height:'100%',width:'100%'}} src="/qrcode.png" alt="Branding" />
          </div>
        </div>
      </div>
      <div className='d-flex justify-content-center'>
      <button className='btn btn-warning mt-3' onClick={downloadImage}>Download QRCode</button>
      </div>
    </div>
  );
}

export default QrCode;