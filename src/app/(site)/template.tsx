import { Curtain } from "@/components/marketing/Curtain";

export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Curtain />
      {children}
    </>
  );
}
