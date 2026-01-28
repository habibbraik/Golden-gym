import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { IoStarSharp } from "react-icons/io5";
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import { useProductsContext } from '../context/products_context'
import { useGlobalState } from '../context/state';
import { useState,useEffect } from 'react';
const SlickCarousel = ({category}) => {
  const [num,setNum ]=useState(4)

  useEffect(() => {
    const mediaQueryMd = window.matchMedia('(min-width: 768px) and (max-width: 1024px)');
    const mediaQueryLg = window.matchMedia('(min-width: 1025px)');

    const handleMediaChange = () => {
      if (mediaQueryLg.matches) {
        setNum(4);
      } else if (mediaQueryMd.matches) {
        setNum(3);
      } else {
        setNum(1);
      }
    };

    mediaQueryMd.addEventListener('change', handleMediaChange);
    mediaQueryLg.addEventListener('change', handleMediaChange);

    // Set initial state
    handleMediaChange();

    return () => {
      mediaQueryMd.removeEventListener('change', handleMediaChange);
      mediaQueryLg.removeEventListener('change', handleMediaChange);
    };
  }, []);
  useEffect(() => {
    const mediaQueryMd = window.matchMedia('(min-width: 768px) and (max-width: 1024px)');
    const mediaQueryLg = window.matchMedia('(min-width: 1025px)');

    const handleMediaChange = () => {
      if (mediaQueryLg.matches) {
        setNum(4);
      } else if (mediaQueryMd.matches) {
        setNum(2);
      } else {
        setNum(1);
      }
    };

    mediaQueryMd.addEventListener('change', handleMediaChange);
    mediaQueryLg.addEventListener('change', handleMediaChange);

    // Set initial state
    handleMediaChange();

    return () => {
      mediaQueryMd.removeEventListener('change', handleMediaChange);
      mediaQueryLg.removeEventListener('change', handleMediaChange);
    };
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 900,
    slidesToShow: num,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1000,
    pauseOnHover: true,
  };
  const {
    productsSupplemts:Products,
    productsKickboxing,
} = useProductsContext()
const{state}=useGlobalState()
const currentProducts = state ? Products : productsKickboxing;

// Filter and slice the products based on category
const filteredProducts = currentProducts.filter(product => product.category === category).slice(0, 5);

  return (

    <section className='slick-container container px-0  xl:px-12 '   >
      <Slider {...settings}>
    {filteredProducts.filter(product => product.category === category).slice(0, 5).map((product) => {
          const {_id,name,price,averageRating,subtitle,image } = product;
          return (
            <article key={_id} className=''>
                <div className="flex flex-col mx-auto w-max ">
                <div>
                  <Link to={`/product/${_id}`}>
                  <div className=" w-full   bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-xl  flex justify-center items-center ">

             {state?(<img className="w-full " src={image} alt=""  />):(<img  className='w-full' src={image} alt="" />)}
              </div>
              </Link>
              </div>
              <div>
              <h5 className="text-[#6FC6D3] text-lg font-semibold font-custom3">{name}</h5>
              <p className="text-[#B5B5B5] py-1 text-xs font-bold font-custom3">{subtitle}</p>
              <h4 className="text-white text-lg font-semibold font-custom3">{price} DA</h4>
              <div className="flex">
            <div className="flex items-center">  <IoStarSharp className="text-[#6FC6D3]" /> <IoStarSharp className="text-[#6FC6D3]"  /> <IoStarSharp className="text-[#6FC6D3]"  /> <IoStarSharp className="text-[#6FC6D3] h-[15px] w-[15px]"  /> <IoStarSharp className="text-[#6FC6D3]"  /> </div><h3 className="text-white px-3 font-custom3">({averageRating})</h3>
              </div>
              </div>
            </div>
            </article>
          );

        })}

      </Slider>

    </section>
  );
};

export default SlickCarousel;
