import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import VideoCard from "../comps/video-card";


// [video number, poster file]
const slides = [
  [1, "img-1.png"],
  [2, "img-2.png"],
  [3, "vid-3.png"],
  [4, "img-4.png"],
  [5, "img-5.png"],
  [7, "img-7.png"],
  [8, "vid-6.png"],
  [9, "vid-5.png"],
] as const;

export default function ProductCarousel() {
  return (
    <section className="pt-7">
      <div className="w-[93%] mx-auto">
        <h2 className="text-gray-900 text-5xl lg:text-6xl text-center capitalize !font-Cormorant md:text-6xl mb-10 leading-tight">
          Creatives That Convert
          <span className="text-primary">. Period.</span>
        </h2>

        <Carousel opts={{ align: "start", loop: true }} className="w-full">
          <CarouselContent className="-ml-4">
            {slides.map(([id, poster]) => (
              <CarouselItem
                key={id}
                className="pl-4 min-w-0 basis-[86%] lg:basis-[26%]"
              >
                <VideoCard
                  src={`/landing/d2c/vid/vid-${id}.mp4`}
                  poster={`/landing/d2c/vid/poster/${poster}`}
                />
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="flex justify-end gap-3 mt-8">
            <CarouselPrevious className="static translate-y-0 w-11 h-11 rounded-full bg-primary/70 border border-gray-200 text-white hover:text-white shadow-md hover:bg-red-500 hover:shadow-lg transition-all duration-200 [&_svg]:w-4 [&_svg]:h-4" />
            <CarouselNext className="static translate-y-0 w-11 h-11 rounded-full bg-primary/70 border border-gray-200 text-white shadow-md hover:text-white hover:bg-red-500 hover:shadow-lg transition-all duration-200 [&_svg]:w-4 [&_svg]:h-4" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}