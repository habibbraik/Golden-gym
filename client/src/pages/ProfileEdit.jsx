import { useEffect, useState } from "react";
import { MdOutlinePhotoCamera, MdModeEditOutline } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { useUserContext } from "../context/userContext";
import {FormRow,Textarea} from '../components'
import customFetch from '../utils/customFetch'
import { toast } from "react-toastify";
import {
  FormRowSelect,
  Loading3,
  PasswordInput,
  Profile,
  Menu,
  Loading,
} from "../components";
import { TEAM_PLAN } from "../utils/constants";
import { Form, useNavigate, useNavigation } from "react-router-dom"; // Import useNavigate

export const action = async ({ request }) => {
  const formData = await request.formData();
  const file = formData.get("avatar");
  if (file && file.size > 500000) {
    toast.error("Image size too large");
    return null;
  }
  try {
    await customFetch.patch("/users/updateUser", formData);
    toast.success("Profile updated successfully");
  } catch (error) {
    toast.error(error?.response?.data?.msg);
  }
  return null;
};

const ProfileEdit = () => {
  const [isHidden, setIsHidden] = useState(true);
  const [hasRedirected, setHasRedirected] = useState(false);
  const navigation=useNavigation()
  const isSubmitting=navigation.state === 'submitting'
  const { user, capitalizeFirstLetter, fetchUser, loading } = useUserContext();

  useEffect(() => {
    fetchUser(); // Fetch user data if user is null or undefined
    if (user && !user.teamPlan) {
      setIsHidden(false);
    }
  }, [user, fetchUser]);

  if (loading) {
    return <Loading3 />; // Render loading indicator while user data is being fetched
  }

  return (

    <div className=" ">
      <div className="bg-[#15151C] min-h-screen h-full">

        <Menu
          title="Edit user Profile"
          profile={<Profile />}
          icon={<FaEdit className="text-white text-xl md:text-3xl" />}
        />
        <div></div>
        <Form method='post' className='form' encType='multipart/form-data'>
          <div className="container   py-4 md:py-8  ">
            <div className="lg:max-w-6xl  flex-col md:flex-row gap-x-0 lg:gap-x-12  md:px-2  flex justify-between w-full py-4">
              <div className="flex w-full lg:w-[50%] ">
                <div className="w-full">
                  <div className="flex gap-x-4 items-center">
                    <div className="avatar">
                      <div className="w-16  md:w-24 rounded-full ring ring-primary ring-offset-base-100 ">
                      {user.avatar ? (
                          <img src={user.avatar} />
                        ) : (
                          <>                        <div className='flex items-center justify-center h-full '> <img  src="/src/images/467402b527e7a73557c8af213a48dd97.jpg" alt="" /></div>

                          </>
                        )}
                      </div>
                      <div className="absolute bottom-0 right-0 cursor-pointer">
                        <div className="h-4 w-4 md:h-6 md:w-6 bg-[#5B53FF] grid place-items-center cursor-pointer rounded-[4px]">
                          <MdOutlinePhotoCamera className="text-white text-xs md:text-base cursor-pointer  " />
                         <div className='absolute bottom-0 opacity-0 cursor-pointer'> <input className='cursor-pointer'  type="file"  id="avatar" name='avatar'  accept='image/*'/>
                        </div></div>
                      </div>

                    </div>
                    <div>
                      <h1 className="text-white text-sm md:text-xl  font-semibold ">
                        {" "}
                        {`${capitalizeFirstLetter(
                          user.name
                        )} ${capitalizeFirstLetter(user.lastName)}`}
                      </h1>
                    </div>
                    {/* +213 789 89 87 65 */}
                  </div>

                  <div>
                    {" "}

                  </div>

                  <div className="py-4 max-w-xs">
                    <label htmlFor="id">
                      <h2 className="text-white  text-sm font-semibold py-3">
                        phone number
                      </h2>
                    </label>
                    <div className="bg-[#0F0F14] flex rounded-lg justify-between  w-full  items-center  ">

                      <FormRow
                        id="id"
                        type="number"
                        name="phoneNumber"
                        defaultValue={user.phoneNumber}
                        className=" focus:outline-none bg-[#0F0F14] text-[#9D9D9D]  w-full rounded-lg  py-3 px-5   placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400]  "
                      />

<div className="p-2">
                        <MdModeEditOutline className="text-white text-xl " />
</div>

                    </div>
                  </div>
                  <div className="py-4 max-w-xs ">
                    <PasswordInput
                      defaultValue={user.password}
                      label="Old password"
                      placeholder="***********"
                    />
                  </div>
                  {/* <div className="py-4 w-full lg:w-[70%]">
                    <PasswordInput
                      label="New password"
                      placeholder="New password"
                    />
                  </div> */}
                </div>
              </div>

              <div className="md:w-[50%] w-full">
                <div className="pb-4 w-full">
                  <label htmlFor="id">
                    <h2 className="text-white  text-sm font-semibold py-3">
                      username
                    </h2>
                  </label>
                  <div className="bg-[#0F0F14] rounded-lg flex items-center w-full justify-between">
                  <FormRow
                      id="id"
                      name='name'
                      type="text"
                      defaultValue={user.name}

                      className="rounded-lg focus:outline-none bg-[#0F0F14] py-3 px-5   w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white "
                    />
                    <div className="p-3">
                      <MdModeEditOutline className="text-white text-xl" />
                    </div>
                  </div>
                </div>
                <div className="py-4">
                  <label htmlFor="description">
                    <h2 className="text-white text-sm font-semibold py-3">
                      About me
                    </h2>
                  </label>
                  <Textarea
                    id="description"
                    type="text"
                    name="description"

                    rows="8"
                    placeholder="about me paragraph like what sport i do and how
many times i train and much i weigh and my height and other stuff"
                    className=" focus:outline-none rounded-lg w-full bg-[#0F0F14] text-white  placeholder:text-[#585858] placeholder:text-[13px] p-3 "
                  />
                </div>
                <div className="w-full">
                  <label htmlFor="id">
                    <h2 className="text-white  text-sm font-semibold py-3">
                      email
                    </h2>
                  </label>
                  <div className="rounded-lg  bg-[#0F0F14] flex items-center w-full justify-between">
                  <FormRow
                      id="id"
                      type="email"
                      name="email"
                      defaultValue={user.email}
                      className="rounded-lg focus:outline-none bg-[#0F0F14] py-3 px-5   w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white "
                    />
                    <div className="p-3">
                      <MdModeEditOutline className="text-white text-xl" />
                    </div>
                  </div>
                </div>

                {isHidden && (
                  <div>
                    {" "}
                    <label htmlFor="id">
                      <h2 className="text-white  text-sm font-semibold py-3">
                        team
                      </h2>
                    </label>
                    <FormRowSelect
                      id="id"
                      type="select"
                      name="teamPlan"
                      list={Object.values(TEAM_PLAN)}
                      defaultValue={user.teamPlan}
                      className="rounded-lg focus:outline-none bg-[#0F0F14] py-3 px-5   w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white "
                    />
                  </div>
                )}

                <br />
                <br />
                <br className="hidden md:block" />
                <div className=" md:py-8 flex justify-end">
                  <div className="py-2   md:py-3 px-5 rounded-md cursor-pointer  bg-[#5B53FF]  flex items-center border-transparent  justify-center w-fit ">
                    <button
                      type="submit"
                      className="text-white text-xs md:text-sm font-bold"
                    disabled={isSubmitting}
                    >
                      {isSubmitting?'isChanging...':'Save Changes'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </Form>
      </div>
    </div>


  );
};

export default ProfileEdit;
