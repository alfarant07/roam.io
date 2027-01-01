import Image from "next/image";
import OptionsGroup from "@/components/OptionsGroup";
import BudgetSplit from "@/components/BudgetSplit"

const OPTIONS = ["You","Melanie","Shaheed","Karen","Everyone"];

export default function home() {

  return (
    <div>
      <div className="flex-row bg-[#e2e9f3] flex pb-16">
        <div className="ml-8 mt-8 box-border flex-col flex gap-4">
          <h1 className="text-8xl font-bold">Big Sur, CA</h1>
          <h1 className="text-8xl font-bold text-[#105477]">May 07-10</h1>
          <span className="text-2xl max-w-prose mt-2">
            Four friends, one cabin, three days. This is a sample trip, so try
            it: change who pays for what, vote on the plan, send a message.
          </span>
          <ul className="flex flex-row text-3xl gap-3 mt-3">
            <li className="flex bg-cyan-700 text-white size-8 items-center justify-center rounded-full border p-6">
              Me
            </li>
            <li className="flex bg-white size-8 items-center justify-center rounded-full border p-6">
              M
            </li>
            <li className="flex bg-white size-8 items-center justify-center rounded-full border p-6">
              S
            </li>
            <li className="flex bg-white size-8 items-center justify-center rounded-full border p-6">
              K
            </li>
            <h1 className="text-2xl mt-3">You, Melanie, Shaheed, Karen</h1>
          </ul>
        </div>
        <figure className="box-border rounded-xl bg-[#fff9f3] max-w-lg border-black border-s p-3 w-full ml-28 mr-8 mt-4 shadow-[6px_7px_0_#2b313d]">
          <Image
            src="/Friends at a coastal overlook.jpg"
            width={500}
            height={500}
            alt="Picture of travelers smiling infront of mountains"
            className=""
          ></Image>
          <figcaption> BIG SUR, CA</figcaption>
        </figure>
      </div>
      <hr></hr>
      <section id="budget" className="bg-[#faf8f1] pb-16 flex">
        <div className="mt-8 ml-8 flex flex-col gap-8">
          <div className="flex flex-col">
            <h2 className="text-4xl  font-bold">Who pays for what?</h2>
            <h4 className="mt-4 max-w-prose text-xl">
              The group agreed on 600$ per person. Everybody will split cost
              between housing,travel,food and entertainment{" "}
            </h4>
          </div>
          <div>
            <OptionsGroup/>
            <BudgetSplit/>
          </div>
        </div>

        
      </section>
    </div>
  );
}
