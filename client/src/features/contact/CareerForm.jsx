import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { useViewport } from "../../hooks/useViewport";
import PhoneInput from "react-phone-input-2";
import { submitCareer } from "../../services/forms";
import { isCareerFormFilled, missingCareerFields } from "../../lib/formValidation";
import upIcon from "../../assets/up-loading.png";

const EMPTY = {
  name: "",
  email: "",
  contact: "+91",
  message: "",
  resume: null,
};

const CareerForm = () => {
  const windowWidth = useViewport((w) => w);
  const [careerForm, setCareerForm] = useState(EMPTY);
  const careerFilled = isCareerFormFilled(careerForm);
  // Blocks a second click while a request is still in flight.
  const sendingCareerRef = useRef(false);

  const handleCareerChange = (e) => {
    setCareerForm({ ...careerForm, [e.target.name]: e.target.value });
  };

  // ===== SEND CAREER FORM =====
  const submitCareerForm = async (e) => {
    e.preventDefault();
    if (sendingCareerRef.current) return;

    const missingFields = missingCareerFields(careerForm);

    if (missingFields.length > 0) {
      toast.error(`Please fill: ${missingFields.join(", ")}`);
      return;
    }

    sendingCareerRef.current = true;
    try {
      await submitCareer(careerForm);

      toast.success("Career form submitted successfully!");

      setCareerForm(EMPTY);
    } catch (error) {
      console.error(error);
      toast.error("Error submitting career form!");
    } finally {
      sendingCareerRef.current = false;
    }
  };

  return (
    <>
      <form
        className="w-full flex flex-col gap-[clamp(18px,3vw,28px)] h-auto"
        onSubmit={submitCareerForm}
      >
        <div className="flex flex-col md:flex-row flex-wrap justify-between gap-[clamp(15px,2vw,26px)]">
          <input
            type="text"
            placeholder="Name *"
            name="name"
            value={careerForm.name}
            onChange={handleCareerChange}
            className={`border 
                border-[#989BA1] text-[#818181] bg-transparent p-[clamp(6px,1vw,10px)]
rounded-[clamp(4px,1vw,10px)] w-[100%] md:w-[47%] `}
          />
          <input
            type="email"
            name="email"
            value={careerForm.email}
            onChange={handleCareerChange}
            placeholder="Email Id *"
            className={`border 
                border-[#989BA1] text-[#818181] bg-transparent p-[clamp(6px,1vw,10px)]
rounded-md md:rounded-[10px] w-[100%] sm:w-[47%]  md:w-[47%] 
      h-[40px]
      md:h-[45px]
      lg:h-[47px]
      xl:h-[50px]
      2xl:h-[42px]`}
          />
          <div
            className="w-[100%] sm:w-[47%]  md:w-[47%]
      h-[40px]
      md:h-[45px]
      lg:h-[47px]
      xl:h-[50px]
      2xl:h-[42px]"
          >
            <PhoneInput
              country={"in"} // 🇮🇳 Default to India
              value={careerForm.contact}
              onChange={(value) => {
                setCareerForm({
                  ...careerForm,
                  contact: value,
                });
              }}
              enableSearch={false}
              countryCodeEditable={false}
              placeholder="Contact No. *"
              inputProps={{
                name: "contact",
                required: true,
              }}
              inputStyle={{
                width: "100%",
                background: "transparent",
                border: "1px solid #989BA1",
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
                            ? "44px"
                            : "42px",

                paddingLeft: "50px",
              }}
              buttonStyle={{
                border: "none",
                background: "transparent",
                borderRight: "1px solid #989BA1",
              }}
              dropdownStyle={{
                background: "rgba(16, 24, 32, 0.25)", // transparent with slight tint
                backdropFilter: "blur(6px) saturate(160%)",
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

          <div
            className="relative w-[100%] sm:w-[47%]  md:w-[47%]
      h-[40px]
      md:h-[45px]
      lg:h-[47px]
      xl:h-[50px]
      2xl:h-[42px]"
          >
            <input
              type="file"
              name="resume" // 🔥 REQUIRED
              id="resume"
              accept=".pdf,.doc,.docx"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files[0];
                if (!file) return;
                setCareerForm({ ...careerForm, resume: file });
              }}
            />

            <label
              htmlFor="resume"
              className={`flex items-center gap-2 border 
border-[#989BA1]
bg-transparent p-[clamp(6px,1vw,10px)] rounded-[clamp(4px,1vw,10px)]
w-[100%] 
      `}
              style={{
                minWidth: 0, // ✅ ensures flex text can shrink properly
              }}
            >
              {/* ✅ Text container that won't collapse */}
              <span
                className="truncate !text-[#818181] text-[clamp(0.8rem,2.5vw,1rem)] flex-1 min-w-0 block"
                style={{
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  color: "#818181",
                }}
              >
                {careerForm.resume
                  ? careerForm.resume.name.length > 25
                    ? careerForm.resume.name.slice(0, 25) + "..."
                    : careerForm.resume.name
                  : "Upload Your Resume"}
              </span>

              {/* ✅ Icon stays fixed */}
              <img
                src={upIcon}
                alt="Upload"
                className="flex-shrink-0 h-[2vh] md:h-[1.6vh] lg:h-[1.4vh] xl:h-[2vh] [@media(min-width:2000px)]:h-[2vh]"
              />
            </label>
          </div>
        </div>
        <textarea
          name="message"
          value={careerForm.message}
          onChange={handleCareerChange}
          placeholder="Any Message *"
          className={`border 
              border-[#989BA1]
         text-[#818181] bg-transparent 
p-[clamp(8px,1vw,12px)] rounded-[clamp(6px,1vw,10px)]
w-full h-[clamp(100px,5vh,160px)] resize-none`}
        ></textarea>
        <button
          type="submit"
          className={`${
            careerFilled ? "active-btn" : "rotating-btn"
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
      </form>
    </>
  );
};

export default CareerForm;
