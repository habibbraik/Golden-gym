import { FeedBack } from "../components";
const FeedBacks = () => {
  return (
    <div>
      <div className="container py-4  md:p-4">
        <div className="max-w-full sm:max-w-xl lg:max-w-6xl  lg:px-2 flex justify-between py-4">
          <div className="flex flex-col w-full gap-y-4 ">
            <FeedBack />
            <FeedBack />
            <FeedBack />
            <FeedBack />
            <FeedBack />
            <FeedBack />
            <FeedBack />
            <FeedBack />
            <FeedBack />
            <FeedBack />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedBacks;
