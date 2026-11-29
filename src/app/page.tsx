import {getTranslations} from "next-intl/server";
import {Home} from "@/app/Pages/Home";

export async function generateMetadata() {
  const t = await getTranslations('HomePage');

  return {
    title: t('title'),
    description: t('description'),
    alternates: {canonical: "/"},
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: "/",
      locale: "ru_RU",
      type: "website",
    },
  };
}

export default Home;
