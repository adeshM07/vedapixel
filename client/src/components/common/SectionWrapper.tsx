import type { ReactNode } from "react";
import { PAGE_GUTTER } from "../ui/Container";

const SectionWrapper = ({ children }: { children?: ReactNode }) => <section className={PAGE_GUTTER}>{children}</section>;

export default SectionWrapper;
