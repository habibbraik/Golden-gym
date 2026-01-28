import { useState, useEffect, useCallback } from "react";
import { IoIosStar } from "react-icons/io";
import { Form } from "react-router-dom";
import FormRow from "./FormRow";
import { toast } from "react-toastify";
const Rating = ({ rating, onRatingChange, id, closeModal4 }) => {
  const [hover, setHover] = useState(0);
  const fetchData = useCallback(async () => {
    try {
      const data = await customFetch.get(`/reviews${id}`);
      return data;
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return error;
    }
  }, [id]);
  useEffect(() => {
    fetchData();
  }, [fetchData]);
  const handleSubmit = () => {
    closeModal4();
    setTimeout(() => {
      window.location.reload();
    }, 3000);
  };
  return (
    <Form method="post" action={`../product/${id}`}>
      <div className="flex space-x-1">
        {[...Array(5)].map((_, index) => {
          const ratingValue = index + 1;
          return (
            <label key={index}>
              <FormRow
                type="radio"
                name="rating"
                defaultValue={ratingValue}
                onClick={() => onRatingChange(ratingValue)}
                className="hidden"
              />
              <IoIosStar
                className={`cursor-pointer text-2xl ${
                  ratingValue <= (hover || rating)
                    ? "text-[#6FC6D3]"
                    : "text-gray-400"
                }`}
                onMouseEnter={() => setHover(ratingValue)}
                onMouseLeave={() => setHover(0)}
              />
            </label>
          );
        })}
      </div>
      <br />
      <br />

      <div className="flex justify-end">
        <button
          onClick={handleSubmit}
          type="submit"
          className="py-2 sm:py-3 px-4 rounded-lg cursor-pointer grid place-items-center  bg-[#6FC6D3] "
        >
          <h1 className="text-black font-bold text-xs sm:text-sm">
            Submit Review
          </h1>
        </button>
      </div>
    </Form>
  );
};

export default Rating;
