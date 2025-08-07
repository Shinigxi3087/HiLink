import Image from 'next/image';
import Button from './Button';

const Hero = () => {
  return (
    <section className="relative flex flex-col xl:flex-row items-center justify-between max-container padding-container py-20 gap-16">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/aguas.png"
          alt="Aguas Calientes"
          fill
          priority
          className="object-cover brightness-[.65]"
        />
      </div>

      {/* LEFT CONTENT */}
      <div className="flex flex-col gap-6 xl:w-1/2 text-white">
        <div className="relative w-12 h-12 lg:w-14 lg:h-14 mb-2">
          <Image
            src="/camp.svg"
            alt="Camp icon"
            fill
            className="object-contain"
          />
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Discover <span className="text-green-50">Putuk Truno</span> Camp Area
        </h1>

        <p className="text-gray-200 text-lg max-w-lg">
          Explore the untouched beauty of nature. With Hilink, you're always one step closer to your next big adventure.
        </p>

        {/* Stars and reviews */}
        <div className="flex items-center gap-4 mt-4">
          <div className="flex gap-1">
            {Array(5)
              .fill(0)
              .map((_, index) => (
                <Image
                  key={index}
                  src="/star.svg"
                  alt="Star"
                  width={20}
                  height={20}
                  className="hover:scale-110 transition-transform duration-300"
                />
              ))}
          </div>
          <p className="font-semibold text-base">
            198k <span className="text-gray-300 font-normal">Reviews</span>
          </p>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row gap-4">
          <Button type="button" title="Download App" variant="btn_green" />
          <Button type="button" title="How we work?" icon="/play.svg" variant="btn_white_text" />
        </div>
      </div>

      {/* RIGHT INFO CARD */}
      <div className="w-full max-w-sm p-6 rounded-3xl bg-green-90 text-white shadow-md space-y-6">
        <div>
          <div className="flex justify-between items-center mb-1">
            <p className="text-gray-300 text-sm">Location</p>
            <Image src="/close.svg" alt="Close" width={20} height={20} />
          </div>
          <p className="text-lg font-bold">Aguas Calientes</p>
        </div>

        <div className="flex justify-between gap-8">
          <div>
            <p className="text-sm text-gray-300">Distance</p>
            <p className="text-base font-semibold">173.28 mi</p>
          </div>
          <div>
            <p className="text-sm text-gray-300">Elevation</p>
            <p className="text-base font-semibold">2.040 km</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
