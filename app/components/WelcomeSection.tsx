// import { Button } from "@/components/ui/button";
// import { ArrowRight, Phone, MapPin, Mail } from "lucide-react";
// import duaPrayer from "@/assets/dua-prayer.png";
// import sujudPrayer from "@/assets/sujud-prayer.png";

// export const WelcomeSection = () => {
//   return (
//     <section className="py-16">
//       <div className="grid md:grid-cols-2 gap-12 items-center">
//         {/* Prayer Illustrations */}
//         <div className="relative">
//           <div className="bg-gradient-to-br from-primary/5 to-accent/10 rounded-2xl p-8 h-80 flex items-center justify-center gap-8">
//             <div className="flex flex-col items-center space-y-6">
//               <img 
//                 src={duaPrayer} 
//                 alt="Muslim in prayer with hands raised in dua" 
//                 className="w-32 h-32 object-contain opacity-90 hover:opacity-100 transition-opacity duration-300"
//               />
//               <img 
//                 src={sujudPrayer} 
//                 alt="Muslim performing sujud prayer" 
//                 className="w-32 h-32 object-contain opacity-90 hover:opacity-100 transition-opacity duration-300"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Welcome Content */}
//         <div>
//           <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
//             Welcome to Our Islamic Center for Muslims
//           </h2>
//           <p className="text-muted-foreground mb-6 leading-relaxed">
//             As the largest Islamic organization in the United States, we are committed to fostering spiritual growth, community building, and educational excellence. Our center provides a welcoming space for worship, learning, and fellowship for Muslims and those interested in Islamic teachings.
//           </p>
//           <div className="space-y-3 mb-8">
//             <div className="flex items-center gap-3 text-sm">
//               <Phone className="h-4 w-4 text-primary" />
//               <span>(917) 543-4343</span>
//             </div>
//             <div className="flex items-center gap-3 text-sm">
//               <Mail className="h-4 w-4 text-primary" />
//               <span>info@example.com</span>
//             </div>
//             <div className="flex items-center gap-3 text-sm">
//               <MapPin className="h-4 w-4 text-primary" />
//               <span>25 South Street, New York</span>
//             </div>
//           </div>
//           <div className="flex flex-col sm:flex-row gap-4">
//             <Button className="bg-primary hover:bg-primary/90">
//               Learn More
//               <ArrowRight className="ml-2 h-4 w-4" />
//             </Button>
//             <Button variant="outline" className="hover:bg-primary hover:text-primary-foreground">
//               Watch Video
//             </Button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };