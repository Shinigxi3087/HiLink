import { PEOPLE_URL } from "@/constants";
import Image from "next/image";

interface CampProps {
  backgroundImage: string;
  title: string;
  subtitle: string;
  peopleJoined: string;
}

const CampSite = ({ backgroundImage, title, subtitle, peopleJoined }: CampProps) => {
  return (
    <div
      className={`h-full w-full min-w-[1100px] ${backgroundImage} bg-cover bg-no-repeat lg:rounded-r-5xl 2xl:rounded-5xl`}
    >
      <div className="flex h-full flex-col justify-between p-6 lg:px-20 lg:py-10">
        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-green-50 p-4">
            <Image
              src="/folded-map.svg"
              alt="Folded map icon"
              width={28}
              height={28}
            />
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="bold-18 text-white">{title}</h4>
            <p className="regular-14 text-white">{subtitle}</p>
          </div>
        </div>

        {/* People joined */}
        <div className="flex items-center gap-6">
          <div className="flex -space-x-4 overflow-hidden">
            {PEOPLE_URL.map((url, idx) => (
              <Image
                key={idx}
                src={url}
                alt={`Person ${idx + 1}`}
                className="inline-block h-10 w-10 rounded-full border-2 border-white"
                width={40}
                height={40}
              />
            ))}
          </div>
          <p className="bold-16 md:bold-20 text-white">{peopleJoined}</p>
        </div>
      </div>
    </div>
  );
};

const Camp = () => {
  return (
    <section className="2xl:max-container relative flex flex-col py-10 lg:mb-10 lg:py-20 xl:mb-20">
      {/* Horizontal Scroll of Camps */}
      <div className="hide-scrollbar flex h-[340px] w-full gap-8 overflow-x-auto lg:h-[400px] xl:h-[640px]">
        <CampSite
          backgroundImage="bg-bg-img-1"
          title="Putuk Truno Camp"
          subtitle="Prigen, Pasuruan"
          peopleJoined="50+ Joined"
        />
        <CampSite
          backgroundImage="bg-bg-img-2"
          title="Mountain View Camp"
          subtitle="Somewhere in the Wilderness"
          peopleJoined="50+ Joined"
        />
      </div>

      {/* Quote Section */}
      <div className="flex justify-end mt-10 px-6 lg:-mt-60 lg:mr-6">
        <div className="relative w-full overflow-hidden rounded-3xl bg-brown-earth p-8 lg:max-w-[500px] xl:max-w-[734px] xl:rounded-5xl xl:px-16 xl:py-20">
          <h2 className="regular-24 md:regular-32 2xl:regular-64 capitalize text-white">
            <strong>Feeling Lost</strong> And Not Knowing The Way?
          </h2>
          <p className="regular-14 xl:regular-16 mt-5 text-white">
            Starting from the anxiety of climbers when visiting new locations,
            the chance of getting lost is high. That’s why Hilink is here — to
            guide your next adventure.
          </p>
          <Image
            src="/quote.svg"
            alt="Quote decoration"
            width={186}
            height={219}
            className="camp-quote absolute right-4 bottom-4 opacity-30"
          />
        </div>
      </div>
    </section>
  );
};

export default Camp;
