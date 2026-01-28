import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { Model4 } from "../components";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import { Loading, Error, AddToCart, Stars } from "../components";
import SlickCarousel from "../components/SlickCarousel";
import { useGlobalContext } from "../context/global_context";
import { useProductsContext } from "../context/products_context";
import { useUserContext } from "../context/userContext";
import { useGlobalState } from "../context/state";

export const action = async ({ request, params }) => {
  const productId = params.id;
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  data.product = productId;
  try {
    await customFetch.post("/reviews", data);
    toast.success("Review added successfully");
    return null;
  } catch (error) {
    toast.error(error?.response?.data?.msg);
    return error;
  }
};
const SingleProductPage = () => {
  const { user } = useUserContext();
  const { state } = useGlobalState();
  const [showInfo, setShowInfo] = useState(false);
  const [showInfo1, setShowInfo1] = useState(false);
  const [showInfo2, setShowInfo2] = useState(false);
  const [showInfo3, setShowInfo3] = useState(false);
  const [mainFlavor, setMainFlavor] = useState("Strawberry");
  const [mainSizes, setMainSizes] = useState("1kg");
  const [refreshKey, setRefreshKey] = useState(0);

  const { id } = useParams();
  const navigate = useNavigate();
  const {
    single_product_loading: loading,
    single_product_error: error,
    single_product: {
      Supplemts: product,
      KickboxingEquipment: productKickboxing,
    },
    fetchSingleProduct,
  } = useProductsContext();
  const { openModal4 } = useGlobalContext();
  useEffect(() => {
    const fetchProduct = async () => {
      console.log("Fetching product:", id);
      await fetchSingleProduct(`${id}`);
    };
    fetchProduct();
  }, [id, fetchSingleProduct, refreshKey]);

  useEffect(() => {
    if (error) {
      setTimeout(() => {
        navigate("/");
      }, 3000);
    }
    // eslint-disable-next-line
  }, [error]);

  if (loading) {
    return <Loading />;
  }

  let currentProduct = state ? product : productKickboxing;


  if (!currentProduct || !currentProduct.flavors) {
    return <div>Product data is not available</div>;
  }

  // Destructure the product properties
  const {
    name,
    price,
    description,
    ingredients,
    directions,
    flavors,
    sizes,
    warnings,
    inventory,
    offer,
    averageRating,
    subtitle,
    numOfReviews,
    stars,
    image,
    reviews,
    allRating,
    category,
  } = currentProduct;

  const newProduct = {
    id,
    name,
    price,
    description,
    ingredients,
    directions,
    flavors: mainFlavor,
    image: image,
    sizes: mainSizes,
    warnings,
    inventory,
    offer,
    subtitle,
    stars,
    reviews,
    category,
  };
  const totalReviews = numOfReviews || 1;

  return (
    <div className="h-screen">
      <Model4
        id={id}
        onReviewSubmitted={() => setRefreshKey((prev) => prev + 1)}
      />
      <div className="bg-black pt-[2rem] md:pt-[5.8rem]">
        <div className="container  ">
          <div className="  max-w-full  sm:max-w-xl lg:max-w-6xl mx-auto md:max-w-6xl  select-none  py-8">
            <div className="flex flex-col md:flex-row w-full gap-x-8">
              <div className="md:w-[calc(90%/2)] block ">
                <div className="h-fit">
                  <div className="bg-gradient-to-br   from-[#525252] from-36%  to-[#000000] border-[1px] border-[#6FC6D3]  to-25% p-4 h-full w-full rounded-xl  flex justify-center items-center ">
                    {state ? (
                      <img
                        className="w-full h-72 md:h-auto"
                        src={image}
                        alt=""
                      />
                    ) : (
                      <img
                        className="w-full  h-72 md:h-auto "
                        src={image}
                        alt=""
                      />
                    )}
                  </div>
                </div>
                <div className="md:py-16 md:px-4 mt-4 md:mt-0 ">
                  <Link
                    className="bg-[#6FC6D3] hidden  cursor-pointer py-2 px-4 md:py-3 md:px-4 w-fit rounded-xl md:flex justify-center items-center"
                    onClick={(e) => {
                      e.preventDefault();
                      openModal4();
                    }}
                  >
                    <div className="flex items-center justify-center gap-x-4">
                      <FaStar className="text-md text-black" />
                      <h1 className="flex items-center font-bold text-black  text-sm font-custom3 ">
                        Write Your Review
                      </h1>
                    </div>
                  </Link>
                  <h4 className="text-white mt-4 md:mt-0 text-xl  md:text-2xl font-semibold md:py-12 font-custom">
                    Customer reviews({numOfReviews}):
                  </h4>
                  <div className="flex flex-row items-center justify-between">
                    <h3 className="text-white text-3xl lg:text-[36px]  font-custom3 font-semibold">
                      {averageRating % 1 !== 0
                        ? averageRating.toFixed(1)
                        : averageRating}
                    </h3>
                    <div className="flex flex-col justify-center items-center gap-y-4">
                      {allRating.map(({ rating, count }) => (
                        <div key={rating} className="flex items-center gap-x-4">
                          <h2 className="text-white font-custom3">{rating}</h2>
                          <progress
                            className="progress progress-accent w-56"
                            value={(count / totalReviews) * 100}
                            max="100"
                          ></progress>
                          <h2 className="text-white font-custom3">{count}</h2>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Link
                    className="bg-[#6FC6D3]  md:hidden cursor-pointer py-2 px-4 md:py-3 md:px-4 w-fit rounded-xl flex justify-center items-center"
                    onClick={(e) => {
                      e.preventDefault();
                      openModal4();
                    }}
                  >
                    <div className="flex items-center justify-center gap-x-4">
                      <FaStar className="text-md text-black" />
                      <h1 className="flex items-center font-bold text-black  text-sm font-custom3 ">
                        Write Your Review
                      </h1>
                    </div>
                  </Link>
                </div>
              </div>

              <div className="md:w-[calc(90%/2)] ">
                <section className="w-full">
                  <h2 className="text-[#6FC6D3] text-xl tracking-tighter max-w-xs mt-4 md:mt-0 lg:text-3xl md:max-w-md font-custom3">
                    {name}
                    {subtitle}
                  </h2>

                  <div>
                    <Stars
                      stars={stars}
                      reviews={reviews}
                      averageRating={averageRating}
                    />
                  </div>
                  <h5 className="text-2xl lg:text-3xl font-bold text-white  font-custom3">
                    {price} DA
                  </h5>
                  {user?.role === "userpro" ? (
                    <h3 className="text-xs py-3 text-white">{offer}</h3>
                  ) : (
                    ""
                  )}
                  <p className="text-[#6FC6D3] py-4">
                    <span className="text-white font-semibold mr-4">
                      Available :{" "}
                    </span>
                    {inventory > 0 ? "In stock" : "out of stock"}
                  </p>
                  <p className="text-[#6FC6D3] py-4 flex">
                    <span className="text-white font-semibold mr-4">
                      Category:
                    </span>
                    {category}
                  </p>

                  <div className="flex items-center py-4 gap-x-8 lg:gap-x-10">
                    <p className="text-white font-semibold text-lg">Flavor:</p>
                    <div className="flex justify-between gap-x-3">
                      {flavors.map((flavor, index) => {
                        return (
                          <button
                            key={index}
                            className={`py-3  px-4   lg:px-8 text-black rounded-lg   bg-[#F1F1F1]  '${
                              mainFlavor === flavor
                                ? "bg-white border-2 border-[#00A6BF]"
                                : ""
                            }`}
                            onClick={() => setMainFlavor(flavor)}
                          >
                            <h2 className="text-xs md:text-sm lg:text-base">
                              {flavor}
                            </h2>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center py-4 gap-x-8 lg:gap-x-10">
                    <span className="text-white font-semibold  text-lg">
                      Size:
                    </span>
                    <div className="flex justify-between gap-x-4">
                      {sizes.map((size, index) => {
                        return (
                          <button
                            key={index}
                            className={`py-3  px-6 lg:px-8 text-black rounded-lg bg-[#F1F1F1] text-sm lg:text-base  '${
                              mainSizes === size
                                ? " bg-white border-2 border-[#00A6BF]"
                                : ""
                            }`}
                            onClick={() => setMainSizes(size)}
                          >
                            <h2 className="text-sm md:text-base">{size}</h2>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="py-8  ">
                    {" "}
                    {inventory > 0 && <AddToCart product={newProduct} />}
                  </div>
                  <div className="border-[#FFFFFF] border-t-[1px] py-4 border-b-[1px]">
                    <button
                      className="flex items-center justify-between w-full"
                      onClick={() => setShowInfo(!showInfo)}
                    >
                      <p className="text-[#6FC6D3] font-semibold text-xl md:text-2xl lg:text-3xl font-custom">
                        Description:
                      </p>{" "}
                      {showInfo ? (
                        <AiOutlineMinus className="text-[#6FC6D3] text-2xl md:text-3xl" />
                      ) : (
                        <AiOutlinePlus className="text-[#6FC6D3] text-2xl md:text-3xl" />
                      )}
                    </button>
                    {showInfo && (
                      <p className="text-sm md:text-md text-white  py-4 font-custom3">
                        {description}
                      </p>
                    )}
                  </div>
                  <div className="border-[#FFFFFF] border-t-[1px] py-4 border-b-[1px]">
                    <button
                      className="flex items-center justify-between w-full"
                      onClick={() => setShowInfo1(!showInfo1)}
                    >
                      <p className="text-[#6FC6D3] font-semibold text-xl md:text-2xl lg:text-3xl font-custom">
                        ingredients:
                      </p>{" "}
                      {showInfo1 ? (
                        <AiOutlineMinus className="text-[#6FC6D3] text-2xl md:text-3xl" />
                      ) : (
                        <AiOutlinePlus className="text-[#6FC6D3] text-2xl md:text-3xl" />
                      )}
                    </button>
                    {showInfo1 && (
                      <p className="text-sm md:text-md text-white py-4 font-custom3">
                        {ingredients}
                      </p>
                    )}
                  </div>
                  <div className="border-[#FFFFFF] border-t-[1px] py-4 border-b-[1px]">
                    <button
                      className="flex items-center justify-between w-full"
                      onClick={() => setShowInfo2(!showInfo2)}
                    >
                      <p className="text-[#6FC6D3] font-semibold text-xl md:text-2xl lg:text-3xl font-custom">
                        Directions:
                      </p>{" "}
                      {showInfo2 ? (
                        <AiOutlineMinus className="text-[#6FC6D3] text-2xl  md:text-3xl" />
                      ) : (
                        <AiOutlinePlus className="text-[#6FC6D3] text-2xl md:text-3xl" />
                      )}
                    </button>
                    {showInfo2 && (
                      <p className="text-sm md:text-md text-white  py-4 font-custom3">
                        {directions}
                      </p>
                    )}
                  </div>
                  <div className="border-[#FFFFFF] border-t-[1px] py-4 border-b-[1px]">
                    <button
                      className="flex items-center justify-between w-full"
                      onClick={() => setShowInfo3(!showInfo3)}
                    >
                      <p className="text-[#6FC6D3] font-semibold text-xl md:text-2xl lg:text-3xl font-custom">
                        Warnings:
                      </p>{" "}
                      {showInfo3 ? (
                        <AiOutlineMinus className="text-[#6FC6D3] text-2xl md:text-3xl" />
                      ) : (
                        <AiOutlinePlus className="text-[#6FC6D3] text-2xl md:text-3xl" />
                      )}
                    </button>
                    {showInfo3 && (
                      <p className="text-sm md:text-md text-white py-4 font-custom3">
                        {warnings}
                      </p>
                    )}
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-full    lg:max-w-7xl lg:mx-auto   select-none  container md:mx-0 py-8">
          <div className="lg:px-12">
            <h4 className="text-white font-semibold text-xl md:text-2xl font-custom">
              Related products
            </h4>
            <div>
              <SlickCarousel category={category} />
            </div>
          </div>
        </div>
      </div>
      {/* <Footer2/> */}
    </div>
  );
};

export default SingleProductPage;
