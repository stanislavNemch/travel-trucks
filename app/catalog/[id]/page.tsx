import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import axios from "axios";
import { getCamperById } from "@/lib/api";
import { Header } from "@/components/Header/Header";
import { CamperDetails } from "@/components/CamperDetails/CamperDetails";
import styles from "./page.module.css";

interface Props {
  params: Promise<{ id: string }>;
}

const fetchCamper = cache(async (id: string) => {
  try {
    return await getCamperById(id);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    throw error;
  }
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const camper = await fetchCamper(id);

  if (!camper) {
    return {
      title: "Camper Not Found | TravelTrucks",
    };
  }

  const ogImage = camper.gallery?.[0]?.original;

  return {
    title: `${camper.name} | TravelTrucks`,
    description: camper.description,
    openGraph: {
      title: camper.name,
      description: camper.description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const camper = await fetchCamper(id);

  if (!camper) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className={styles.main}>
        <CamperDetails camper={camper} />
      </main>
    </>
  );
}
