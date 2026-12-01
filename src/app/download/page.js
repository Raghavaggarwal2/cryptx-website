import PageHeader from "@/components/ui/PageHeader";
import DownloadClient from "@/components/download/DownloadClient";
import { readAndroidRelease, readIosConfig } from "@/lib/release";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Download",
  description:
    "Download the official CryptX app for Android (signed APK with published checksum) or see the accurate iOS availability status. Verify every installer before installing.",
  path: "/download",
});

export default function DownloadPage() {
  const android = readAndroidRelease();
  const ios = readIosConfig();

  return (
    <>
      <PageHeader
        eyebrow="Download"
        title="Get the official CryptX app"
        description="CryptX is distributed only from this website. Pick your platform below — both options are always shown. Android delivers a signed APK with a published checksum; iOS shows an accurate availability status."
      />
      <section className="cx-container cx-section">
        <DownloadClient initialAndroid={android} initialIos={ios} />
      </section>
    </>
  );
}
