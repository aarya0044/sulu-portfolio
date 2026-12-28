export const SIGNATURE_SRC = "/logo/sulu-signature.png";

export const nav = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Gallery", "#gallery"],
  ["Exhibitions", "#exhibitions"],
  ["Contact", "#contact"],
] as const;

export const site = {
  intro:
    "Sulakshana Dharmadhikari is a Pune-based visual artist whose oil-on-canvas paintings celebrate the ephemeral beauty of flowers, lotus ponds, water lilies, and butterflies.",
  bio: "In the ethereal strokes of Sulakshana Dharmadhikari’s canvas, one finds an intimate communion with nature—a yearning shared by all those who seek solace in the organic world. Guided by the delicate balance of the five elements, she masterfully captures the softness of petals, the gentle sway of leaves, and the kaleidoscopic allure of butterflies in oil on canvas. Her oeuvre is a visual poetry that invites viewers and collectors alike to reconnect with the timeless serenity of nature.",
  quote: "In every petal, pond, and fleeting butterfly, nature paints stillness in colour.",
  contact: {
    intro:
      "I am glad you visited my website. Please get in touch if you would like to discuss an artwork, enquire about available paintings, explore a collaboration, or simply connect over art.",
    address: "Building No. D1, Flat No. 7, Popular Nagar, Warje, Pune 411058, Maharashtra",
    phone: "+91 97636 56129",
    email: "artistsulu@gmail.com",
    socials: [] as { label: string; href: string }[],
  },
};

export type Exhibition = {
  year: string;
  title: string;
  venue: string;
  place?: string;
  type: "Solo" | "Group";
};

export const exhibitions: Exhibition[] = [
  { year: "2018", title: "Solo Exhibition", venue: "P.N. Gadgil Art Gallery", place: "Pune", type: "Solo" },
  { year: "2010", title: "Solo Exhibition", venue: "Gallery Leela", place: "Mumbai", type: "Solo" },
  { year: "2025", title: "Curators Art", venue: "Nehru Centre", place: "Mumbai", type: "Group" },
  { year: "2025", title: "Group Show", venue: "Gallery Veda", place: "Chennai", type: "Group" },
  { year: "2024", title: "India Art Festival", venue: "iArt Gallery", place: "Bengaluru", type: "Group" },
  { year: "2024", title: "Seasons of the Soil", venue: "Gallery Veda at Park Hyatt", place: "Chennai", type: "Group" },
  { year: "2024", title: "Mumbai Art Fair", venue: "The Curator's Art", place: "Mumbai", type: "Group" },
  { year: "2024", title: "Open House & Group Show", venue: "Artflute", place: "Bengaluru", type: "Group" },
  { year: "2024", title: "Group Show", venue: "The Form Art", place: "Delhi", type: "Group" },
  { year: "2023", title: "Fabulous 5", venue: "My Indian Art", place: "Kolkata", type: "Group" },
  { year: "2023", title: "Group Show", venue: "Banyan Art Gallery", place: "Ludhiana, Punjab", type: "Group" },
  { year: "2023", title: "Group Show", venue: "Khushi Art Foundation", place: "Delhi", type: "Group" },
  { year: "2022", title: "Group Show", venue: "Apparao Art Gallery", place: "Delhi / Chennai", type: "Group" },
  { year: "2021", title: "India Art Fair", venue: "Studio 3", place: "Mumbai", type: "Group" },
  { year: "2021", title: "Group Show", venue: "Indi Galleriya", place: "Delhi", type: "Group" },
  { year: "2020", title: "Nature (Online Group Show)", venue: "Gallery Veda", place: "Chennai", type: "Group" },
  { year: "2019–20", title: "GAAF", venue: "Museum of Goa", place: "Goa", type: "Group" },
  { year: "2019", title: "Art Time", venue: "Cymroza Art Gallery, Breach Candy", place: "Mumbai", type: "Group" },
  { year: "2019", title: "Art Peepal", venue: "WelcomArt Gallery, ITC Sonar", place: "Kolkata", type: "Group" },
  { year: "2019", title: "Group Show", venue: "Karnataka Chitrakala Parishath", place: "Bengaluru", type: "Group" },
  { year: "2018", title: "1st National Women's Day Show", venue: "Raja Ravi Varma Art Gallery", place: "Pune", type: "Group" },
  { year: "2018", title: "Khajuraho International Art Festival", venue: "Khajuraho", place: "Madhya Pradesh", type: "Group" },
  { year: "2014", title: "Indian Art Collector", venue: "Mojarto NDTV", place: "Chandigarh", type: "Group" },
  { year: "2005", title: "Group Show", venue: "Rama Art Gallery", place: "Aurangabad", type: "Group" },
  { year: "2002", title: "Group Show", venue: "Khushboo Art Gallery", place: "Pune", type: "Group" },
  { year: "1998", title: "Group Show", venue: "Shahu Smarak", place: "Kolhapur", type: "Group" },
];
