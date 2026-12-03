import { industries } from "../../../content/industries";
import { Heading } from "../../../components/mobile/parts";

const MobileIndustries = () => (
  <section className="flex flex-col gap-5 px-5">
    <Heading>Industries we focus</Heading>
    <ul className="grid grid-cols-2 gap-3">
      {industries.map(({ img, name }) => (
        <li
          key={name}
          // An odd last card spans the full width instead of leaving a hole.
          className="flex h-30 flex-col justify-between rounded-xl border border-fg/16 bg-surface p-4 last:odd:col-span-2"
        >
          <img src={img} alt="" className="size-10 object-contain" />
          <span className="font-garotaSans text-base leading-5 text-fg">{name}</span>
        </li>
      ))}
    </ul>
  </section>
);

export default MobileIndustries;
