import { useGlobalContext } from "../context/global_context";
import { useState } from "react";
import Rating from "./Rating";
import { IoMdCloseCircleOutline } from "react-icons/io";
const Model4 = ({ id, onReviewSubmitted }) => {
  const [rating, setRating] = useState(0);
  const { isModal4Open, closeModal4 } = useGlobalContext();
  const handleSubmit = () => {
    // Close the modal and call the callback
    closeModal4();
    if (onReviewSubmitted) {
      onReviewSubmitted();
    }
  };
  return (
    <div
      className={isModal4Open ? "modal-overlay show-modal " : "modal-overlay"}
    >
      <div className="modal-container select-none">
        <button className="close-modal-btn" onClick={closeModal4}>
          <IoMdCloseCircleOutline className="text-[#9D9D9D] text-2xl" />
        </button>
        <div className="container mx-auto px-4 sm:px-8 py-12 ">
          <div className="max-w-md sm:max-w-xl lg:max-w-6xl mx-auto  py- flex justify-between p-4">
            <h2 className="text-white font-semibold   text-sm lg:text-xl">
              Write Your Review
            </h2>
          </div>

          <div className="py-4">
            <label htmlFor="description">
              <h4 className="text-white p-2 text-sm sm:text-base ">
                Comment *
              </h4>
            </label>
            <textarea
              id="description"
              name="description"
              rows="2"
              cols="29"
              placeholder="share your comment"
              className="w-full focus:outline-none rounded-lg bg-[#0F0F14] text-white  placeholder:text-[#585858] placeholder:text-[13px] p-3 "
            ></textarea>{" "}
          </div>

          <div>
            <div className="rating-input ">
              <label
                htmlFor="rating"
                className="text-[rgb(111,198,211)] py-4 flex"
              >
                <span className="text-white text-sm sm:text-base ">
                  {" "}
                  Rating *
                </span>
              </label>
              <Rating
                rating={rating}
                onRatingChange={setRating}
                id={id}
                closeModal4={handleSubmit}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Model4;
