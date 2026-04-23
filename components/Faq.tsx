"use client"
import { useState } from "react";

  import { ChevronDown } from "lucide-react";

const Faq = () => {
  const faqData =[{
    question: "Are all listing on Luxehomes verified?",
    answer: "Yes, all listings on Luxehomes are verified to ensure quality and authenticity.",
  },
  {
    question: "Can i book a property viewing online?",
    answer: "Yes, you can book a property viewing online through your account settings.",
  },
  {
    question: "Do you offer  financing or mortgage support?",
    answer: "Yes, we offer financing and mortgage support to help you secure your dream home.",
  },
  {
    question: "Which location do you currently cover?",
    answer: "We currently cover major cities across the country, with new locations added regularly.",
  },
  ]
   const [openIndex, setOpenIndex] = useState<number | null>(null);
    const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  
  return  (<div id="faqs" className="max-w-3xl mx-auto my-16 px-4 w-full">
      <h2 className="text-center text-[#808080] uppercase mb-2 text-sm font-semibold tracking-wider">FAQ</h2>
      <h1 className="text-3xl font-bold text-center mb-6">
        Frequently Asked Questions
      </h1>

      <div className="border border-[#808080] rounded-md font-semibold divide-y">
        {faqData.map((faq, index) => (
          <div key={index}>
            <button
              onClick={() => toggle(index)}
              className="flex justify-between w-full px-6 py-4 text-left  items-center"
            >
              <span className="font-medium">{faq.question}</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform duration-300 ${
                  openIndex === index ? "rotate-180" : ""
                }`}
              />
            </button>
            {openIndex === index && (
              <div className="px-6 py-4 bg-white text-gray-600">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )}
  export default Faq
