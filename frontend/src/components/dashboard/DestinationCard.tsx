import React from "react";
import { useNavigate } from "react-router-dom";
import Badge from "../ui/Badge";
import { Waves, Leaf, Sun, Navigation } from "lucide-react";

interface Destination {
  city: string;
  state: string;
  tag: "Budget" | "Mid-range" | "Luxury";
  blurb: string;
  imageUrl: string;
  icon: React.ReactNode;
}

// Indian destinations with real Unsplash photos
export const RECOMMENDED_DESTINATIONS: Destination[] = [
  {
    city: "Goa",
    state: "Goa",
    tag: "Budget",
    blurb: "Sun-drenched beaches, Portuguese churches, fresh seafood, and vibrant nightlife.",
    imageUrl: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=480&q=85&auto=format&fit=crop",
    icon: <Waves className="w-5 h-5 text-white" />,
  },
  {
    city: "Kerala",
    state: "Kerala",
    tag: "Luxury",
    blurb: "God's Own Country — serene backwaters, Ayurveda retreats, and lush hill stations.",
    imageUrl: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=480&q=85&auto=format&fit=crop",
    icon: <Leaf className="w-5 h-5 text-white" />,
  },
  {
    city: "Udaipur",
    state: "Rajasthan",
    tag: "Luxury",
    blurb: "The City of Lakes — floating palaces, romantic sunsets, and Rajputana grandeur.",
    imageUrl: "https://images.unsplash.com/photo-1548013146-72479768bada?w=480&q=85&auto=format&fit=crop",
    icon: <Waves className="w-5 h-5 text-white" />,
  },
  {
    city: "Rishikesh",
    state: "Uttarakhand",
    tag: "Budget",
    blurb: "Yoga capital of the world — river rafting, bungee jumping, and Ganga aarti.",
    imageUrl: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=480&q=85&auto=format&fit=crop",
    icon: <Sun className="w-5 h-5 text-white" />,
  },
  {
    city: "Mumbai",
    state: "Maharashtra",
    tag: "Mid-range",
    blurb: "The City of Dreams — Gateway of India, Marine Drive, street food, and Bollywood.",
    imageUrl: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=480&q=85&auto=format&fit=crop",
    icon: <Navigation className="w-5 h-5 text-white" />,
  },
];

const TAG_VARIANT: Record<Destination["tag"], "budget" | "midrange" | "luxury"> = {
  Budget: "budget",
  "Mid-range": "midrange",
  Luxury: "luxury",
};

const DestinationCard: React.FC<{ destination: Destination }> = ({ destination }) => {
  const navigate = useNavigate();

  return (
    <div className="w-60 shrink-0 bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group">
      {/* City photo */}
      <div className="relative h-36 overflow-hidden">
        <img
          src={destination.imageUrl}
          alt={`${destination.city}, ${destination.state}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            const target = e.currentTarget;
            target.style.display = "none";
            target.parentElement!.style.background = "linear-gradient(135deg, #7c3aed, #6d28d9)";
          }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        {/* Icon badge */}
        <div className="absolute top-2.5 left-3 drop-shadow bg-black/20 p-1.5 rounded-full backdrop-blur-sm border border-white/20">
          {destination.icon}
        </div>

        {/* Budget tag */}
        <div className="absolute top-2.5 right-2.5">
          <Badge label={destination.tag} variant={TAG_VARIANT[destination.tag]} size="xs" />
        </div>

        {/* City name on image */}
        <div className="absolute bottom-2.5 left-3">
          <p className="text-white font-bold text-base drop-shadow leading-tight">{destination.city}</p>
          <p className="text-white/75 text-xs">{destination.state}, India</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-slate-500 leading-relaxed mb-3 line-clamp-2">{destination.blurb}</p>
        <button
          onClick={() => navigate("/builder")}
          className="inline-flex items-center gap-1 text-xs font-bold text-primary-600 hover:text-primary-700 transition-colors group-hover:gap-2"
        >
          Plan this trip →
        </button>
      </div>
    </div>
  );
};

export default DestinationCard;
