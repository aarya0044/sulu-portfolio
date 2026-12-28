import type { Metadata } from "next";
import GalleryWall from "@/components/GalleryWall";

export const metadata: Metadata = { title: "Gallery" };

export default async function Gallery({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams;
  return <GalleryWall />;
}
