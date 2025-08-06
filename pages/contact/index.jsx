import { useForm } from "react-hook-form";
import emailjs from "emailjs-com";
import { BsArrowRight } from "react-icons/bs";

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  
  const onSubmit = async (data) => {
    try {
      const response = await emailjs.send(
        "Service_Id", 
        "Template_Id", 
        data,
        "Public_Key" 
      );

      if (response.status === 200) {
        alert("Message sent successfully!");
        reset(); 
      } else {
        alert("Failed to send message. Try again.");
      }
    } catch (error) {
      console.error("EmailJS Error:", error);
      alert("An error occurred. Please try again.");
    }
  };

  return (
    <div className="h-full bg-primary/10">
      <div className="container mx-auto py-32 text-center lg:text-left flex items-center justify-center h-full">
        <div className="flex flex-col w-full max-w-[700px]">
          <h2 className="h2 text-center mb-4 md:mb-12 mt-8 md:mt-0">
            Let's <span className="text-accent">connect.</span>
          </h2>

          
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="flex gap-6 w-full mx-auto">
             
              <input
                type="text"
                placeholder="Name"
                {...register("name", { required: "Name is required" })}
                className="input"
              />
              {errors.name && <p className="text-red-500">{errors.name.message}</p>}

             
              <input
                type="email"
                placeholder="Email"
                {...register("email", {
                  required: "Email is required",
                  pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
                })}
                className="input"
              />
              {errors.email && <p className="text-red-500">{errors.email.message}</p>}
            </div>

          
            <input
              type="text"
              placeholder="Subject"
              {...register("subject", { required: "Subject is required" })}
              className="input mt-5"
            />
            {errors.subject && <p className="text-red-500">{errors.subject.message}</p>}

            
            <textarea
              placeholder="Message"
              {...register("message", { required: "Message is required" })}
              className="textarea mt-5"
            />
            {errors.message && <p className="text-red-500">{errors.message.message}</p>}

            
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn mt-5 rounded-full border border-white/50 max-w-[170px] px-8 transition-all duration-300 flex items-center justify-center overflow-hidden hover:border-accent group relative"
            >
              <span className="group-hover:-translate-y-[120%] group-hover:opacity-0 transition-all duration-500">
                {isSubmitting ? "Sending..." : "Let's talk"}
              </span>
              <BsArrowRight className="-translate-y-[120%] opacity-0 group-hover:flex group-hover:-translate-y-0 group-hover:opacity-100 transition-all duration-300 absolute text-[22px]" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
