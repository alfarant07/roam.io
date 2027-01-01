import Image from "next/image";
import Link from "next/link"

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full  flex-col items-center justify-between py-32 px-16 bg-[#DEEFF7] dark:bg-black sm:items-start">
        <div className = "flex flex-row">
          <div className="flex flex-col">
            <span className = "p-2 text-lg border border-black rounded-4xl w-fit bg-[#FFF9F3]  mb-4">/MADE FOR FRIEND TRIPS </span>
            <h1 className="text-8xl">Get it out of</h1>
            <h1 className="text-8xl text-[#105477]">the group chat</h1>
            <span className = "text-l max-w-2xl my-4 mt-4">
              Pick dates, vote on a budget, find the best place and make a plan everyone
              can enjoy. Built for spring breaks, long weekends, and those group chats
              that keep being made but never get fulfilled
            </span>

            <div>
              <Link href="/trips" className="bg-[#FB9D8D] border border-black hover:bg-[#ffd8d1] text-black font-bold py-2 px-4 rounded-4xl mr-5">
                Start a trip
              </Link>
              <Link href="/sample" className="bg-[#f9eee3] border border-black hover:bg-[#ffffff] text-black font-bold py-2 px-4 rounded-4xl mr-3 ">
                See a sample trip
              </Link>
            </div>
          </div>
          <div>
            <figure className="box-border rounded-xl bg-[#fff9f3] max-w-lg border-black border-s p-3 w-full ml-28">
           <Image 
           src="/Friends at a coastal overlook.jpg"
            width ={500}
            height={500}
            alt="Picture of travelers smiling infront of mountains"
            className=""
>
           </Image>
           <figcaption> BIG SUR, CA</figcaption>
                       </figure>

          </div>
        </div>
      </main>
      <footer className="bg-[#145777] w-full">hello</footer>
    </div>
  );
}
