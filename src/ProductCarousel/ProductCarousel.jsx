import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

function ProductCarousel() {
  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 1,         // One large banner at a time, matching your layout
    slidesToScroll: 1,
    autoplay: true,
    speed: 1000,
    
    
  };

  return (
    <div className="slider-container" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '2rem' }}>
      <Slider {...settings}>
       
        <div>
          <img
            src="/Electronics.jpeg"
            alt="Electronics"
            height="500px"
            width="100%"
            style={{
              objectFit: 'cover',
              objectPosition: 'center',
              display: 'block',
              margin: '0 auto'
            }}
          />
        </div>
        <div>
          <img
            src="/Beauty.jpeg"
            alt="Beauty"
            height="500px"
            width="100%"
            style={{
              objectFit: 'cover',
              objectPosition: 'center',
              display: 'block',
              margin: '0 auto'
            }}
          />
        </div>
        <div>
          <img
            src="/home.jpeg"
            alt="Home"
            height="500px"
            width="100%"
            style={{
              objectFit: 'cover',
              objectPosition: 'center',
              display: 'block',
              margin: '0 auto'
            }}
          />
        </div>
      </Slider>
    </div>
  );
}

export default ProductCarousel;
