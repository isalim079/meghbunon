export interface Testimonial {
  id: string;
  name: string;
  city: string;
  product: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t-01",
    name: "Farhana Rahman",
    city: "Gulshan, Dhaka",
    product: "Meghla Signature Jamdani",
    quote:
      "The midnight teal colour is even calmer and richer in person. It draped lightly through an entire evening reception without feeling stiff or heavy.",
  },
  {
    id: "t-02",
    name: "Nusrat Jahan",
    city: "Chattogram",
    product: "Nilambari Embroidered Three-Piece",
    quote:
      "Ordered on WhatsApp on Monday and received my parcel in Chattogram by Thursday afternoon. The cotton voile lining makes all the difference in humid weather.",
  },
  {
    id: "t-03",
    name: "Tahmina Chowdhury",
    city: "Dhanmondi, Dhaka",
    product: "Shondhya Jamdani",
    quote:
      "You can tell immediately from the reverse side of the border that the paisley motifs are genuinely hand-woven. Arrived neatly wrapped in a cotton pouch.",
  },
  {
    id: "t-04",
    name: "Samira Karim",
    city: "Sylhet",
    product: "Bela Block-Print Three-Piece",
    quote:
      "Finally a cotton three-piece that looks composed for office presentations without loud prints. The mulmul dupatta is featherlight.",
  },
  {
    id: "t-05",
    name: "Maliha Hossain",
    city: "Uttara, Dhaka",
    product: "Kashful Sheer Muslin",
    quote:
      "Wore Kashful for a daytime wedding and received compliments all morning. Soft ivory with just enough antique gold along the border.",
  },
  {
    id: "t-06",
    name: "Raisa Ahmed",
    city: "Rajshahi",
    product: "Aranya Handloom Linen Set",
    quote:
      "Clean tailoring, accurate M sizing, and the linen-cotton fabric barely creased during a full workday. Already saved two sharees to my wishlist.",
  },
];
