import { FeedBack } from "../components";
const FeedBacksUser = () => {
  return (
    <div>
      <div className="container md:mx-auto py-4 md:p-4 min-h-screen">
        <div className="max-w-full  lg:max-w-6xl  md:mx-auto lg:px-2 flex justify-between py-4">
          <div className="grid grid-cols-1 gap-y-4 w-full">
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
export default FeedBacksUser;
