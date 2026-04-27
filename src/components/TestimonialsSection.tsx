import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";
import { motion } from "motion/react";

const testimonials = [
  {
    text: "Absolute professionals. They solved a slab leak at 9 PM on a Tuesday when others wouldn't even pick up. Cleaner and faster than I expected.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150",
    name: "Robert M.",
    role: "Sebring Homeowner",
  },
  {
    text: "Implementing a full repipe was smooth and quick. The crew was respectful of our home and the financing options made it effortless for us.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    name: "Sarah G.",
    role: "Lake Placid Resident",
  },
  {
    text: "The local support is exceptional. They guided us through a major bathroom remodel and provided ongoing maintenance tips. Satisfaction guaranteed.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    name: "David K.",
    role: "Avon Park Property Manager",
  },
  {
    text: "Their seamless 24/7 service saved our restaurant during a main line backup. Highly recommend for any business needing reliable plumbing.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    name: "Omar R.",
    role: "Commercial Client",
  },
  {
    text: "Robust quality and upfront pricing. No surprises on the bill, making the whole process significantly more efficient than previous experiences.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150",
    name: "Linda P.",
    role: "Sebring Resident",
  },
  {
    text: "The response time exceeded expectations. They arrived in 30 minutes for a burst pipe and prevented thousands in water damage.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
    name: "Aliza K.",
    role: "Local Business Owner",
  },
  {
    text: "Our home's water pressure is perfect now. User-friendly scheduling and excellent follow-up after the job was done.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150",
    name: "Farhan S.",
    role: "Wauchula Homeowner",
  },
  {
    text: "They delivered a faucet upgrade that looks amazing. Understood our design needs and enhanced our bathroom significantly.",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=150",
    name: "Sana S.",
    role: "Homeowner",
  },
  {
    text: "The drain cleaning service was thorough and professional. Our kitchen sink has never drained better. Boosting our home efficiency!",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150",
    name: "Hassan A.",
    role: "Sebring Resident",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export const Testimonials = () => {
  return (
    <section id="reviews" className="bg-gray-50 py-24 relative overflow-hidden">
      <div className="container z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[640px] mx-auto mb-16"
        >
          <div className="flex justify-center mb-6">
            <div className="border-2 border-orange/20 py-2 px-6 rounded-full bg-white font-black text-xs uppercase tracking-widest text-navy">
              Testimonials
            </div>
          </div>

          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-navy text-center uppercase leading-none">
            What our neighbors say
          </h2>
          <p className="text-center mt-6 text-gray-600 font-medium text-lg">
            Join 323+ satisfied families in Central Florida who trust us with their homes.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={25} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={35} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={30} />
        </div>
      </div>
    </section>
  );
};
