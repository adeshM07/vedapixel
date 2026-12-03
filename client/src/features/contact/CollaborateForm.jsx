import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { useViewport } from "../../hooks/useViewport";
import PhoneInput from "react-phone-input-2";
import { submitCollaborate } from "../../services/forms";
import { isContactFormFilled, missingContactFields } from "../../lib/formValidation";

const EMPTY = {
  name: "",
  company: "",
  email: "",
  contact: "+91",
  idea: "",
};

const CollaborateForm = () => {
  const windowWidth = useViewport((w) => w);
  const [collabForm, setCollabForm] = useState(EMPTY);
  const collabFilled = isContactFormFilled(collabForm);
  // Blocks a second click while a request is still in flight.
  const sendingCollabRef = useRef(false);

  const handleCollabChange = (e) => {
    setCollabForm({ ...collabForm, [e.target.name]: e.target.value });
  };

  // ===== SEND COLLABORATE FORM =====
  const submitCollabForm = async () => {
    if (sendingCollabRef.current) return;

    const missingFields = missingContactFields(collabForm);

    if (missingFields.length > 0) {
      toast.error(`Please fill: ${missingFields.join(", ")}`, {
        duration: 3000,
      });
      return;
    }

    sendingCollabRef.current = true;
    try {
      await submitCollaborate(collabForm);

      toast.success("Collaborate form submitted successfully!");

      setCollabForm(EMPTY);
    } catch (error) {
      console.error(error);
      toast.error("Error submitting collaborate form!");
    } finally {
      sendingCollabRef.current = false;
    }
  };

  return (
    <>
      <form
        className="w-full flex flex-col gap-[clamp(18px,3vw,28px)] h-auto"
        onSubmit={(e) => e.preventDefault()}
      >
        <div
          className="flex flex-col md:flex-row flex-wrap justify-between  2xl:gap-x-[1.4rem]
    xl:gap-x-[1.2rem]
    gap-y-[1rem]"
        >
          <input
            type="text"
            name="name"
            value={collabForm.name}
            onChange={handleCollabChange}
            placeholder="Name *"
            className={`border  text-[#818181] bg-transparent p-[clamp(6px,1vw,10px)]
rounded-[clamp(4px,1vw,10px)] [@media(min-width:1280px)_and_(max-width:1281px)]:w-[48%]
      [@media(min-width:1280px)_and_(max-width:1281px)]:h-[50px]
      w-[100%] sm:w-[47%]  md:w-[48%] 
      h-[40px]
      md:h-[45px]
      lg:h-[47px]
      xl:h-[50px]
      2xl:h-[42px]`}
          />
          <input
            type="text"
            placeholder="Company Name "
            name="company"
            value={collabForm.company}
            onChange={handleCollabChange}
            className="border border-[#989BA1] text-[#818181] bg-transparent 
                       p-[clamp(6px,1vw,10px)] rounded-[clamp(4px,1vw,10px)]
                        [@media(min-width:1280px)_and_(max-width:1281px)]:w-[48%]
      [@media(min-width:1280px)_and_(max-width:1281px)]:h-[50px]
      w-[100%] sm:w-[47%]  md:w-[48%] 
      h-[40px]
      md:h-[45px]
      lg:h-[47px]
      xl:h-[50px]
      2xl:h-[42px]"
          />
          <div
            className={`[@media(min-width:1280px)_and_(max-width:1281px)]:w-[48%]
      [@media(min-width:1280px)_and_(max-width:1281px)]:h-[50px]
      w-[100%] sm:w-[47%]  md:w-[48%] 
      h-[40px]
      md:h-[45px]
      lg:h-[47px]
      xl:h-[50px]
      2xl:h-[42px]  
             border border-[#989BA1] rounded-md md:rounded-[10px]
            `}
          >
            <PhoneInput
              country={"in"} // 🇮🇳 Default country
              value={collabForm.contact}
              onChange={(value) => {
                setCollabForm({
                  ...collabForm,
                  contact: value,
                });
              }}
              inputProps={{
                name: "contact",
                required: true,
              }}
              enableSearch={false} // ❌ hide search bar
              countryCodeEditable={false}
              placeholder="Enter contact number"
              inputStyle={{
                width: "100%",
                background: "transparent",
                border: "none",
                borderRadius: windowWidth <= 500 ? "0px" : "10px",

                color: "#818181",
                fontSize: "clamp(0.8rem, 1vw, 1rem)",
                height:
                  windowWidth <= 400
                    ? "39px"
                    : windowWidth < 640
                      ? "39px"
                      : windowWidth <= 1024
                        ? "39px"
                        : windowWidth <= 1280
                          ? "47px"
                          : windowWidth <= 1560
                            ? "41px"
                            : "42px",
                paddingLeft: "50px",
              }}
              buttonStyle={{
                border: "none",
                background: "transparent",
                borderRight: "1px solid #989BA1",
              }}
              dropdownStyle={{
                background: "rgba(16, 24, 32, 0.25)", // 🌫 transparent with slight tint
                backdropFilter: "blur(6px) saturate(160%)", // 💎 subtle blur
                WebkitBackdropFilter: "blur(6px) saturate(160%)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "10px",
                color: "#E4E3E3",
                boxShadow: "0 4px 18px rgba(0, 0, 0, 0.3)",
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                zIndex: 9999,
              }}
            />
          </div>
          <input
            type="email"
            name="email"
            value={collabForm.email}
            onChange={handleCollabChange}
            placeholder="Email Id *"
            className={`border 
                border-[#989BA1] text-[#818181] bg-transparent p-[clamp(6px,1vw,10px)]
rounded-[clamp(4px,1vw,10px)] [@media(min-width:1280px)_and_(max-width:1281px)]:w-[48%]
      [@media(min-width:1280px)_and_(max-width:1281px)]:h-[50px]
      w-[100%] sm:w-[47%]  md:w-[48%] 
      h-[40px]
      md:h-[45px]
      lg:h-[47px]
      xl:h-[50px]
      2xl:h-[42px]`}
          />
        </div>

        <textarea
          name="idea"
          value={collabForm.idea}
          onChange={handleCollabChange}
          className={`border border-[#989BA1] text-[#818181] bg-transparent 
p-[clamp(8px,1vw,12px)] rounded-[clamp(6px,1vw,10px)]
w-[full] h-[clamp(100px,5vh,160px)] resize-none`}
          placeholder="Project Idea *"
        ></textarea>
      </form>

      <button
        type="button"
        onClick={submitCollabForm}
        className={`${
          collabFilled ? "active-btn" : "rotating-btn"
        } border border-[#B1A2DF] rounded-[8px] text-white font-medium 
w-[clamp(200px,60vw,300px)] h-[clamp(40px,5vh,60px)] 
md:h-[clamp(40px,3vh,60px)] 2xl:h-[clamp(40px,5vh,60px)] 
md:w-[clamp(200px,30vw,300px)] 2xl:w-[clamp(500px,60vw,300px)]
mx-auto mt-[clamp(10px,2vw,20px)] 
hover:bg-[#B1A2DF]/10 transition 
text-[clamp(0.9rem,1.5vw,1.3rem)]`}
      >
        Submit
      </button>
    </>
  );
};

export default CollaborateForm;
