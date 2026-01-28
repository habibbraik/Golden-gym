import dayjs from "dayjs";
import customFetch from "../utils/customFetch";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
const Order = ({ orderItems, address, city, _id }) => {
  console.log(orderItems)
  const updateOrders = async () => {
    try {
      await customFetch.patch(`/orders/${_id}`, { status: "Cancelled" });
      toast.success("Order updated successfully");
      window.location.reload();
      return null;
    } catch (error) {
      toast.error(error?.response?.data?.msg || "An error occurred");
    }
  };

  return (
    <>
      {orderItems.map((singleOrderItem) => {
        // console.log(singleOrderItem)
        const { id, name, subtitle, flavors, sizes, price, createdAt ,image} =
          singleOrderItem;
        return (
          <>
            <div key={id}>
              <div className=" py-4  flex justify-between items-center gap-x-4">
                <div className="flex   items-center gap-x-4">
                  <div className="bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25% border-[#5B53FF] border-[1px]  rounded-xl w-fit flex justify-center items-center">
                    <img className="h-24 rounded-xl " src={image} alt="" />
                  </div>

                  <div className="md:p-4 ">
                    <h2 className="text-xs font-semibold py-2 text-[#5B53FF]">
                      {name}
                      <br />
                      <span className="hidden md:block">{subtitle}</span>
                    </h2>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-xs md:text-sm">
                      {sizes}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-white font-semibold text-xs md:text-sm">
                    {flavors}
                  </p>
                </div>
                <div className="flex item-center justify-center h-full">
                  <h1 className="text-white text-xs md:text-sm font-semibold">
                    {price}DA
                  </h1>
                </div>
                <div className="hidden xs:block">
                  <h1 className="text-white   xs:text-xs md:text-sm  ">
                    {" "}
                    {address}, {dayjs(createdAt).format("MM")} {city}
                  </h1>
                </div>
              </div>
            </div>
          </>
        );
      })}
      <div className="py-2 flex justify-end">
        <Link onClick={updateOrders}>
          <div className="flex py-2 md:py-3 rounded-lg w-fit px-4 md:px-6 justify-center cursor-pointer  items-center bg-[#5B53FF]">
            <h2 className="text-white text-xs    md:text-sm font-semibold ">
              cancel order
            </h2>
          </div>
        </Link>
      </div>
    </>
  );
};

export default Order;
