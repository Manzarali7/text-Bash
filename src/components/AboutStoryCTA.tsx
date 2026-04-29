import {   
  ContainerAnimated,
  ContainerStagger,
  GalleryGrid,
  GalleryGridCell,
 } from "@/components/blocks/cta-section-with-gallery"
import { Button } from "@/components/ui/button" 

const IMAGES = [
  "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2340&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=2340&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2340&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1605666807844-789056a2417e?q=80&w=2340&auto=format&fit=crop",
]

export const AboutStoryCTA = () => {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-8 md:grid-cols-2">
        <ContainerStagger>
          <ContainerAnimated className="mb-4 block text-xs font-bold uppercase tracking-widest text-blue-600">
            A Season of Change
          </ContainerAnimated>
          <ContainerAnimated className="text-4xl font-bold md:text-[2.8rem] tracking-tight text-slate-900 leading-tight">
            I am THE “Texas Master Plumber”
          </ContainerAnimated>
          <ContainerAnimated className="my-6 text-lg text-slate-600 leading-relaxed space-y-4">
            <p>
              I was determined to take the tools that my mentors, my family, and my friends had given me, and I started my own business. 
              I needed a name for my company and what better name than to describe who I had become.
            </p>
            <p>
              It took me almost 13 years from the time I quit the pizza place to become a Texas Master Plumber. 
              To my surprise, there was no other Texas Master Plumber in the county. And, when I incorporated the company, 
              there was no other Texas Master Plumber in the state.
            </p>
            <p className="font-semibold text-slate-900">
              Thank you for reading my story. I appreciate everything the world has given me. I couldn’t have done it 
              without the support of my friends, my family, and of course, you, the customer!
            </p>
          </ContainerAnimated>
          <ContainerAnimated>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-xl transition-all shadow-xl shadow-blue-500/20">
              Work with a Master Today
            </Button>
          </ContainerAnimated>
        </ContainerStagger>

        <GalleryGrid>
          {IMAGES.map((imageUrl, index) => (
            <GalleryGridCell index={index} key={index}>
              <img
                className="size-full object-cover object-center"
                width="100%"
                height="100%"
                src={imageUrl}
                alt="Plumbing Craftsmanship"
              />
            </GalleryGridCell>
          ))}
        </GalleryGrid>
      </div>
    </section>
  )
}
